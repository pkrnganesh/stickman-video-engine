import json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("tts/models/kokoro-v1.0.onnx", "tts/models/voices-v1.0.bin")
L = json.load(open("tts/human/coldopen.json", encoding="utf-8"))
style = k.get_voice_style("am_fenrir") * 0.7 + k.get_voice_style("am_michael") * 0.3
a, sr = k.create(" ".join(l.replace('"', "") for l in L), voice=style, speed=1.0, lang="en-us")
sf.write("tts/human/C_kokoro_para.wav", a, sr); print(f"C_kokoro_para: {len(a)/sr:.1f}s")
