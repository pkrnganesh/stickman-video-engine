"""Telugu narrator: IndicF5 (MIT, AI4Bharat) cloning one fixed reference voice.
usage (from stickman/):
  .venv-indic/Scripts/python -I tts/narrate_te.py <episodeId> [ref.wav] [ref_text.txt]
Defaults to the channel narrator in tts/voices/te_narrator.wav (+ .txt transcript).
Writes public/voice_<id>.wav and src/episodes/<id>.timings.json. Uses the GPU automatically.
Resumable: finished lines are cached in out/<id>/parts_te/."""
import json, os, sys, time
import numpy as np, soundfile as sf
from transformers import AutoModel

ep = sys.argv[1]
ref = sys.argv[2] if len(sys.argv) > 2 else "tts/voices/te_narrator.wav"
ref_text = open(sys.argv[3] if len(sys.argv) > 3 else os.path.splitext(ref)[0] + ".txt", encoding="utf-8").read().strip()
lines = json.load(open(f"out/{ep}/lines.json", encoding="utf-8"))
parts = f"out/{ep}/parts_te"; os.makedirs(parts, exist_ok=True)

import torch
m = AutoModel.from_pretrained("ai4bharat/IndicF5", trust_remote_code=True)
if torch.cuda.is_available():
    m = m.to("cuda")  # from_pretrained loads on CPU; forward() then uses self.device
SR = 24000
t_start = time.time()
for i, line in enumerate(lines):
    p = f"{parts}/{i:03d}.wav"
    if os.path.exists(p):
        continue
    text = line.replace('"', "").replace("...", ",").strip()
    a = np.asarray(m(text, ref_audio_path=ref, ref_text=ref_text))
    if a.dtype == np.int16:
        a = a.astype(np.float32) / 32768.0
    sf.write(p, a.astype(np.float32), SR)
    done = i + 1
    el = time.time() - t_start
    print(f"{done}/{len(lines)}  {el/60:.1f} min elapsed", flush=True)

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
sf.write(f"public/voice_{ep}.wav", out, SR)
json.dump({"audio": f"voice_{ep}.wav", "total": round(t + 0.8, 3), "scenes": scenes}, open(f"src/episodes/{ep}.timings.json", "w"), indent=1)
print(f"{len(lines)} lines, {t/60:.1f} min of narration")
