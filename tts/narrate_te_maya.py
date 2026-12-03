r"""Telugu narrator: Maya 2 Native (Apache-2.0), built-in voice Malini, low-memory runner for the 4 GB laptop GPU.
Chosen by ear on 28 Nov 2026 (see plans/ramayana/telugu_voice.md). Drop-in replacement for tts/narrate_te.py.

usage (from stickman/):
  C:\Users\potha\maya_lab\venv\Scripts\python tts/narrate_te_maya.py <episodeId> [--test N]

Reads out/<id>/lines.json (Telugu lines). Writes public/voice_<id>.wav and src/episodes/<id>.timings.json,
exactly like narrate_te.py, so render / SRT / upload stay unchanged.
Resumable: finished lines are cached in out/<id>/parts_te_maya/ (delete a line's .wav to redo it).
--test N: only the first N lines, written to out/<id>/te_maya_test.wav (touches nothing in public/ or src/).
Speed on the RTX 3050 4 GB: ~3 min model load, then ~3.3 s of compute per second of speech.
"""
import json
import os
import sys
import time

import numpy as np
import soundfile as sf
import torch

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import maya_lowmem as M  # noqa: E402

VOICE, LANG, QUANT, SEED = "Malini", "te", "int8", 20261128
SR = M.SR

args = sys.argv[1:]
ep = args[0]
test_n = int(args[args.index("--test") + 1]) if "--test" in args else None
lines = json.load(open(f"out/{ep}/lines.json", encoding="utf-8"))
if test_n:
    lines = lines[:test_n]
parts = f"out/{ep}/parts_te_maya"
os.makedirs(parts, exist_ok=True)

todo = [i for i in range(len(lines)) if not os.path.exists(f"{parts}/{i:03d}.wav")]
if todo:
    model, mimi, packer, reg = M.load(QUANT)
    voice = M.prepare_voice(model, packer, reg.get(VOICE))
    prior = M.S.load_prior(str(M.ROOT / "configs/text_frames_prior.json"))
    dur = M.G.DurationPrior()
    t_start = time.time()
    for n, i in enumerate(todo):
        text = lines[i].replace('"', "").replace("...", ",").strip()
        text = M.normalise_text(text, LANG)
        pieces = M.S.split_text(text, LANG, prior, 20.0)
        wav = []
        for k, piece in enumerate(pieces):
            for attempt in range(3):   # retry with a new seed if the model never stopped by itself
                gen = torch.Generator(device=M.DEV).manual_seed(SEED + 1000 * i + 100 * k + attempt)
                codes, reason, cap = M.speak_piece(model, packer, voice, piece, LANG, prior, dur, gen)
                if reason == "aeos" or attempt == 2:
                    break
                print(f"  line {i}: piece {k} hit the length cap ({reason}), retrying", flush=True)
            with torch.inference_mode():
                w = mimi.decode(codes[None].long())[0][0, 0].float().numpy()
            wav += [w, np.zeros(int(0.15 * SR), np.float32)] if k < len(pieces) - 1 else [w]
        sf.write(f"{parts}/{i:03d}.wav", np.concatenate(wav).astype(np.float32), SR)
        el = time.time() - t_start
        eta = el / (n + 1) * (len(todo) - n - 1)
        print(f"{i + 1}/{len(lines)}  {el / 60:.1f} min elapsed, ~{eta / 60:.0f} min left", flush=True)

# assemble: same trimming, lead-in and pauses as narrate_te.py
chunks, scenes, t = [], [], 0.0
for i, line in enumerate(lines):
    a, _ = sf.read(f"{parts}/{i:03d}.wav", dtype="float32")
    nz = np.nonzero(np.abs(a) > 0.01)[0]
    a = a[max(0, nz[0] - 240): nz[-1] + 2400] if len(nz) else a
    lead, gap = 0.12, (0.55 if line.rstrip().endswith(("?", '."', "!")) else 0.38)
    scenes.append({"s": round(t, 3), "e": round(t + lead + len(a) / SR, 3)})
    chunks += [np.zeros(int(lead * SR), np.float32), a, np.zeros(int(gap * SR), np.float32)]
    t += lead + len(a) / SR + gap
out = np.concatenate(chunks)
out = out / max(1e-6, np.abs(out).max()) * 0.89
if test_n:
    sf.write(f"out/{ep}/te_maya_test.wav", out, SR)
    print(f"TEST: {len(lines)} lines, {t:.1f}s -> out/{ep}/te_maya_test.wav")
else:
    sf.write(f"public/voice_{ep}.wav", out, SR)
    json.dump({"audio": f"voice_{ep}.wav", "total": round(t + 0.8, 3), "scenes": scenes},
              open(f"src/episodes/{ep}.timings.json", "w"), indent=1)
    print(f"{len(lines)} lines, {t / 60:.1f} min of narration")
