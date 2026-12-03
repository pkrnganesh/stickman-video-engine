import soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
k = Kokoro("tts/models/kokoro-v1.0.onnx", "tts/models/voices-v1.0.bin")
text = open("tts/sample_text.txt", encoding="utf-8").read().strip()
mix = lambda a, b, w: k.get_voice_style(a) * w + k.get_voice_style(b) * (1 - w)
for name, voice, sp in [("blend_michael_fenrir", mix("am_michael", "am_fenrir", 0.6), 1.0),
                        ("blend_michael_puck", mix("am_michael", "am_puck", 0.6), 1.0),
                        ("af_bella", "af_bella", 1.0)]:
    a, sr = k.create(text, voice=voice, speed=sp, lang="en-us")
    sf.write(f"tts/samples/kokoro_{name}.wav", a, sr)
    print(name, f"{len(a)/sr:.1f}s")
