// Ramayana Ep 11 (Telugu): "రాజుతో పోరాడిన పక్షి". Lines: plans/ramayana/ep11_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram11_te.timings.json";
import lines from "../../out/ram11_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 50]), TITLE = new Set([4]), CHAPTER = new Set([5, 10, 18, 23, 29, 37, 43]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("jatayu_attack_18c", 0.75, 0.45)],
  /* 1 */ [S("jatayu_attack_18c", [0.75, 0.45, 1.5], [0.6, 0.4, 1.25], { grade: "storm" })],
  /* 2 */ [S("ravana_sanyasi_watercolour", [0.4, 0.6, 1.2], [0.4, 0.6, 1.35], { grade: "night" })],
  /* 3 */ [S("jatayu_ravivarma_1906", [0.4, 0.5, 1.15], [0.4, 0.2, 1.4], { grade: "storm" })],
  /* 4 */ [dim("jatayu_attack_18c", 0.5, 0.45)],
  /* 5 */ [dim("jatayu_mughal_1605", 0.5, 0.45)],
  /* 6 */ [S("jatayu_mughal_1605", [0.5, 0.4, 1.3], [0.5, 0.45, 1.15], { grade: "storm" })],
  /* 7 */ [S("jatayu_attack_18c", [0.75, 0.45, 1.9], [0.75, 0.45, 2.15])],
  /* 8 */ [S("jatayu_attack_18c", [0.75, 0.5, 1.6], [0.75, 0.5, 1.8], { grade: "divine" })],
  /* 9 */ [S("jatayu_attack_18c", [0.15, 0.35, 1.8], [0.15, 0.35, 2.0], { grade: "storm" })],
  /* 10 */ [dim("jatayu_attack_18c", 0.5, 0.45)],
  /* 11 */ [S("jatayu_mughal_1605", [0.5, 0.5, 1.4], [0.5, 0.45, 1.2], { grade: "storm", fx: ["shake"] })],
  /* 12 */ [S("jatayu_attack_18c", [0.2, 0.75, 1.6], [0.25, 0.7, 1.4], { grade: "storm", fx: ["flash"] })],
  /* 13 */ [S("jatayu_attack_18c", [0.15, 0.35, 1.5], [0.15, 0.35, 1.75], { grade: "storm", fx: ["shake"] })],
  /* 14 */ [S("jatayu_attack_18c", [0.6, 0.45, 1.15], [0.6, 0.45, 1.3], { grade: "sorrow" })],
  /* 15 */ [S("jatayu_ravivarma_1906", [0.4, 0.25, 1.4], [0.4, 0.25, 1.65], { grade: "storm", fx: ["flash"] })],
  /* 16 */ [S("jatayu_ravivarma_1906", [0.4, 0.4, 1.2], [0.4, 0.5, 1.05], { grade: "sorrow" })],
  /* 17 */ [S("jatayu_ravivarma_1906", [0.4, 0.55, 1.5], [0.4, 0.55, 1.7], { grade: "storm" })],
  /* 18 */ [dim("valmiki_narada", 0.5, 0.3)],
  /* 19 */ [S("valmiki_narada", [0.5, 0.3, 1.25], [0.6, 0.25, 1.45], { grade: "storm" })],
  /* 20 */ [S("atri_anasuya_1635", [0.15, 0.62, 2.0], [0.15, 0.62, 2.2], { grade: "divine", fx: ["glow"] })],
  /* 21 */ [S("valmiki_narada", [0.7, 0.25, 1.6], [0.75, 0.2, 1.8], { grade: "sorrow" })],
  /* 22 */ [S("atri_anasuya_1635", [0.15, 0.6, 1.6], [0.15, 0.6, 1.8], { grade: "memory" })],
  /* 23 */ [dim("shurpanakha_shangri", 0.5, 0.5)],
  /* 24 */ [S("shurpanakha_shangri", [0.4, 0.45, 1.15], [0.6, 0.4, 1.3])],
  /* 25 */ [S("shurpanakha_shangri", [0.72, 0.32, 1.7], [0.72, 0.32, 1.9])],
  /* 26 */ [S("sita_ashoka_1916", [0.48, 0.55, 1.5], [0.48, 0.55, 1.75], { grade: "divine" })],
  /* 27 */ [S("sita_ashoka_1916", [0.48, 0.5, 1.2], [0.48, 0.5, 1.35])],
  /* 28 */ [S("sita_ashoka_1916", [0.4, 0.6, 1.1], [0.4, 0.55, 1.25], { grade: "night" })],
  /* 29 */ [dim("rama_meets_jatayu", 0.45, 0.55)],
  /* 30 */ [S("rama_meets_jatayu", [0.3, 0.5, 1.4], [0.45, 0.5, 1.6])],
  /* 31 */ [S("rama_bow", [0.2, 0.42, 1.6], [0.2, 0.42, 1.85], { grade: "sorrow" })],
  /* 32 */ [S("rama_meets_jatayu", [0.45, 0.55, 1.6], [0.45, 0.55, 1.85], { grade: "sorrow" })],
  /* 33 */ [S("rama_meets_jatayu", [0.5, 0.4, 1.2], [0.55, 0.4, 1.35], { grade: "sorrow" })],
  /* 34 */ [S("rama_meets_jatayu", [0.8, 0.75, 1.6], [0.8, 0.7, 1.8])],
  /* 35 */ [S("rama_bow", [0.25, 0.3, 1.4], [0.25, 0.3, 1.6], { grade: "storm", fx: ["shake"] })],
  /* 36 */ [S("rama_meets_jatayu", [0.45, 0.5, 1.3], [0.45, 0.5, 1.15], { grade: "sorrow" })],
  /* 37 */ [dim("rama_meets_jatayu", 0.6, 0.4)],
  /* 38 */ [S("jatayu_attack_18c", [0.2, 0.75, 1.5], [0.6, 0.6, 1.4], { grade: "sorrow" })],
  /* 39 */ [S("rama_meets_jatayu", [0.6, 0.4, 1.7], [0.6, 0.4, 1.95], { grade: "sorrow" })],
  /* 40 */ [S("jatayu_attack_18c", [0.75, 0.45, 1.8], [0.75, 0.45, 2.0], { grade: "sorrow" })],
  /* 41 */ [S("rama_meets_jatayu", [0.6, 0.4, 2.0], [0.6, 0.4, 2.2], { grade: "night" })],
  /* 42 */ [S("crossing_ganges_1712", [0.15, 0.45, 1.5], [0.2, 0.45, 1.7], { grade: "fire", fx: ["embers"] })],
  /* 43 */ [dim("kabandha_1830", 0.5, 0.55)],
  /* 44 */ [S("kabandha_1830", [0.5, 0.55, 1.3], [0.5, 0.5, 1.1], { grade: "storm" })],
  /* 45 */ [S("kabandha_met", [0.55, 0.38, 1.5], [0.45, 0.38, 1.7], { grade: "storm", fx: ["shake"] })],
  /* 46 */ [S("kabandha_met", [0.3, 0.38, 1.8], [0.3, 0.38, 2.0], { fx: ["flash"] })],
  /* 47 */ [S("kabandha_1830", [0.5, 0.5, 1.15], [0.5, 0.5, 1.3], { grade: "sorrow" })],
  /* 48 */ [S("yajna", [0.5, 0.6, 1.5], [0.5, 0.45, 1.2], { grade: "divine", fx: ["rays", "embers"] })],
  /* 49 */ [S("crossing_ganges_1712", [0.6, 0.55, 1.2], [0.7, 0.5, 1.4], { grade: "divine" })],
  /* 50 */ [dim("valmiki_narada", 0.5, 0.25)],
  /* 51 */ [S("valmiki_narada", [0.5, 0.25, 1.3], [0.6, 0.2, 1.5], { grade: "memory" })],
  /* 52 */ [S("valmiki_narada", [0.5, 0.3, 1.5], [0.5, 0.25, 1.25], { grade: "storm" })],
];

export const ram11_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [{ line: 7, at: 0.25, kind: "big", text: "60,000", sub: "సంవత్సరాల జటాయువు" }],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Pahari, Mewar, Mughal and Datia schools; The Met; Cleveland Museum of Art; LACMA; Chitra Ramayana 1916; Raja Ravi Varma) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
