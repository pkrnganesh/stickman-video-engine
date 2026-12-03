"""Objective check of TTS samples: Whisper re-transcribes each one; we report word error rate + speaking rate."""
import os, sys, json, re, subprocess, glob
os.environ.setdefault("USE_TF", "0"); os.environ.setdefault("USE_TORCH", "1")
import numpy as np
from transformers import pipeline
asr = pipeline("automatic-speech-recognition", model="openai/whisper-small", device="cpu")
ref = open(os.environ.get("REF_TEXT", "tts/sample_text.txt"), encoding="utf-8").read()
norm = lambda s: [w for w in re.sub(r"[^a-z0-9 ]", " ", s.lower().replace("-", " ")).split() if w]
def wer(r, h):
    d = list(range(len(h) + 1))
    for i in range(1, len(r) + 1):
        p, d[0] = d[0], i
        for j in range(1, len(h) + 1):
            p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (r[i - 1] != h[j - 1]))
    return d[-1] / len(r)
R = norm(ref)
rows = []
for f in sorted(glob.glob(sys.argv[1] if len(sys.argv) > 1 else "tts/samples/*.wav")):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True).stdout
    a = np.frombuffer(raw, dtype=np.float32)
    txt = asr({"raw": a, "sampling_rate": 16000}, chunk_length_s=28, generate_kwargs={"language": "en"})["text"]
    dur = len(a) / 16000
    rows.append((os.path.basename(f), wer(R, norm(txt)), len(R) / dur * 60, dur))
for n, w, wpm, d in sorted(rows, key=lambda r: r[1]):
    print(f"{n:34s} WER {w*100:5.1f}%   {wpm:5.0f} wpm   {d:5.1f}s")
