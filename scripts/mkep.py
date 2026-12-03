# writes src/painting/ramNN_te.ts from a compact shot table
import sys, json
def write(n, title, cards, titles, chapters, rows, overlays, credits):
    ep=f"ram{n:02d}_te"
    head=f'''// Ramayana Ep {n} (Telugu): "{title}". Lines: plans/ramayana/ep{n:02d}_script_te.md.
import {{ EpisodeDef, Shot, LineKind }} from "./PaintingEpisode";
import timings from "../episodes/{ep}.timings.json";
import lines from "../../out/{ep}/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({{ x, y, s }});
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {{}}): Shot =>
  ({{ img, from: c(...from), to: c(...to), ...extra }});
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], {{ grade: "dim" }});
const F = {{ frame: true }} as const;

const CARD = new Set({json.dumps(cards)}), TITLE = new Set({json.dumps(titles)}), CHAPTER = new Set({json.dumps(chapters)});
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
'''
    body="".join(f"  /* {i} */ [{r}],\n" for i,r in enumerate(rows))
    tail=f'''];

export const {ep}: EpisodeDef = {{
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: {overlays},
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "{credits}",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
}};
'''
    open(f"src/painting/{ep}.ts","w",encoding="utf-8").write(head+body+tail)
    L=json.load(open(f"out/{ep}/lines.json",encoding="utf-8"))
    assert len(L)==len(rows), (ep,len(L),len(rows))
    p=f"src/episodes/{ep}.timings.json"
    import os
    if not os.path.exists(p):
        json.dump({"audio":f"voice_{ep}.wav","total":len(L)*2.0,"placeholder":True,"scenes":[{"s":i*2.0,"e":i*2.0+1.6} for i in range(len(L))]},open(p,"w"),indent=1)
    s=open("src/painting/index.ts").read()
    if f'from "./{ep}"' not in s:
        s=s.replace('import { ram01_te } from "./ram01_te";',f'import {{ {ep} }} from "./{ep}";\nimport {{ ram01_te }} from "./ram01_te";',1)
        s=s.replace("const eps = { ",f"const eps = {{ {ep}, ",1)
        open("src/painting/index.ts","w").write(s)
    print("ok",ep,len(rows))
