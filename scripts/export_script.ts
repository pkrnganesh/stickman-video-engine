// usage: node scripts/export_script.ts <episodeId>
// Writes out/<id>/script.txt (paste into ElevenLabs), out/<id>/script_annotated.md, out/<id>/lines.json
import { mkdirSync, writeFileSync } from "node:fs";
import { lego } from "../src/episodes/lego.ts";
import { jensen } from "../src/episodes/jensen.ts";
import { SHORTS } from "../src/episodes/shorts_jensen.ts";

const EPISODES: Record<string, any> = { lego, jensen };
for (const sh of SHORTS) EPISODES[sh.ep.id] = sh.ep;
const id = process.argv[2] ?? "lego";
const ep = EPISODES[id];
const dir = `out/${id}`;
mkdirSync(dir, { recursive: true });

const lines: string[] = ep.scenes.map((s: any) => s.t);
writeFileSync(`${dir}/lines.json`, JSON.stringify(lines, null, 1));
writeFileSync(`${dir}/script.txt`, lines.join("\n\n") + "\n");

// per-line metadata for the narrator: kind of shot + who speaks quoted dialogue
const meta = ep.scenes.map((s: any) => {
  const kind = s.chapter ? "chapter" : s.title ? "title" : s.card ? "card" : /^["“]/.test(s.t) ? "dialog" : "narration";
  const speaker = kind === "dialog" ? (s.items ?? []).find((it: any) => it.k === "char" && it.talk)?.who ?? null : null;
  return { t: s.t, kind, speaker };
});
writeFileSync(`${dir}/lines_meta.json`, JSON.stringify(meta, null, 1));

let md = `# ${ep.title}\n\n`;
ep.scenes.forEach((s: any, i: number) => {
  if (s.chapter) md += `\n## ${s.chapter.replace("|", ": ")}\n\n`;
  const vis = s.card || s.title ? "[black text card]" : `[${s.bg}]`;
  md += `${i + 1}. ${s.t}  _${vis}_\n`;
});
const words = lines.join(" ").split(/\s+/).length;
md += `\n---\n${lines.length} lines · ${words} words · ≈ ${(words / 160).toFixed(1)} min at 160 wpm\n`;
writeFileSync(`${dir}/script_annotated.md`, md);
console.log(`${lines.length} lines, ${words} words -> ${dir}`);
