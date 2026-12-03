"""Estimate a reference video's background-music level (in narration gaps) and tempo, and our tracks' tempo."""
import json, subprocess, sys, numpy as np
SR = 22050
def load(p, t0=0, dur=None):
    cmd = ["ffmpeg", "-v", "error", "-ss", str(t0)] + (["-t", str(dur)] if dur else []) + ["-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.float32)
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
def tempo(a):
    hop = 512; fr = 2048
    env = np.array([np.sqrt(np.mean(a[i:i + fr] ** 2)) for i in range(0, len(a) - fr, hop)])
    on = np.maximum(0, np.diff(env)); on -= on.mean()
    ac = np.correlate(on, on, "full")[len(on) - 1:]
    fps = SR / hop
    lags = np.arange(len(ac)); bpm = 60 * fps / np.maximum(lags, 1)
    m = (bpm > 70) & (bpm < 160)
    return bpm[m][np.argmax(ac[m])]
# reference: speech segments from transcript; gaps = music only
tx = json.load(open("ref/transcript.json", encoding="utf-8"))["segments"]
a = load("ref/audio.wav")
SRr = SR
speech, gaps = [], []
for s, n in zip(tx, tx[1:]):
    speech.append(a[int(s["s"] * SR):int(s["e"] * SR)])
    if n["s"] - s["e"] > 0.5:
        gaps.append(a[int((s["e"] + 0.1) * SR):int((n["s"] - 0.1) * SR)])
sp = np.concatenate(speech); gp = np.concatenate(gaps) if gaps else np.zeros(1)
print(f"REFERENCE speech {db(sp):.1f} dB | music-only gaps {db(gp):.1f} dB  -> music sits ~{db(sp)-db(gp):.0f} dB under the voice ({len(gaps)} gaps, {len(gp)/SR:.0f}s)")
print(f"REFERENCE overall pulse ~{tempo(a[:SR*120]):.0f} BPM (first 2 min)")
for f in ["ghibli_station", "shadowstep", "taking_flight"]:
    m = load(f"public/music/{f}.mp3")
    print(f"{f:15s} ~{tempo(m):.0f} BPM | loudness {db(m):.1f} dB")
