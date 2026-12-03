import time, torch, torchaudio as ta
from chatterbox.tts import ChatterboxTTS
torch.set_num_threads(max(1, torch.get_num_threads()))
m = ChatterboxTTS.from_pretrained(device="cpu")
text = open("tts/sample_text.txt", encoding="utf-8").read().strip()
for name, ref in [("default", None), ("clone_male", "tts/samples/kokoro_blend_michael_fenrir.wav")]:
    t0 = time.time()
    wav = m.generate(text, audio_prompt_path=ref, exaggeration=0.5, cfg_weight=0.5)
    ta.save(f"tts/samples/chatterbox_{name}.wav", wav, m.sr)
    print(f"{name}: {wav.shape[-1]/m.sr:.1f}s audio in {time.time()-t0:.1f}s", flush=True)
