// Ramayana Ep 9 (Telugu): "శూర్పణఖ". Lines: plans/ramayana/ep09_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram09_te.timings.json";
import lines from "../../out/ram09_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 51]), TITLE = new Set([4]), CHAPTER = new Set([5, 13, 18, 24, 29, 39, 44]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("panchavati_events", 0.65, 0.6)],
  /* 1 */ [S("panchavati_events", [0.65, 0.6, 1.5], [0.6, 0.6, 1.3], { grade: "storm" })],
  /* 2 */ [S("agastya_1780", [0.4, 0.55, 1.0], [0.4, 0.55, 1.1], F)],
  /* 3 */ [S("panchavati_food", [0.5, 0.5, 1.3], [0.2, 0.4, 1.6], { grade: "night" })],
  /* 4 */ [dim("panchavati_events", 0.5, 0.5)],
  /* 5 */ [dim("panchavati_events", 0.4, 0.3)],
  /* 6 */ [S("panchavati_events", [0.35, 0.25, 1.5], [0.45, 0.22, 1.7])],
  /* 7 */ [S("panchavati_events", [0.5, 0.22, 1.8], [0.5, 0.22, 2.0])],
  /* 8 */ [S("shurpanakha_shangri", [0.7, 0.35, 1.5], [0.7, 0.35, 1.7], { grade: "memory" })],
  /* 9 */ [S("panchavati_events", [0.45, 0.22, 2.0], [0.45, 0.22, 2.2])],
  /* 10 */ [S("panchavati_food", [0.6, 0.5, 1.3], [0.72, 0.55, 1.5])],
  /* 11 */ [S("panchavati_food", [0.25, 0.6, 1.5], [0.25, 0.6, 1.7])],
  /* 12 */ [S("panchavati_food", [0.5, 0.5, 1.1], [0.5, 0.5, 1.2])],
  /* 13 */ [dim("panchavati_events", 0.4, 0.3)],
  /* 14 */ [S("panchavati_events", [0.4, 0.25, 1.8], [0.4, 0.25, 2.0], { grade: "storm", fx: ["shake"] })],
  /* 15 */ [S("panchavati_food", [0.72, 0.6, 1.8], [0.72, 0.6, 2.0], { grade: "storm" })],
  /* 16 */ [S("panchavati_food", [0.3, 0.6, 1.6], [0.3, 0.6, 1.8], { grade: "storm", fx: ["flash"] })],
  /* 17 */ [S("krauncha_1700", [0.85, 0.4, 1.7], [0.75, 0.35, 1.4], { grade: "storm" })],
  /* 18 */ [dim("panchavati_events", 0.2, 0.65)],
  /* 19 */ [S("panchavati_events", [0.2, 0.65, 1.7], [0.2, 0.65, 1.9], { grade: "storm" })],
  /* 20 */ [S("panchavati_events", [0.2, 0.65, 1.9], [0.25, 0.6, 2.1], { grade: "storm", fx: ["shake"] })],
  /* 21 */ [S("panchavati_events", [0.3, 0.6, 1.5], [0.3, 0.6, 1.7], { grade: "storm" })],
  /* 22 */ [S("panchavati_events", [0.65, 0.6, 1.8], [0.65, 0.6, 2.0], { fx: ["flash"] })],
  /* 23 */ [S("panchavati_events", [0.2, 0.7, 1.6], [0.2, 0.7, 1.4], { grade: "storm" })],
  /* 24 */ [dim("battle_lanka_mewar", 0.4, 0.5)],
  /* 25 */ [S("ravana_killing_1916", [0.5, 0.5, 1.05], [0.5, 0.45, 1.25], { grade: "storm", fx: ["shake"] })],
  /* 26 */ [S("krauncha_1700", [0.5, 0.3, 1.3], [0.5, 0.3, 1.5], { grade: "storm", fx: ["rain"] })],
  /* 27 */ [S("panchavati_events", [0.82, 0.6, 1.8], [0.82, 0.6, 2.0])],
  /* 28 */ [S("panchavati_events", [0.65, 0.6, 2.0], [0.65, 0.6, 2.3], { grade: "storm" })],
  /* 29 */ [dim("panchavati_events", 0.5, 0.55)],
  /* 30 */ [S("ravana_killing_1916", [0.5, 0.5, 1.15], [0.45, 0.4, 1.4], { grade: "storm", fx: ["shake"] })],
  /* 31 */ [S("panchavati_events", [0.65, 0.6, 1.6], [0.6, 0.6, 1.8], { fx: ["flash"] })],
  /* 32 */ [S("gods_brahma_mughal", [0.5, 0.68, 1.2], [0.5, 0.66, 1.35], { grade: "storm", fx: ["rays"] })],
  /* 33 */ [S("panchavati_events", [0.2, 0.65, 1.5], [0.25, 0.65, 1.7], { grade: "storm" })],
  /* 34 */ [S("panchavati_events", [0.5, 0.55, 1.3], [0.6, 0.6, 1.5], { grade: "storm", fx: ["shake"] })],
  /* 35 */ [S("rama_bow", [0.22, 0.35, 1.5], [0.22, 0.35, 1.75], { grade: "divine", fx: ["flash"] })],
  /* 36 */ [S("panchavati_events", [0.5, 0.5, 1.15], [0.5, 0.5, 1.02])],
  /* 37 */ [S("gods_brahma_mughal", [0.5, 0.66, 1.3], [0.5, 0.66, 1.15], { grade: "divine", fx: ["petals"] })],
  /* 38 */ [S("panchavati_events", [0.82, 0.6, 1.6], [0.82, 0.6, 1.8], { grade: "divine" })],
  /* 39 */ [dim("mareecha_dissuades", 0.4, 0.35)],
  /* 40 */ [S("panchavati_events", [0.1, 0.6, 1.6], [0.1, 0.6, 1.8], { grade: "storm" })],
  /* 41 */ [S("shurpanakha_shangri", [0.7, 0.35, 1.4], [0.7, 0.35, 1.6])],
  /* 42 */ [S("mareecha_dissuades", [0.35, 0.32, 1.6], [0.35, 0.32, 1.8])],
  /* 43 */ [S("mareecha_dissuades", [0.2, 0.15, 1.6], [0.2, 0.15, 1.4])],
  /* 44 */ [dim("shurpanakha_shangri", 0.6, 0.4)],
  /* 45 */ [S("shurpanakha_shangri", [0.4, 0.4, 1.4], [0.5, 0.38, 1.6], { grade: "storm" })],
  /* 46 */ [S("shurpanakha_shangri", [0.5, 0.35, 1.7], [0.5, 0.35, 1.9], { grade: "storm" })],
  /* 47 */ [S("shurpanakha_shangri", [0.5, 0.5, 1.15], [0.5, 0.5, 1.3], { grade: "storm" })],
  /* 48 */ [S("shurpanakha_shangri", [0.72, 0.32, 1.8], [0.72, 0.32, 2.0], { grade: "storm" })],
  /* 49 */ [S("panchavati_food", [0.5, 0.42, 1.6], [0.75, 0.6, 1.7])],
  /* 50 */ [S("panchavati_food", [0.75, 0.6, 1.9], [0.75, 0.6, 2.1], { grade: "divine" })],
  /* 51 */ [dim("ravana_1916", 0.72, 0.3)],
  /* 52 */ [S("ravana_1916", [0.72, 0.28, 1.9], [0.72, 0.28, 2.2], { grade: "night" })],
  /* 53 */ [S("ravana_1916", [0.72, 0.3, 1.6], [0.72, 0.3, 1.4], { grade: "storm" })],
];

export const ram09_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [{ line: 36, at: 0.1, kind: "big", text: "14,000", sub: "రాక్షసులు · ఒక్క రాముడు" }],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Pahari, Mewar, Mughal and Datia schools; The Met; Cleveland Museum of Art; LACMA; Chitra Ramayana 1916; Raja Ravi Varma) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
