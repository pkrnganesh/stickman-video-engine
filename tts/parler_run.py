"""Indic Parler-TTS (Apache-2.0). usage: python -I tts/parler_run.py <out.wav> <speaker> <text or @file> [device]"""
import sys, time, torch, soundfile as sf
from parler_tts import ParlerTTSForConditionalGeneration
from transformers import AutoTokenizer
out, spk, text = sys.argv[1:4]
dev = sys.argv[4] if len(sys.argv) > 4 else "cpu"
if text.startswith("@"): text = open(text[1:], encoding="utf-8").read().strip()
m = ParlerTTSForConditionalGeneration.from_pretrained("ai4bharat/indic-parler-tts").to(dev)
tok = AutoTokenizer.from_pretrained("ai4bharat/indic-parler-tts")
dtok = AutoTokenizer.from_pretrained(m.config.text_encoder._name_or_path)
desc = f"{spk} speaks with a confident, engaging storytelling tone at a moderate pace, with clear expressive delivery. The recording is very high quality, with the speaker's voice sounding clear and very close up, no background noise."
t0 = time.time()
with torch.no_grad():
    g = m.generate(input_ids=dtok(desc, return_tensors="pt").input_ids.to(dev), prompt_input_ids=tok(text, return_tensors="pt").input_ids.to(dev))
a = g.cpu().numpy().squeeze()
sf.write(out, a, m.config.sampling_rate)
print(f"OK {spk}: {len(a)/m.config.sampling_rate:.1f}s audio in {time.time()-t0:.1f}s")
