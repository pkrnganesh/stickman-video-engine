import sys, time, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("tts/models/kokoro-v1.0.onnx", "tts/models/voices-v1.0.bin")
text = open("tts/sample_text.txt", encoding="utf-8").read().strip()
for v in sys.argv[1:]:
    lang = "en-gb" if v.startswith("b") else "en-us"
    t0 = time.time()
    a, sr = k.create(text, voice=v, speed=1.0, lang=lang)
    sf.write(f"tts/samples/kokoro_{v}.wav", a, sr)
    print(f"{v}: {len(a)/sr:.1f}s audio in {time.time()-t0:.1f}s")
