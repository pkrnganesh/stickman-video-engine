r"""Low-memory Maya 2 Native runner for a 4 GB GPU.

Differences from the official engine (maya3/engine.py), which needs ~7.7 GB:
  * backbone transformer Linear layers in int8 (bitsandbytes) or nf4  -> ~1.4 GB / ~0.8 GB instead of ~2.8 GB
  * text-embedding table kept on the CPU (only used for prompts)
  * depth decoder in fp16 on the GPU (the engine also uses fp16 for its fast depth)
  * Mimi audio decoder on the CPU, run once per chunk at the end
  * plain eager decoding (no CUDA graphs / Triton kernels), same sampler settings as EngineConfig defaults
  * loop guards not ported (duration cap and controlled stop are)

usage (test): <maya_lab>/venv/Scripts/python tts/maya_lowmem.py <text.txt> <out.wav> [voice=Malini] [lang=te] [quant=int8|nf4] [seed=0]
The engine code, venv and model live in the maya_lab folder (MAYA_LAB env var; default C:\Users\potha\maya_lab).
Used by tts/narrate_te_maya.py (the Telugu channel narrator, voice Malini).
"""
import os
import sys
import time
from pathlib import Path

import numpy as np
import soundfile as sf
import torch
import torch.nn as nn
import warnings

warnings.filterwarnings("ignore", message=".*MatMul8bitLt.*")

LAB = Path(os.environ.get("MAYA_LAB", r"C:\Users\potha\maya_lab"))
ROOT = LAB / "repo"
os.environ.setdefault("HF_HOME", str(LAB / "hf"))
os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")
sys.path.insert(0, str(ROOT))

from maya3 import hub, guards as G                      # noqa: E402
from maya3.prompt import DEFAULT_BUILDER, MODES, VoiceRegistry, load_named_voices  # noqa: E402
from maya3.text import normalise_text                   # noqa: E402
from scripts import s2_serve_controls as S              # noqa: E402
from tts.data.packing_v2 import PackerV2                # noqa: E402
from tts.model.load_s3 import load_model_for_eval       # noqa: E402
from tts.tokens import AEOS_CLASS                       # noqa: E402

SR = 24000
DEV = "cuda"


def gb(x):
    return f"{x / 2**30:.2f} GB"


def quantize_linears(module, quant):
    import bitsandbytes as bnb
    for name, child in list(module.named_children()):
        if isinstance(child, nn.Linear):
            w = child.weight.data
            if quant == "int8":
                q = bnb.nn.Linear8bitLt(child.in_features, child.out_features, bias=child.bias is not None,
                                        has_fp16_weights=False, threshold=6.0)
                q.weight = bnb.nn.Int8Params(w.to(torch.float16), requires_grad=False, has_fp16_weights=False)
            else:
                q = bnb.nn.Linear4bit(child.in_features, child.out_features, bias=child.bias is not None,
                                      compute_dtype=torch.bfloat16, quant_type="nf4")
                q.weight = bnb.nn.Params4bit(w.to(torch.bfloat16), requires_grad=False, quant_type="nf4")
            if child.bias is not None:
                q.bias = nn.Parameter(child.bias.data, requires_grad=False)
            setattr(module, name, q)
        else:
            quantize_linears(child, quant)


def load(quant):
    t0 = time.time()
    r = hub.resolve("maya-research/maya2-native")
    mcfg = {"model": {"backbone": str(r["backbone_dir"]), "attn": "sdpa"}, "data": {"max_tokens": 8192}}
    model, _ = load_model_for_eval(str(r["ckpt"]), device=None, dtype=torch.bfloat16, cfg=mcfg,
                                   config=str(ROOT / "configs/s3_fresh_v1.yaml"), amortize_frac=1.0,
                                   require_anchor=True, verbose=False)
    model.eval()
    bb = model.backbone
    lm = bb.lm
    # text embeddings stay on the CPU; the tied text lm_head is never used for speech
    emb = lm.model.embed_tokens
    lm.model.embed_tokens = nn.Identity()
    lm.lm_head = nn.Identity()
    bb.embed_text = lambda ids: emb(ids.cpu()).to(DEV)
    quantize_linears(lm.model.layers, quant)
    model.depth.half()
    model.to(DEV)
    torch.cuda.empty_cache()
    from transformers import MimiModel
    mimi = MimiModel.from_pretrained(str(r["mimi_dir"])).eval()          # CPU, fp32
    packer = PackerV2(bb.tokenizer, bb.token_ids, max_tokens=8192)
    reg = VoiceRegistry()
    load_named_voices(reg, r["voices_json"])
    print(f"loaded in {time.time() - t0:.0f}s, GPU allocated {gb(torch.cuda.memory_allocated())}", flush=True)
    return model, mimi, packer, reg


@torch.inference_mode()
def prepare_voice(model, packer, voice):
    use_icl, use_mem = MODES[voice.mode]
    builder = voice.builder or DEFAULT_BUILDER
    voice.prefix = builder.prefix(packer, voice)
    refs = (np.asarray(voice.ecapa, np.float32).reshape(1, 192) if voice.ecapa is not None
            else np.zeros((1, 192), np.float32))
    refs_t = torch.as_tensor(refs, device=DEV)[None].half()
    voice.mem = model.depth.spk_memory(refs_t, "ecapa", null_mask=torch.tensor([not use_mem], device=DEV)).half()
    voice.rmask = torch.ones(1, 1, dtype=torch.bool, device=DEV)
    return voice


@torch.inference_mode()
def depth_frame(depth, h, cb0, mem, rmask, gen, temp=0.7, top_k=64, q=32):
    from tts.model.depth_v2 import GROUP_OF_LEVEL
    outs = [cb0]
    for level in range(1, q):
        x = depth._prefix(h, torch.stack(outs, 1), level)
        hh = depth._run(x, GROUP_OF_LEVEL[level], mem, rmask)
        logits = depth.heads[level - 1](hh).float() / temp
        kth = logits.topk(top_k, -1).values[:, -1:]
        logits = logits.masked_fill(logits < kth, -float("inf"))
        outs.append(torch.multinomial(logits.softmax(-1), 1, generator=gen).squeeze(-1))
    return torch.stack(outs, -1)


@torch.inference_mode()
def speak_piece(model, packer, voice, text, lang, prior, dur, gen,
                temp=0.9, top_k=64, rep=0.8, rep_win=12):
    builder = voice.builder or DEFAULT_BUILDER
    ex = builder.example(packer, voice, text, lang)
    prompt, n = S.prompt_from_example(ex, model, DEV, torch.bfloat16, 32)
    prompt = prompt.to(torch.bfloat16)
    ef, er = S.expected_frames(prior, lang, len(text))
    g = G.GuardConfig()
    cap = min(1500, int(2.0 * (ef + er) + 40))
    cap = min(cap, max(int(ef * 0.5) + 8, dur.cap_frames(text, lang, g.dur_k, g.dur_margin_s)))
    minimum = max(4, int(0.5 * ef))
    bb = model.backbone
    h, past = bb(prompt, use_cache=True)
    h = h[:, -1]
    hist, out, hz, reason = [], [], 0.0, "cap"
    for t in range(cap):
        logits = bb.cb0_logits(h).float()[0] / temp
        if hist:
            pen = torch.zeros_like(logits)
            pen[torch.tensor(hist[-rep_win:], device=DEV)] = 1.0
            pen[AEOS_CLASS] = 0
            logits = logits - rep * pen
        kth = logits.topk(top_k).values[-1]
        logits = logits.masked_fill(logits < kth, -float("inf"))
        p = logits.softmax(-1)
        pa = float(p[AEOS_CLASS])
        if t >= minimum:
            hz = 1 - (1 - hz) * (1 - pa)
            if int(p.argmax()) == AEOS_CLASS or pa >= 0.35 or hz >= 0.6:
                reason = "aeos"
                break
        qd = p.clone()
        qd[AEOS_CLASS] = 0
        cb0 = int(torch.multinomial(qd / qd.sum(), 1, generator=gen))
        hist.append(cb0)
        frame = depth_frame(model.depth, h.half(), torch.tensor([cb0], device=DEV), voice.mem, voice.rmask, gen)[0]
        out.append(frame)
        fb = model.audio_in.frames(frame[None, :], 32)
        h, past = bb(fb[None].to(torch.bfloat16), past_key_values=past, use_cache=True)
        h = h[:, -1]
    codes = torch.stack(out, -1) if out else torch.zeros(32, 0, dtype=torch.long)
    return codes.cpu(), reason, cap


def main():
    src, dst = sys.argv[1], sys.argv[2]
    kw = dict(a.split("=", 1) for a in sys.argv[3:])
    voice_name, lang = kw.get("voice", "Malini"), kw.get("lang", "te")
    quant, seed = kw.get("quant", "int8"), int(kw.get("seed", 0))
    model, mimi, packer, reg = load(quant)
    voice = prepare_voice(model, packer, reg.get(voice_name))
    prior = S.load_prior(str(ROOT / "configs/text_frames_prior.json"))
    dur = G.DurationPrior()
    gen = torch.Generator(device=DEV).manual_seed(seed)
    text = normalise_text(Path(src).read_text(encoding="utf-8").strip(), lang)
    pieces = S.split_text(text, lang, prior, 20.0)
    wavs, t0, audio_s = [], time.time(), 0.0
    for i, piece in enumerate(pieces):
        t1 = time.time()
        codes, reason, cap = speak_piece(model, packer, voice, piece, lang, prior, dur, gen)
        with torch.inference_mode():
            w = mimi.decode(codes[None].long())[0][0, 0].float().numpy()
        wavs += [w, np.zeros(int(0.15 * SR), np.float32)]
        audio_s += len(w) / SR
        print(f"piece {i + 1}/{len(pieces)}: {len(w) / SR:.1f}s audio in {time.time() - t1:.0f}s "
              f"(stop={reason}, frames={codes.shape[1]}/{cap}, peak GPU {gb(torch.cuda.max_memory_allocated())})", flush=True)
    wav = np.concatenate(wavs)
    peak = np.abs(wav).max()
    if peak > 0.89:                      # peak-normalise to -1 dBFS, never boost
        wav = wav * (0.89 / peak)
    sf.write(dst, wav, SR)
    print(f"done: {audio_s:.1f}s audio in {time.time() - t0:.0f}s -> {dst}", flush=True)


if __name__ == "__main__":
    main()
