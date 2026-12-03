// Ramayana Ep 10 (Telugu): "బంగారు జింక". Lines: plans/ramayana/ep10_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram10_te.timings.json";
import lines from "../../out/ram10_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 48]), TITLE = new Set([4]), CHAPTER = new Set([5, 10, 16, 23, 29, 37, 43]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("ravana_sanyasi_watercolour", 0.4, 0.6)],
  /* 1 */ [S("ravana_sanyasi_watercolour", [0.4, 0.6, 1.2], [0.45, 0.62, 1.4], { grade: "night" })],
  /* 2 */ [S("panchavati_events", [0.5, 0.55, 1.15], [0.6, 0.6, 1.35], { grade: "storm" })],
  /* 3 */ [S("shurpanakha_shangri", [0.72, 0.32, 1.6], [0.72, 0.32, 1.8], { grade: "storm" })],
  /* 4 */ [dim("golden_deer_1916", 0.5, 0.6)],
  /* 5 */ [dim("shurpanakha_shangri", 0.7, 0.35)],
  /* 6 */ [S("ravana_1916", [0.72, 0.3, 1.5], [0.72, 0.28, 1.75], { grade: "storm" })],
  /* 7 */ [S("shurpanakha_shangri", [0.6, 0.4, 1.2], [0.65, 0.38, 1.4])],
  /* 8 */ [S("gods_brahma_mughal", [0.5, 0.68, 1.2], [0.5, 0.68, 1.35], { grade: "memory" })],
  /* 9 */ [S("mareecha_dissuades", [0.15, 0.15, 1.6], [0.3, 0.3, 1.5])],
  /* 10 */ [dim("mareecha_dissuades", 0.35, 0.32)],
  /* 11 */ [S("mareecha_dissuades", [0.35, 0.32, 1.8], [0.35, 0.32, 2.0])],
  /* 12 */ [S("mareecha_dissuades", [0.4, 0.3, 1.6], [0.4, 0.3, 1.8], { grade: "night" })],
  /* 13 */ [S("subahu_maricha_1916", [0.5, 0.5, 1.0], [0.5, 0.5, 1.08], { ...F, grade: "memory" })],
  /* 14 */ [S("mareecha_dissuades", [0.4, 0.3, 2.0], [0.4, 0.3, 2.2], { grade: "storm", fx: ["shake"] })],
  /* 15 */ [S("mareecha_dissuades", [0.35, 0.32, 1.5], [0.35, 0.32, 1.3], { grade: "sorrow" })],
  /* 16 */ [dim("golden_deer_1916", 0.5, 0.6)],
  /* 17 */ [S("golden_deer_1916", [0.5, 0.5, 0.95], [0.5, 0.55, 1.06], F)],
  /* 18 */ [S("golden_deer_1916", [0.55, 0.7, 1.1], [0.55, 0.7, 1.25], { ...F, grade: "divine", fx: ["glow"] })],
  /* 19 */ [S("golden_deer_1916", [0.3, 0.4, 1.1], [0.3, 0.4, 1.22], F)],
  /* 20 */ [S("panchavati_food", [0.25, 0.6, 1.6], [0.25, 0.6, 1.8])],
  /* 21 */ [S("panchavati_food", [0.5, 0.42, 1.6], [0.5, 0.42, 1.8])],
  /* 22 */ [S("rama_bow", [0.22, 0.4, 1.4], [0.22, 0.4, 1.6])],
  /* 23 */ [dim("krauncha_1700", 0.5, 0.5)],
  /* 24 */ [S("krauncha_1700", [0.3, 0.5, 1.2], [0.6, 0.5, 1.3], { grade: "sorrow" })],
  /* 25 */ [S("tataka_1916", [0.45, 0.4, 1.5], [0.45, 0.4, 1.7], { fx: ["flash"] })],
  /* 26 */ [S("golden_deer_1916", [0.55, 0.7, 1.15], [0.55, 0.7, 1.3], { ...F, grade: "storm", fx: ["flash"] })],
  /* 27 */ [S("krauncha_1700", [0.5, 0.75, 1.6], [0.5, 0.7, 1.9], { grade: "night", fx: ["shake"] })],
  /* 28 */ [S("krauncha_1700", [0.6, 0.4, 1.3], [0.4, 0.45, 1.3], { grade: "storm" })],
  /* 29 */ [dim("panchavati_food", 0.7, 0.55)],
  /* 30 */ [S("panchavati_food", [0.75, 0.6, 1.7], [0.75, 0.6, 1.95], { grade: "storm" })],
  /* 31 */ [S("panchavati_food", [0.25, 0.6, 1.7], [0.25, 0.6, 1.9])],
  /* 32 */ [S("panchavati_food", [0.75, 0.6, 2.0], [0.75, 0.6, 2.2], { grade: "storm" })],
  /* 33 */ [S("panchavati_food", [0.75, 0.6, 2.2], [0.7, 0.6, 2.0], { grade: "storm", fx: ["shake"] })],
  /* 34 */ [S("panchavati_food", [0.25, 0.6, 1.9], [0.25, 0.6, 2.1], { grade: "sorrow" })],
  /* 35 */ [S("panchavati_food", [0.3, 0.55, 1.4], [0.15, 0.5, 1.4], { grade: "sorrow" })],
  /* 36 */ [S("panchavati_food", [0.5, 0.5, 1.1], [0.5, 0.5, 1.0], { grade: "memory" })],
  /* 37 */ [dim("ravana_disguise_17c", 0.3, 0.5)],
  /* 38 */ [S("ravana_mendicant_1916", [0.7, 0.5, 1.0], [0.7, 0.5, 1.12], F)],
  /* 39 */ [S("ravana_disguise_17c", [0.5, 0.5, 1.1], [0.6, 0.45, 1.3])],
  /* 40 */ [S("ravana_disguise_17c", [0.3, 0.45, 1.5], [0.3, 0.45, 1.7])],
  /* 41 */ [S("ravana_sanyasi_watercolour", [0.6, 0.7, 1.4], [0.6, 0.7, 1.6], { grade: "divine" })],
  /* 42 */ [S("ravana_sanyasi_watercolour", [0.25, 0.5, 1.4], [0.25, 0.45, 1.7], { grade: "storm" })],
  /* 43 */ [dim("jatayu_ravivarma_1906", 0.4, 0.5)],
  /* 44 */ [S("ravana_mendicant_1916", [0.3, 0.5, 1.1], [0.3, 0.5, 1.2], { ...F, grade: "divine" })],
  /* 45 */ [S("ravana_1916", [0.72, 0.3, 1.6], [0.72, 0.28, 1.85], { grade: "storm", fx: ["flash"] })],
  /* 46 */ [S("jatayu_ravivarma_1906", [0.4, 0.55, 1.4], [0.4, 0.5, 1.2], { grade: "storm", fx: ["shake"] })],
  /* 47 */ [S("jatayu_mughal_1605", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25], { grade: "memory" })],
  /* 48 */ [dim("jatayu_mughal_1605", 0.5, 0.45)],
  /* 49 */ [S("jatayu_ravivarma_1906", [0.45, 0.55, 1.6], [0.4, 0.2, 1.5], { grade: "storm" })],
  /* 50 */ [S("jatayu_ravivarma_1906", [0.4, 0.15, 1.7], [0.4, 0.15, 1.95], { grade: "storm" })],
];

export const ram10_te: EpisodeDef = {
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
