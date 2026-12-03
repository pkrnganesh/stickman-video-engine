"""Free narrator: Kokoro-82M (Apache-2.0) -> public/voice_<id>.wav + src/episodes/<id>.timings.json
usage (from stickman/):  .venv-tts/Scripts/python -I tts/narrate.py <episodeId> [voice] [speed]
voice: a Kokoro voice name (af_heart, am_michael, bm_george...) or "a+b@0.6" to blend two voices.
Default = am_michael+am_fenrir@0.6 at speed 0.88 (~175 wpm)."""
import json, sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
ep = sys.argv[1]
voice = sys.argv[2] if len(sys.argv) > 2 else "am_michael+am_fenrir@0.6"
speed = float(sys.argv[3]) if len(sys.argv) > 3 else 0.88
k = Kokoro("tts/models/kokoro-v1.0.onnx", "tts/models/voices-v1.0.bin")
if "+" in voice:
    ab, w = voice.split("@"); a, b = ab.split("+"); w = float(w)
    style = k.get_voice_style(a) * w + k.get_voice_style(b) * (1 - w); lang = "en-gb" if a.startswith("b") else "en-us"
else:
    style = voice; lang = "en-gb" if voice.startswith("b") else "en-us"
lines = json.load(open(f"out/{ep}/lines.json", encoding="utf-8"))
SR = 24000; chunks = []; scenes = []; t = 0.0
for i, line in enumerate(lines):
    text = line.replace("—", ",").replace('"', "")
    a, SR = k.create(text, voice=style, speed=speed, lang=lang)
    nz = np.nonzero(np.abs(a) > 0.01)[0]
    a = a[max(0, nz[0] - 240): nz[-1] + 2400] if len(nz) else a
    lead, gap = 0.12, (0.55 if line.rstrip().endswith(("?", ".\"", "!")) else 0.38)
    scenes.append({"s": round(t, 3), "e": round(t + lead + len(a) / SR, 3)})
    chunks += [np.zeros(int(lead * SR), np.float32), a.astype(np.float32), np.zeros(int(gap * SR), np.float32)]
    t += lead + len(a) / SR + gap
    print(f"\r{i+1}/{len(lines)}", end="", flush=True)
out = np.concatenate(chunks)
out = out / max(1e-6, np.abs(out).max()) * 0.89  # peak-normalise
sf.write(f"public/voice_{ep}.wav", out, SR)
json.dump({"audio": f"voice_{ep}.wav", "total": round(t + 0.8, 3), "scenes": scenes}, open(f"src/episodes/{ep}.timings.json", "w"), indent=1)
print(f"\n{len(lines)} lines, {t/60:.1f} min, voice={voice} speed={speed}")
