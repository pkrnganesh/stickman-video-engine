"""Compare narrator voices: median pitch, pitch variation (expressiveness), pace.
usage: python tts/voice_stats.py <wav> [<wav>...]"""
import sys, subprocess, numpy as np
SR = 16000
def load(p, secs=180):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-t", str(secs), "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32)
def f0_track(a, fr=0.04, hop=0.02, lo=70, hi=300):
    n, h = int(fr * SR), int(hop * SR); out = []
    for i in range(0, len(a) - n, h):
        x = a[i:i + n] - a[i:i + n].mean()
        if np.sqrt((x ** 2).mean()) < 0.01: continue
        c = np.correlate(x, x, "full")[n - 1:]
        c /= c[0] + 1e-9
        l0, l1 = SR // hi, SR // lo
        k = l0 + np.argmax(c[l0:l1])
        if c[k] > 0.5: out.append(SR / k)
    return np.array(out)
for p in sys.argv[1:]:
    a = load(p); f = f0_track(a)
    st = 12 * np.log2(f / np.median(f))
    voiced = len(f) * 0.02 / (len(a) / SR)
    print(f"{p:32s} median pitch {np.median(f):5.0f} Hz | pitch range (10-90%) {np.percentile(st,90)-np.percentile(st,10):4.1f} semitones | voiced {voiced*100:3.0f}%")
