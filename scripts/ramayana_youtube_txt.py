# usage: python scripts/ramayana_youtube_txt.py <n> <out.txt> "<telugu title>" "<english title>" "<summary>" "<chapters>"
# Writes the YouTube title/description/credits file for a Telugu Ramayana episode from its shot list + CREDITS.json.
import json, re, sys
n, out, te, en, summary, chapters = sys.argv[1:7]
cr = {c["file"][:-4]: c for c in json.load(open("public/ramayana_art/CREDITS.json", encoding="utf-8"))}
s = open(f"src/painting/ram{int(n):02d}_te.ts", encoding="utf-8").read()
used = sorted(set(re.findall(r'(?:S|dim)\("([a-z0-9_]+)"', s)))
lines = [f"- {cr[u]['title'][5:].rsplit('.', 1)[0]} ({cr[u]['date'] or 'date unknown'}; {cr[u]['license']}): {cr[u]['page']}" for u in used if u in cr]
txt = f"""TITLE
రామాయణం ఎపిసోడ్ {int(n)}: {te} | వాల్మీకి రామాయణం తెలుగులో | Ramayana Ep {int(n)} ({en})

DESCRIPTION
వాల్మీకి రామాయణం, మొదటి నుంచి చివరి వరకు, తెలుగులో. {summary}

అధ్యాయాలు:
{chapters}

ఆధారం: వాల్మీకి రామాయణం (M. N. Dutt 1891-94, R. T. H. Griffith 1870-74 అనువాదాలు).
Narration is AI-generated (Maya 2 Native, voice Malini).

PAINTINGS (public domain / CC0, via Wikimedia Commons)
""" + "\n".join(lines) + "\n\nMusic: original tanpura drone, made for this channel.\n"
open(out, "w", encoding="utf-8").write(txt)
print(len(lines), "paintings credited ->", out)
