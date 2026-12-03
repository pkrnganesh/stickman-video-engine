// Ramayana Ep 16 (Telugu): "ఉంగరం". Lines: plans/ramayana/ep16_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram16_te.timings.json";
import lines from "../../out/ram16_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 52]), TITLE = new Set([4]), CHAPTER = new Set([5, 13, 17, 23, 29, 37, 45]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("hanuman_sita_ashoka_1916", 0.6, 0.4)],
  /* 1 */ [S("hanuman_sita_ashoka_1916", [0.75, 0.55, 2.0], [0.75, 0.5, 2.3], { grade: "night" })],
  /* 2 */ [S("hanuman_visit_lanka", [0.45, 0.2, 2.0], [0.4, 0.25, 2.3], { grade: "memory" })],
  /* 3 */ [S("hanuman_sita_ashoka_1916", [0.3, 0.25, 1.8], [0.3, 0.25, 2.1], { grade: "night" })],
  /* 4 */ [dim("hanuman_sita_ashoka_1916", 0.6, 0.35)],
  /* 5 */ [dim("ravana_1916", 0.5, 0.35)],
  /* 6 */ [S("ravana_ministers_asoka", [0.3, 0.4, 1.2], [0.3, 0.4, 1.4], { grade: "warm" })],
  /* 7 */ [S("ravana_1916", [0.5, 0.3, 1.2], [0.5, 0.25, 1.4], { grade: "warm", fx: ["embers"] })],
  /* 8 */ [S("ravana_1916", [0.65, 0.35, 1.6], [0.65, 0.3, 1.8])],
  /* 9 */ [S("ravana_1916", [0.35, 0.45, 1.6], [0.35, 0.4, 1.8])],
  /* 10 */ [S("sita_captivity_tagore", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "divine", fx: ["glow"] })],
  /* 11 */ [S("ravana_1916", [0.7, 0.4, 1.8], [0.7, 0.35, 2.1], { grade: "fire" })],
  /* 12 */ [S("ravana_1916", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], F)],
  /* 13 */ [dim("ravana_ministers_asoka", 0.78, 0.5)],
  /* 14 */ [S("ravana_ministers_asoka", [0.78, 0.5, 1.8], [0.78, 0.5, 2.1], { grade: "night" })],
  /* 15 */ [S("sita_captivity_tagore", [0.5, 0.4, 1.1], [0.5, 0.35, 1.25], { ...F, grade: "sorrow" })],
  /* 16 */ [S("hanuman_sita_ashoka_1916", [0.75, 0.55, 1.6], [0.72, 0.55, 1.9], { grade: "sorrow" })],
  /* 17 */ [dim("ravana_ministers_asoka", 0.8, 0.5)],
  /* 18 */ [S("ravana_ministers_asoka", [0.78, 0.5, 2.2], [0.78, 0.5, 2.5], { grade: "night" })],
  /* 19 */ [S("panchavati_events", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25], { grade: "divine", fx: ["glow"] })],
  /* 20 */ [S("ravana_1916", [0.6, 0.6, 1.3], [0.6, 0.55, 1.5], { grade: "storm" })],
  /* 21 */ [S("ravana_ministers_asoka", [0.85, 0.55, 2.0], [0.8, 0.5, 2.2], { grade: "night" })],
  /* 22 */ [S("hanuman_sita_ashoka_1916", [0.75, 0.5, 1.6], [0.75, 0.45, 1.9], { grade: "divine", fx: ["glow"] })],
  /* 23 */ [dim("hanuman_sita_ashoka_1916", 0.4, 0.2)],
  /* 24 */ [S("hanuman_sita_ashoka_1916", [0.3, 0.2, 2.0], [0.3, 0.2, 2.3])],
  /* 25 */ [S("hanuman_sita_ashoka_1916", [0.35, 0.25, 1.6], [0.4, 0.3, 1.8], { grade: "warm" })],
  /* 26 */ [S("dasaratha_court", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25], { grade: "memory" })],
  /* 27 */ [S("hanuman_visit_lanka", [0.45, 0.2, 2.2], [0.45, 0.2, 2.5], { grade: "memory" })],
  /* 28 */ [S("hanuman_sita_ashoka_1916", [0.55, 0.35, 1.2], [0.55, 0.35, 1.4])],
  /* 29 */ [dim("hanuman_visit_lanka", 0.6, 0.3)],
  /* 30 */ [S("hanuman_sita_ashoka_1916", [0.3, 0.25, 1.6], [0.32, 0.28, 1.8], { grade: "warm" })],
  /* 31 */ [S("hanuman_sita_ashoka_1916", [0.75, 0.45, 1.8], [0.75, 0.45, 2.0], { grade: "sorrow" })],
  /* 32 */ [S("rama_bow", [0.2, 0.42, 1.0], [0.2, 0.38, 1.15], { ...F, grade: "divine" })],
  /* 33 */ [S("sugriva_farewell", [0.5, 0.5, 1.1], [0.45, 0.5, 1.25], { grade: "memory" })],
  /* 34 */ [S("hanuman_visit_lanka", [0.6, 0.3, 2.4], [0.6, 0.3, 2.7], { grade: "divine", fx: ["glow"] })],
  /* 35 */ [S("hanuman_sita_ashoka_1916", [0.75, 0.4, 1.6], [0.75, 0.35, 1.9], { grade: "divine", fx: ["rays"] })],
  /* 36 */ [S("hanuman_visit_lanka", [0.75, 0.3, 1.8], [0.75, 0.3, 2.0])],
  /* 37 */ [dim("hanuman_visit_lanka", 0.75, 0.3)],
  /* 38 */ [S("hanuman_visit_lanka", [0.82, 0.3, 2.4], [0.82, 0.3, 2.7])],
  /* 39 */ [S("hanuman_visit_lanka", [0.68, 0.3, 2.4], [0.68, 0.3, 2.6], { grade: "warm" })],
  /* 40 */ [S("hanuman_shoulders_kalighat", [0.5, 0.6, 1.3], [0.5, 0.5, 0.95], { ...F, grade: "divine", fx: ["glow"] })],
  /* 41 */ [S("sita_captivity_tagore", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "night" })],
  /* 42 */ [S("hanuman_visit_lanka", [0.5, 0.55, 1.6], [0.5, 0.6, 1.9], { grade: "storm" })],
  /* 43 */ [S("hanuman_sita_ashoka_1916", [0.75, 0.5, 1.8], [0.75, 0.45, 2.1], { grade: "warm" })],
  /* 44 */ [S("rama_sita_enthroned", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25], { grade: "divine", fx: ["glow"] })],
  /* 45 */ [dim("exiles_hermitage_1200")],
  /* 46 */ [S("exiles_hermitage_1200", [0.5, 0.5, 1.1], [0.45, 0.55, 1.3], { grade: "memory" })],
  /* 47 */ [S("exiles_hermitage_1200", [0.4, 0.5, 1.5], [0.4, 0.5, 1.75], { grade: "memory", fx: ["glow"] })],
  /* 48 */ [S("hanuman_sita_ashoka_1916", [0.75, 0.45, 2.0], [0.75, 0.4, 2.3], { grade: "sorrow" })],
  /* 49 */ [S("hanuman_visit_lanka", [0.6, 0.3, 2.2], [0.6, 0.3, 2.5], { grade: "divine", fx: ["glow"] })],
  /* 50 */ [S("sita_captivity_tagore", [0.5, 0.4, 1.15], [0.5, 0.35, 1.3], { ...F, grade: "sorrow" })],
  /* 51 */ [S("hanuman_shoulders_kalighat", [0.5, 0.3, 1.1], [0.5, 0.3, 1.25], { ...F, grade: "divine", fx: ["glow"] })],
  /* 52 */ [S("ravana_ministers_asoka", [0.78, 0.45, 1.4], [0.72, 0.45, 1.2], { grade: "dim" })],
  /* 53 */ [S("ravana_ministers_asoka", [0.85, 0.4, 2.0], [0.85, 0.4, 2.3], { fx: ["shake"] })],
  /* 54 */ [dim("lanka_burning_1914", 0.5, 0.4)],
];

export const ram16_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [{ line: 50, at: 0.3, kind: "big", text: "1 నెల", sub: "సీత ఇచ్చిన గడువు" }],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Mewar, Pahari, Mughal, Kalighat, Khmer and Javanese works; Raja Ravi Varma; K. Venkatappa; British Library; The Met; Cleveland Museum of Art; LACMA; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
