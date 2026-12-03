r"""Instagram reel narrator: Maya 2 Native via the low-memory runner (tts/maya_lowmem.py).
Separate from narrate_te_maya.py (the YouTube series script), which must not be changed.

usage (from stickman/):
  C:\Users\potha\maya_lab\venv\Scripts\python tts/reels_maya.py <lines.json> <out_dir> [voice=Malini] [lang=te]

Writes <out_dir>/voice_<lang>.wav and <out_dir>/timings_<lang>.json ({"lines":[{s,e}], "total"}).
Resumable: per-line wavs are cached in <out_dir>/parts_<lang>/ (delete one to redo that line).
Tighter pauses than the YouTube episodes, for reel pace.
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

args = [a for a in sys.argv[1:]]
lines_path, out_dir = args[0], args[1]
VOICE = args[2] if len(args) > 2 else "Malini"
LANG = args[3] if len(args) > 3 else "te"
QUANT, SEED, SR = "int8", 20261130, M.SR

lines = json.load(open(lines_path, encoding="utf-8"))
parts = os.path.join(out_dir, f"parts_{LANG}")
os.makedirs(parts, exist_ok=True)
todo = [i for i in range(len(lines)) if not os.path.exists(f"{parts}/{i:03d}.wav")]
if todo:
    model, mimi, packer, reg = M.load(QUANT)
    voice = M.prepare_voice(model, packer, reg.get(VOICE))
    prior = M.S.load_prior(str(M.ROOT / "configs/text_frames_prior.json"))
    dur = M.G.DurationPrior()
    t0 = time.time()
    for n, i in enumerate(todo):
        text = lines[i].replace('"', "").replace("...", ",").strip()
        text = M.normalise_text(text, LANG)
        pieces = M.S.split_text(text, LANG, prior, 20.0)
        wav = []
        for k, piece in enumerate(pieces):
            for attempt in range(3):
                gen = torch.Generator(device=M.DEV).manual_seed(SEED + 1000 * i + 100 * k + attempt)
                codes, reason, cap = M.speak_piece(model, packer, voice, piece, LANG, prior, dur, gen)
                if reason == "aeos" or attempt == 2:
                    break
                print(f"  line {i}: piece {k} hit the length cap ({reason}), retrying", flush=True)
            with torch.inference_mode():
                w = mimi.decode(codes[None].long())[0][0, 0].float().numpy()
            wav += [w, np.zeros(int(0.12 * SR), np.float32)] if k < len(pieces) - 1 else [w]
        sf.write(f"{parts}/{i:03d}.wav", np.concatenate(wav).astype(np.float32), SR)
        el = time.time() - t0
        print(f"{i + 1}/{len(lines)}  {el / 60:.1f} min, ~{el / (n + 1) * (len(todo) - n - 1) / 60:.0f} min left", flush=True)

chunks, scenes, t = [], [], 0.0
for i, line in enumerate(lines):
    a, _ = sf.read(f"{parts}/{i:03d}.wav", dtype="float32")
    nz = np.nonzero(np.abs(a) > 0.01)[0]
    a = a[max(0, nz[0] - 240): nz[-1] + 1800] if len(nz) else a
    lead, gap = 0.08, (0.40 if line.rstrip().endswith(("?", "!")) else 0.24)
    scenes.append({"s": round(t + lead, 3), "e": round(t + lead + len(a) / SR, 3)})
    chunks += [np.zeros(int(lead * SR), np.float32), a, np.zeros(int(gap * SR), np.float32)]
    t += lead + len(a) / SR + gap
out = np.concatenate(chunks)
out = out / max(1e-6, np.abs(out).max()) * 0.89
sf.write(os.path.join(out_dir, f"voice_{LANG}.wav"), out, SR)
json.dump({"lines": scenes, "total": round(t, 3)}, open(os.path.join(out_dir, f"timings_{LANG}.json"), "w"), indent=1)
print(f"done: {len(lines)} lines, {t:.1f}s")
