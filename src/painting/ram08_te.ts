// Ramayana Ep 8 (Telugu): "దండకారణ్యంలోకి". Lines: plans/ramayana/ep08_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram08_te.timings.json";
import lines from "../../out/ram08_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 52]), TITLE = new Set([4]), CHAPTER = new Set([5, 13, 17, 23, 33, 38, 44]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("valmiki_narada", 0.5, 0.5)],
  /* 1 */ [S("valmiki_narada", [0.5, 0.5, 1.15], [0.5, 0.45, 1.35], { grade: "sorrow" })],
  /* 2 */ [S("padukas_return", [0.5, 0.45, 1.2], [0.5, 0.45, 1.35])],
  /* 3 */ [S("krauncha_1700", [0.85, 0.4, 1.6], [0.75, 0.35, 1.35], { grade: "storm" })],
  /* 4 */ [dim("datia_giant", 0.4, 0.4)],
  /* 5 */ [dim("datia_giant", 0.5, 0.4)],
  /* 6 */ [S("datia_giant", [0.5, 0.3, 1.5], [0.5, 0.4, 1.25], { grade: "storm", fx: ["shake"] })],
  /* 7 */ [S("datia_giant", [0.6, 0.55, 1.6], [0.6, 0.55, 1.8], { grade: "storm" })],
  /* 8 */ [S("datia_giant", [0.3, 0.45, 1.7], [0.3, 0.45, 1.9], { grade: "sorrow" })],
  /* 9 */ [S("tataka_1916", [0.45, 0.4, 1.4], [0.45, 0.4, 1.6], { grade: "storm", fx: ["flash"] })],
  /* 10 */ [S("datia_giant", [0.3, 0.45, 1.5], [0.35, 0.45, 1.35])],
  /* 11 */ [S("datia_giant", [0.6, 0.6, 1.3], [0.6, 0.6, 1.5], { grade: "night" })],
  /* 12 */ [S("datia_giant", [0.5, 0.5, 1.15], [0.5, 0.45, 1.05], { grade: "divine", fx: ["rays"] })],
  /* 13 */ [dim("yajna")],
  /* 14 */ [S("agastya_1780", [0.5, 0.5, 0.95], [0.45, 0.55, 1.08], F)],
  /* 15 */ [S("agastya_1780", [0.75, 0.55, 1.1], [0.75, 0.55, 1.2], F)],
  /* 16 */ [S("yajna", [0.5, 0.7, 1.5], [0.5, 0.5, 1.2], { grade: "divine", fx: ["embers", "rays"] })],
  /* 17 */ [dim("agastya_1780")],
  /* 18 */ [S("agastya_1780", [0.4, 0.55, 1.0], [0.4, 0.55, 1.1], F)],
  /* 19 */ [S("krauncha_1700", [0.4, 0.75, 1.6], [0.45, 0.7, 1.4], { grade: "sorrow" })],
  /* 20 */ [S("krauncha_1700", [0.45, 0.7, 1.8], [0.45, 0.7, 2.0], { grade: "night" })],
  /* 21 */ [S("agastya_1780", [0.35, 0.55, 1.15], [0.35, 0.55, 1.25], F)],
  /* 22 */ [S("rama_bow", [0.2, 0.42, 1.45], [0.2, 0.4, 1.7], { grade: "divine" })],
  /* 23 */ [dim("panchavati_food", 0.7, 0.55)],
  /* 24 */ [S("panchavati_food", [0.75, 0.6, 1.5], [0.72, 0.6, 1.75], { grade: "night", fx: ["glow"] })],
  /* 25 */ [S("panchavati_food", [0.5, 0.45, 1.4], [0.5, 0.42, 1.6], { grade: "night" })],
  /* 26 */ [S("yajna", [0.5, 0.75, 1.8], [0.5, 0.72, 2.0], { grade: "fire", fx: ["glow"] })],
  /* 27 */ [S("gods_brahma_mughal", [0.35, 0.72, 1.6], [0.35, 0.72, 1.8], { grade: "memory" })],
  /* 28 */ [S("valmiki_recites", [0.47, 0.55, 1.6], [0.47, 0.55, 1.85], { grade: "memory" })],
  /* 29 */ [S("panchavati_food", [0.75, 0.6, 1.8], [0.75, 0.6, 2.0], { grade: "night" })],
  /* 30 */ [S("panchavati_food", [0.5, 0.42, 1.6], [0.5, 0.42, 1.85], { grade: "night" })],
  /* 31 */ [S("panchavati_food", [0.6, 0.5, 1.2], [0.6, 0.5, 1.35], { grade: "night", fx: ["glow"] })],
  /* 32 */ [S("panchavati_food", [0.5, 0.5, 1.1], [0.5, 0.5, 1.0], { grade: "divine" })],
  /* 33 */ [dim("valmiki_narada")],
  /* 34 */ [S("valmiki_narada", [0.4, 0.5, 1.2], [0.6, 0.5, 1.3])],
  /* 35 */ [S("krauncha_1700", [0.5, 0.35, 1.2], [0.5, 0.4, 1.35], { fx: ["rain"] })],
  /* 36 */ [S("panchavati_food", [0.5, 0.4, 1.05], [0.5, 0.45, 1.2], { grade: "divine" })],
  /* 37 */ [S("valmiki_recites", [0.4, 0.5, 1.2], [0.47, 0.55, 1.4])],
  /* 38 */ [dim("agastya_1780")],
  /* 39 */ [S("agastya_1780", [0.4, 0.5, 1.0], [0.4, 0.55, 1.12], { ...F, grade: "divine" })],
  /* 40 */ [S("gods_brahma_mughal", [0.5, 0.7, 1.2], [0.5, 0.7, 1.35], { grade: "memory" })],
  /* 41 */ [S("agastya_1780", [0.7, 0.55, 1.1], [0.6, 0.55, 1.2], F)],
  /* 42 */ [S("rama_bow", [0.22, 0.35, 1.3], [0.22, 0.35, 1.5], { grade: "divine", fx: ["rays", "flash"] })],
  /* 43 */ [S("cross_ganga_1775", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25])],
  /* 44 */ [dim("jatayu_attack_18c", 0.75, 0.5)],
  /* 45 */ [S("jatayu_attack_18c", [0.78, 0.45, 1.7], [0.75, 0.45, 1.45])],
  /* 46 */ [S("panchavati_food", [0.5, 0.4, 1.6], [0.5, 0.4, 1.8])],
  /* 47 */ [S("jatayu_attack_18c", [0.75, 0.4, 2.0], [0.75, 0.4, 2.2], { grade: "divine" })],
  /* 48 */ [S("jatayu_attack_18c", [0.75, 0.5, 1.6], [0.75, 0.5, 1.8])],
  /* 49 */ [S("rama_meets_jatayu", [0.55, 0.35, 1.3], [0.55, 0.35, 1.5], { grade: "divine" })],
  /* 50 */ [S("panchavati_food", [0.9, 0.4, 1.5], [0.75, 0.45, 1.3])],
  /* 51 */ [S("cross_ganga_1775", [0.5, 0.5, 1.2], [0.5, 0.45, 1.4], { grade: "memory" })],
  /* 52 */ [dim("panchavati_food", 0.5, 0.5)],
  /* 53 */ [S("panchavati_food", [0.5, 0.5, 1.3], [0.2, 0.4, 1.6], { grade: "night", fx: ["glow"] })],
  /* 54 */ [S("krauncha_1700", [0.85, 0.4, 1.8], [0.85, 0.4, 2.1], { grade: "night" })],
];

export const ram08_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Pahari, Mewar, Mughal and Datia schools; The Met; Cleveland Museum of Art; LACMA; Chitra Ramayana 1916; Raja Ravi Varma) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
