"""Step 2 of the natural narrator: pace + mastering, then line the shots up with the voice.
usage (from stickman/):  python -I tts/finish_human.py <episodeId> [tempo]
  tempo 0.8 = slow Chatterbox's quick built-in voice to ~180 words/min (pitch kept).
Mastering: rumble cut, gentle compression, a touch of warmth, faint room tone -> sounds recorded, not rendered."""
import subprocess, sys
ep = sys.argv[1]
tempo = sys.argv[2] if len(sys.argv) > 2 else "0.8"
raw, out = f"out/{ep}/voice_human_raw.wav", f"out/{ep}/voice_human.wav"
chain = ",".join([
    f"rubberband=tempo={tempo}:pitchq=quality:formant=preserved",
    "highpass=f=70",
    "equalizer=f=180:t=q:w=1:g=1.5",      # warmth
    "equalizer=f=6500:t=q:w=1.2:g=-1.5",  # tame synthetic fizz
    "acompressor=threshold=-21dB:ratio=2.5:attack=8:release=180:makeup=2",
    "aecho=0.8:0.6:14|23:0.05|0.03",      # very small room
    "loudnorm=I=-16:TP=-1.5:LRA=9",
])
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af", chain, "-ar", "44100", "-ac", "1", out], check=True)
print("mastered ->", out)
import os
gpu_py = os.path.abspath(".venv-indic/Scripts/python.exe")  # has CUDA torch -> Whisper sync takes ~1-2 min instead of ~30
subprocess.run([gpu_py if os.path.exists(gpu_py) else sys.executable, "-I", "-X", "utf8", "scripts/sync.py", ep, out], check=True)
