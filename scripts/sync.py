"""Re-time an episode's scenes to a real voiceover (ElevenLabs or your own recording).

usage (from stickman/):  python -I scripts/sync.py <episodeId> <path-to-voice.mp3|wav>

1. copies the audio into public/voice_<id>.<ext>
2. transcribes it (scripts/transcribe.py — Whisper, CPU)
3. lines up the transcript with the script lines in out/<id>/lines.json
4. writes src/episodes/<id>.timings.json  -> then render normally.
The narration must follow the exported script (small ad-libs are fine).
"""
import json, os, re, shutil, subprocess, sys, difflib

ep, audio = sys.argv[1], sys.argv[2]
out_path = sys.argv[3] if len(sys.argv) > 3 else f"src/episodes/{ep}.timings.json"
ext = os.path.splitext(audio)[1].lower()
dst = f"public/voice_{ep}{ext}"
shutil.copyfile(audio, dst)

tx = f"out/{ep}/voice_transcript.json"
if not os.path.exists(tx) or os.path.getmtime(tx) < os.path.getmtime(dst):
    env = dict(os.environ, PYTHONIOENCODING="utf-8")
    subprocess.run([sys.executable, "-I", "scripts/transcribe.py", dst, tx, "--lang", "en"], check=True, env=env)
words = json.load(open(tx, encoding="utf-8"))["words"]

norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
lines = json.load(open(f"out/{ep}/lines.json", encoding="utf-8"))
script_tokens, line_of = [], []
for i, l in enumerate(lines):
    for w in l.split():
        n = norm(w)
        if n:
            script_tokens.append(n); line_of.append(i)
tx_tokens = [norm(w["w"]) for w in words]

sm = difflib.SequenceMatcher(None, script_tokens, tx_tokens, autojunk=False)
s2t = {}
for a, b, n in sm.get_matching_blocks():
    for k in range(n):
        s2t[a + k] = b + k

dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", dst],
                           capture_output=True, text=True).stdout.strip())
first_tok = {}
for k, li in enumerate(line_of):
    first_tok.setdefault(li, k)

starts, misses = [], 0
for i in range(len(lines)):
    k0 = first_tok.get(i)
    t = None
    if k0 is not None:
        # first matched token of this line (allow a few unmatched leading words)
        k = k0
        while k < len(line_of) and line_of[k] == i:
            if k in s2t:
                # matched word start, backed off ~0.3 s per unmatched leading word
                t = words[s2t[k]]["s"] - 0.3 * (k - k0)
                break
            k += 1
    if t is None:
        misses += 1
    starts.append(t)

# fill gaps by interpolation, enforce order
for i in range(len(starts)):
    if starts[i] is None:
        prev = next((starts[j] for j in range(i - 1, -1, -1) if starts[j] is not None), 0.0)
        nxt = next(((j, starts[j]) for j in range(i + 1, len(starts)) if starts[j] is not None), (len(starts), dur))
        starts[i] = prev + (nxt[1] - prev) / (nxt[0] - i + 1)
starts[0] = 0.0
for i in range(1, len(starts)):
    starts[i] = max(starts[i], starts[i - 1] + 0.6)
starts = [max(0.0, s - 0.08) if i else 0.0 for i, s in enumerate(starts)]

total = round(dur + 0.6, 3)
tm = {"audio": os.path.basename(dst), "total": total,
      "scenes": [{"s": round(s, 3), "e": round(starts[i + 1] if i + 1 < len(starts) else dur, 3)} for i, s in enumerate(starts)]}
json.dump(tm, open(out_path, "w"), indent=1)
print(f"synced {len(lines)} lines to {dur:.1f}s of audio ({misses} lines interpolated)")
