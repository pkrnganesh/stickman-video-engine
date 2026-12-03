"""Caption words for a Short: the SCRIPT's spelling (names stay correct), timed by the Whisper transcript.
usage (from stickman/):  python -I scripts/short_words.py <episodeId>   -> src/episodes/<id>.words.json"""
import json, re, sys, difflib
ep = sys.argv[1]
lines = json.load(open(f"out/{ep}/lines.json", encoding="utf-8"))
tx = json.load(open(f"out/{ep}/voice_transcript.json", encoding="utf-8"))["words"]
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
words = [w for l in lines for w in l.split()]
sm = difflib.SequenceMatcher(None, [norm(w) for w in words], [norm(w["w"]) for w in tx], autojunk=False)
t = [None] * len(words)
for a, b, n in sm.get_matching_blocks():
    for k in range(n):
        t[a + k] = (tx[b + k]["s"], tx[b + k]["e"])
known = [i for i, v in enumerate(t) if v]
for i in range(len(words)):          # interpolate unmatched words between their neighbours
    if t[i] is None:
        p = max([j for j in known if j < i], default=None); q = min([j for j in known if j > i], default=None)
        s0 = t[p][1] if p is not None else 0.0
        s1 = t[q][0] if q is not None else s0 + 0.4 * (i - (p or 0))
        lo, hi = (p if p is not None else -1), (q if q is not None else len(words))
        f = (i - lo) / (hi - lo)
        s = s0 + (s1 - s0) * f
        t[i] = (s, s + 0.25)
out = [{"w": w, "s": round(a, 3), "e": round(b, 3)} for w, (a, b) in zip(words, t)]
json.dump(out, open(f"src/episodes/{ep}.words.json", "w", encoding="utf-8"), indent=0, ensure_ascii=False)
print(f"{ep}: {len(out)} caption words, {len(known)} matched")
