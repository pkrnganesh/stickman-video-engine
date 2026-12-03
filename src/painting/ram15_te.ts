// Ramayana Ep 15 (Telugu): "సముద్ర లంఘనం". Lines: plans/ramayana/ep15_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram15_te.timings.json";
import lines from "../../out/ram15_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 49]), TITLE = new Set([4]), CHAPTER = new Set([5, 12, 16, 23, 27, 36, 44]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("mahendra_leap_1916", 0.5, 0.4)],
  /* 1 */ [S("mahendra_leap_1916", [0.45, 0.45, 1.3], [0.4, 0.5, 1.6], { grade: "divine" })],
  /* 2 */ [S("sampati_meeting", [0.45, 0.55, 1.3], [0.45, 0.55, 1.5], { grade: "memory" })],
  /* 3 */ [S("hanuman_shoulders_kalighat", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], { ...F, grade: "divine" })],
  /* 4 */ [dim("mahendra_leap_1916", 0.5, 0.5)],
  /* 5 */ [dim("mahendra_leap_1916", 0.75, 0.3)],
  /* 6 */ [S("flying_hanuman_khmer", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "divine", fx: ["rays"] })],
  /* 7 */ [S("hanuman_shoulders_kalighat", [0.5, 0.6, 1.3], [0.5, 0.5, 0.95], { ...F, grade: "divine", fx: ["glow"] })],
  /* 8 */ [S("mahendra_leap_1916", [0.8, 0.65, 1.8], [0.8, 0.6, 2.0], { fx: ["shake"] })],
  /* 9 */ [S("mahendra_leap_1916", [0.8, 0.3, 1.9], [0.8, 0.3, 2.1])],
  /* 10 */ [S("mahendra_leap_1916", [0.45, 0.45, 1.4], [0.35, 0.5, 1.15], { grade: "divine", fx: ["petals"] })],
  /* 11 */ [S("hanuman_visit_lanka", [0.55, 0.65, 1.8], [0.5, 0.6, 2.0])],
  /* 12 */ [dim("hanuman_visit_lanka", 0.55, 0.7)],
  /* 13 */ [S("mahendra_leap_1916", [0.4, 0.85, 1.6], [0.5, 0.85, 1.8])],
  /* 14 */ [S("hanuman_visit_lanka", [0.8, 0.6, 2.2], [0.8, 0.55, 2.5], { grade: "divine", fx: ["glow"] })],
  /* 15 */ [S("hanuman_visit_lanka", [0.85, 0.35, 2.2], [0.85, 0.3, 2.4])],
  /* 16 */ [dim("surasa_mewar")],
  /* 17 */ [S("gods_brahma_mughal", [0.5, 0.4, 1.0], [0.5, 0.35, 1.1], F)],
  /* 18 */ [S("surasa_mewar", [0.72, 0.45, 1.6], [0.72, 0.45, 1.85], { grade: "storm" })],
  /* 19 */ [S("surasa_mewar", [0.5, 0.45, 1.1], [0.5, 0.45, 1.3])],
  /* 20 */ [S("surasa_mewar", [0.3, 0.4, 1.5], [0.3, 0.4, 1.7])],
  /* 21 */ [S("surasa_mewar", [0.55, 0.45, 1.8], [0.6, 0.45, 2.2], { fx: ["flash"] })],
  /* 22 */ [S("surasa_mewar", [0.45, 0.5, 1.05], [0.45, 0.5, 1.15], { grade: "divine", fx: ["glow"] })],
  /* 23 */ [dim("mahendra_leap_1916", 0.4, 0.8)],
  /* 24 */ [S("mahendra_leap_1916", [0.35, 0.55, 1.5], [0.35, 0.6, 1.3], { grade: "storm", fx: ["shake"] })],
  /* 25 */ [S("mahendra_leap_1916", [0.4, 0.85, 1.6], [0.4, 0.85, 1.8], { grade: "night" })],
  /* 26 */ [S("mahendra_leap_1916", [0.35, 0.75, 1.4], [0.35, 0.7, 1.7], { grade: "night", fx: ["flash"] })],
  /* 27 */ [dim("ravana_ministers_asoka", 0.3, 0.4)],
  /* 28 */ [S("pushpaka_chariot", [0.75, 0.68, 1.6], [0.75, 0.68, 1.8])],
  /* 29 */ [S("ravana_ministers_asoka", [0.3, 0.35, 1.2], [0.3, 0.3, 1.4], { grade: "warm", fx: ["glow"] })],
  /* 30 */ [S("ravana_ministers_asoka", [0.3, 0.55, 1.3], [0.3, 0.5, 1.5], { grade: "night" })],
  /* 31 */ [S("ravana_ministers_asoka", [0.35, 0.3, 1.6], [0.35, 0.3, 1.8], { grade: "night", fx: ["glow"] })],
  /* 32 */ [S("ravana_ministers_asoka", [0.12, 0.5, 2.2], [0.12, 0.5, 2.4], { grade: "night" })],
  /* 33 */ [S("ravana_ministers_asoka", [0.12, 0.5, 2.4], [0.12, 0.5, 2.6], { grade: "night", fx: ["shake", "flash"] })],
  /* 34 */ [S("brahma_hamsa", [0.5, 0.4, 1.0], [0.5, 0.35, 1.1], { ...F, grade: "memory" })],
  /* 35 */ [S("ravana_ministers_asoka", [0.35, 0.4, 1.1], [0.35, 0.45, 1.3], { grade: "night" })],
  /* 36 */ [dim("pushpaka_chariot", 0.5, 0.3)],
  /* 37 */ [S("ravana_ministers_asoka", [0.25, 0.45, 1.6], [0.25, 0.45, 1.9], { grade: "night" })],
  /* 38 */ [S("pushpaka_chariot", [0.5, 0.3, 1.0], [0.5, 0.25, 1.12], { ...F, grade: "warm", fx: ["glow"] })],
  /* 39 */ [S("hanuman_visit_lanka", [0.2, 0.8, 2.2], [0.2, 0.8, 2.4], { grade: "night" })],
  /* 40 */ [S("ravana_1916", [0.85, 0.3, 2.0], [0.85, 0.28, 2.3], { grade: "night", fx: ["glow"] })],
  /* 41 */ [S("sita_captivity_tagore", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "memory" })],
  /* 42 */ [S("ravana_1916", [0.9, 0.3, 2.6], [0.9, 0.28, 2.9], { grade: "night" })],
  /* 43 */ [S("hanuman_shoulders_kalighat", [0.5, 0.3, 1.1], [0.5, 0.3, 1.25], { ...F, grade: "night" })],
  /* 44 */ [dim("ravana_ministers_asoka", 0.4, 0.4)],
  /* 45 */ [S("ravana_ministers_asoka", [0.4, 0.4, 1.4], [0.4, 0.4, 1.2], { grade: "sorrow" })],
  /* 46 */ [S("rama_bow", [0.2, 0.42, 1.0], [0.2, 0.4, 1.12], { ...F, grade: "sorrow" })],
  /* 47 */ [S("flying_hanuman_khmer", [0.5, 0.3, 1.1], [0.5, 0.3, 1.25], { ...F, grade: "divine", fx: ["rays"] })],
  /* 48 */ [S("ravana_ministers_asoka", [0.75, 0.45, 1.5], [0.78, 0.5, 1.8], { grade: "night" })],
  /* 49 */ [S("hanuman_sita_ashoka_1916", [0.7, 0.6, 1.6], [0.7, 0.6, 1.8], { grade: "night" })],
  /* 50 */ [S("hanuman_sita_ashoka_1916", [0.75, 0.55, 2.0], [0.75, 0.5, 2.3], { grade: "night" })],
  /* 51 */ [dim("hanuman_sita_ashoka_1916", 0.7, 0.5)],
];

export const ram15_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [{ line: 1, at: 0.3, kind: "big", text: "100", sub: "యోజనాలు · ఒక్క దూకు" }],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Mewar, Pahari, Mughal, Kalighat, Khmer and Javanese works; Raja Ravi Varma; K. Venkatappa; British Library; The Met; Cleveland Museum of Art; LACMA; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
