"""IndicF5 Telugu narration with a reference voice.
usage: python -I tts/indicf5_run.py <ref.wav> <ref_text_file> <out.wav> <text or @file>"""
import sys, time, numpy as np, soundfile as sf, torch
from transformers import AutoModel
torch.set_num_threads(max(1, torch.get_num_threads()))
ref, ref_text_f, out, text = sys.argv[1:5]
ref_text = open(ref_text_f, encoding="utf-8").read().strip()
if text.startswith("@"): text = open(text[1:], encoding="utf-8").read().strip()
m = AutoModel.from_pretrained("ai4bharat/IndicF5", trust_remote_code=True)
t0 = time.time()
a = m(text, ref_audio_path=ref, ref_text=ref_text)
a = np.asarray(a)
if a.dtype == np.int16: a = a.astype(np.float32) / 32768.0
sf.write(out, a.astype(np.float32), 24000)
print(f"OK {len(a)/24000:.1f}s audio in {time.time()-t0:.1f}s")
