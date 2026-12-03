"""Transcribe a video/audio file for caption timing.

usage (from editor/):  python -I scripts/transcribe.py <input.mp4> <out.json> [--lang en|te|auto]

Works on this PC — the known-good setup:
- transformers Whisper (openai/whisper-small, CPU). Do NOT use faster-whisper: ctranslate2 segfaults here (exit 139).
- USE_TF=0 / USE_TORCH=1 are set below so transformers doesn't import TensorFlow/Keras 3.
- Whisper word timestamps crash (DTW tensor-size bug), so we use SEGMENT timestamps and spread words
  inside each segment by length ("approx": true). Good enough for phrase-level caption timing.
- Audio is cut into <=28 s windows, split at the quietest 0.1 s between 18-28 s, so no word is cut in half.
- Telugu speech: default --lang en forces English output = the English MEANING (a translation),
  which is what the captions use. Auto-detect on Telugu gave garbage. Use --lang te only if you
  want Telugu script (then a Telugu font is needed).

Output: {"segments": [{s, e, text}], "words": [{w, s, e, approx}]}
Also prints one line per segment. Set PYTHONIOENCODING=utf-8 on Windows before running.
"""
import os
os.environ.setdefault("USE_TF", "0")
os.environ.setdefault("USE_TORCH", "1")
import json, subprocess, sys
import numpy as np
from transformers import pipeline

SR = 16000


def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vn", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32)


def windows(a):
    pos = 0
    while pos < len(a):
        end = min(pos + 28 * SR, len(a))
        if end < len(a):
            lo = pos + 18 * SR
            win, fr = a[lo:end], 1600
            en = [float(np.sum(win[i * fr:(i + 1) * fr] ** 2)) for i in range(len(win) // fr)]
            end = lo + int(np.argmin(en)) * fr + fr // 2
        yield pos, end
        pos = end


def main():
    args = [x for x in sys.argv[1:] if not x.startswith("--")]
    lang = "en"
    if "--lang" in sys.argv:
        lang = sys.argv[sys.argv.index("--lang") + 1]
        args = [x for x in args if x != lang]
    src, out_path = args[0], args[1]
    a = load(src)
    import torch
    asr = pipeline("automatic-speech-recognition", model="openai/whisper-small", device=0 if torch.cuda.is_available() else "cpu")
    gen = {"task": "transcribe"}
    if lang != "auto":
        gen["language"] = lang
    segs, words = [], []
    for pos, end in windows(a):
        off, seg = pos / SR, a[pos:end]
        r = asr({"raw": seg.copy(), "sampling_rate": SR}, return_timestamps=True, generate_kwargs=gen)
        for c in r["chunks"]:
            s0, e0 = c["timestamp"]
            s0 = s0 or 0.0
            e0 = e0 if e0 is not None else len(seg) / SR
            text = c["text"].strip()
            if not text:
                continue
            segs.append({"s": round(s0 + off, 2), "e": round(e0 + off, 2), "text": text})
            toks = text.split()
            tot, acc = sum(len(t) + 1 for t in toks), 0
            for t in toks:
                ws = s0 + (e0 - s0) * acc / tot
                acc += len(t) + 1
                we = s0 + (e0 - s0) * acc / tot
                words.append({"w": t, "s": round(ws + off, 2), "e": round(we + off, 2), "approx": True})
    with open(out_path, "w", encoding="utf-8") as fh:
        json.dump({"segments": segs, "words": words}, fh, ensure_ascii=False, indent=1)
    for s in segs:
        print(f'[{s["s"]:6.2f}-{s["e"]:6.2f}] {s["text"]}')


if __name__ == "__main__":
    main()
