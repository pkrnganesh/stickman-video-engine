"""Write the YouTube upload kit (title options, description with chapter timestamps, tags) for an episode.
usage (from stickman/):  python -I -X utf8 scripts/yt_metadata.py <episodeId>
Chapter times come from the synced timings, so run this after sync/narration."""
import json, sys

ep = sys.argv[1]
tm = json.load(open(f"src/episodes/{ep}.timings.json"))
meta = json.load(open(f"out/{ep}/lines_meta.json", encoding="utf-8"))
kit = json.load(open(f"out/{ep}/youtube_kit.json", encoding="utf-8"))

def ts(sec):
    sec = int(sec)
    return f"{sec // 60}:{sec % 60:02d}"

chapters = [("0:00", kit["intro_chapter"])]
names = iter(kit["chapters"])
for i, m in enumerate(meta):
    if m["kind"] == "chapter":
        chapters.append((ts(tm["scenes"][i]["s"]), next(names)))

lines = []
lines.append("TITLE OPTIONS (pick one; test the others later with YouTube's A/B 'Test & compare')")
lines += [f"  {i+1}. {t}" for i, t in enumerate(kit["titles"])]
lines.append("")
lines.append("DESCRIPTION " + "-" * 60)
lines.append(kit["hook"])
lines.append("")
lines += [f"{t} {n}" for t, n in chapters]
lines.append("")
lines += kit["body"]
lines.append("")
lines.append("Sources: " + "; ".join(kit["sources"]))
lines.append("")
lines.append(" ".join(kit["hashtags"]))
lines.append("-" * 72)
lines.append("")
lines.append("TAGS (paste into the Tags box)")
lines.append(", ".join(kit["tags"]))
lines.append("")
lines.append("PINNED COMMENT")
lines.append(kit["pinned_comment"])
lines.append("")
lines.append("UPLOAD CHECKLIST")
lines += [f"  [ ] {c}" for c in kit["checklist"]]
open(f"out/{ep}/youtube_upload.txt", "w", encoding="utf-8").write("\n".join(lines) + "\n")
print("\n".join(lines[:12]))
print(f"... -> out/{ep}/youtube_upload.txt ({len(chapters)} chapters)")
