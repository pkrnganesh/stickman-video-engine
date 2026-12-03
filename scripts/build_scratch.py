"""Join per-line scratch TTS parts into one track and write scene timings.
usage: python -I scripts/build_scratch.py lego"""
import json, sys, wave, os, re
import numpy as np
ep = sys.argv[1]
d = f"out/{ep}"
lines = json.load(open(f"{d}/lines.json", encoding="utf-8"))
src = open(f"src/episodes/{ep}.ts", encoding="utf-8").read()
SR = None; chunks = []; scenes = []; t = 0.0
for i, line in enumerate(lines):
    w = wave.open(f"{d}/parts/{i:03d}.wav")
    SR = SR or w.getframerate()
    a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
    # trim TTS silence
    nz = np.nonzero(np.abs(a) > 300)[0]
    a = a[max(0, nz[0] - 800): nz[-1] + 1600] if len(nz) else a
    lead = 0.15
    gap = 0.35
    scenes.append({"s": round(t, 3), "e": round(t + lead + len(a) / SR, 3)})
    chunks += [np.zeros(int(lead * SR), np.int16), a, np.zeros(int(gap * SR), np.int16)]
    t += lead + len(a) / SR + gap
out = np.concatenate(chunks)
os.makedirs("public", exist_ok=True)
with wave.open("public/voice_scratch.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
tm = {"audio": "voice_scratch.wav", "total": round(t + 0.6, 3), "scenes": scenes}
json.dump(tm, open(f"src/episodes/{ep}.timings.json", "w"), indent=1)
print(f"{len(scenes)} scenes, total {tm['total']:.1f}s ({tm['total']/60:.1f} min)")
