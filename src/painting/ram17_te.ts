// Ramayana Ep 17 (Telugu): "లంకా దహనం". Lines: plans/ramayana/ep17_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram17_te.timings.json";
import lines from "../../out/ram17_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 51]), TITLE = new Set([4]), CHAPTER = new Set([5, 9, 12, 16, 22, 28, 35, 44]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("lanka_burning_1914", 0.5, 0.4)],
  /* 1 */ [S("lanka_dahan_ravivarma", [0.4, 0.35, 1.2], [0.4, 0.3, 1.4], { grade: "fire", fx: ["embers"] })],
  /* 2 */ [S("ring_envoy_java", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25], { grade: "memory" })],
  /* 3 */ [S("ravana_ministers_asoka", [0.8, 0.45, 1.6], [0.8, 0.45, 1.85], { fx: ["shake"] })],
  /* 4 */ [dim("lanka_dahan_ravivarma")],
  /* 5 */ [dim("madhuvana_1720", 0.5, 0.5)],
  /* 6 */ [S("ravana_ministers_asoka", [0.78, 0.4, 1.3], [0.78, 0.45, 1.6], { fx: ["shake"] })],
  /* 7 */ [S("hanuman_shoulders_kalighat", [0.5, 0.4, 1.0], [0.5, 0.35, 1.15], { ...F, grade: "fire", fx: ["rays"] })],
  /* 8 */ [S("ravana_ministers_asoka", [0.2, 0.5, 1.8], [0.2, 0.5, 2.1])],
  /* 9 */ [dim("battle_lanka_mewar")],
  /* 10 */ [S("battle_lanka_mewar", [0.5, 0.5, 1.15], [0.5, 0.5, 1.35], { grade: "storm", fx: ["shake"] })],
  /* 11 */ [S("battle_lanka_mewar", [0.3, 0.4, 1.6], [0.35, 0.4, 1.8], { grade: "storm" })],
  /* 12 */ [dim("anoman_rawana_java")],
  /* 13 */ [S("anoman_rawana_java", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], F)],
  /* 14 */ [S("anoman_rawana_java", [0.3, 0.45, 1.6], [0.3, 0.45, 1.8], { fx: ["flash"] })],
  /* 15 */ [S("battle_lanka_mewar", [0.6, 0.5, 1.5], [0.6, 0.55, 1.3], { grade: "sorrow" })],
  /* 16 */ [dim("indrajit_hanuman_brahma", 0.5, 0.6)],
  /* 17 */ [S("indrajit_hanuman_brahma", [0.6, 0.65, 1.5], [0.6, 0.65, 1.7], { grade: "storm" })],
  /* 18 */ [S("indrajit_hanuman_brahma", [0.45, 0.65, 1.3], [0.5, 0.65, 1.5], { grade: "storm", fx: ["flash"] })],
  /* 19 */ [S("indrajit_hanuman_brahma", [0.5, 0.6, 1.1], [0.5, 0.6, 1.3], { grade: "divine", fx: ["rays"] })],
  /* 20 */ [S("indrajit_hanuman_brahma", [0.85, 0.65, 1.6], [0.85, 0.6, 1.9], { grade: "divine", fx: ["glow"] })],
  /* 21 */ [S("indrajit_hanuman_brahma", [0.35, 0.7, 1.7], [0.35, 0.65, 1.9])],
  /* 22 */ [dim("hanuman_before_ravana_mewar", 0.35, 0.5)],
  /* 23 */ [S("hanuman_before_ravana_mewar", [0.38, 0.5, 1.5], [0.38, 0.45, 1.8], { grade: "warm", fx: ["glow"] })],
  /* 24 */ [S("ravana_1916", [0.65, 0.3, 1.5], [0.65, 0.25, 1.7], { grade: "divine" })],
  /* 25 */ [S("hanuman_before_ravana_mewar", [0.55, 0.55, 1.4], [0.55, 0.55, 1.6])],
  /* 26 */ [S("hanuman_before_ravana_mewar", [0.75, 0.6, 1.6], [0.75, 0.6, 1.85])],
  /* 27 */ [S("hanuman_before_ravana_mewar", [0.5, 0.5, 1.05], [0.55, 0.5, 1.2], { grade: "storm" })],
  /* 28 */ [dim("hanuman_before_ravana_mewar", 0.6, 0.5)],
  /* 29 */ [S("hanuman_before_ravana_mewar", [0.35, 0.45, 1.8], [0.35, 0.45, 2.1], { grade: "fire", fx: ["shake"] })],
  /* 30 */ [S("hanuman_before_ravana_mewar", [0.15, 0.6, 1.7], [0.15, 0.6, 1.9])],
  /* 31 */ [S("ravana_1916", [0.7, 0.4, 1.6], [0.7, 0.35, 1.85], { grade: "fire" })],
  /* 32 */ [S("hanuman_before_ravana_mewar", [0.75, 0.6, 1.6], [0.72, 0.6, 1.85], { grade: "fire", fx: ["embers"] })],
  /* 33 */ [S("sita_captivity_tagore", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "divine", fx: ["glow"] })],
  /* 34 */ [S("lanka_dahan_ravivarma", [0.5, 0.3, 1.3], [0.5, 0.25, 1.5], { grade: "divine", fx: ["glow"] })],
  /* 35 */ [dim("lanka_burning_1914", 0.5, 0.5)],
  /* 36 */ [S("lanka_burning_1914", [0.4, 0.2, 1.3], [0.45, 0.25, 1.15], { grade: "fire", fx: ["embers"] })],
  /* 37 */ [S("lanka_burning_1914", [0.5, 0.5, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "fire", fx: ["embers", "shake"] })],
  /* 38 */ [S("lanka_dahan_ravivarma", [0.5, 0.5, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "fire", fx: ["embers", "glow"] })],
  /* 39 */ [S("ravana_ministers_asoka", [0.6, 0.4, 1.6], [0.6, 0.4, 1.8], { grade: "night" })],
  /* 40 */ [S("lanka_dahan_ravivarma", [0.5, 0.85, 1.6], [0.5, 0.85, 1.8], { grade: "night" })],
  /* 41 */ [S("sita_captivity_tagore", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "sorrow" })],
  /* 42 */ [S("gods_brahma_mughal", [0.5, 0.35, 1.0], [0.5, 0.3, 1.1], { ...F, grade: "divine", fx: ["glow"] })],
  /* 43 */ [S("hanuman_sita_ashoka_1916", [0.6, 0.4, 1.4], [0.6, 0.4, 1.6], { grade: "warm" })],
  /* 44 */ [dim("flying_hanuman_khmer", 0.5, 0.4)],
  /* 45 */ [S("flying_hanuman_khmer", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "divine", fx: ["rays"] })],
  /* 46 */ [S("mahendra_leap_1916", [0.8, 0.3, 1.8], [0.8, 0.3, 2.0], { fx: ["shake"] })],
  /* 47 */ [S("monkeys_crags_shangri", [0.5, 0.5, 1.2], [0.5, 0.5, 1.4], { grade: "divine", fx: ["glow"] })],
  /* 48 */ [S("madhuvana_1720", [0.5, 0.5, 1.1], [0.5, 0.5, 1.3], { grade: "warm" })],
  /* 49 */ [S("sugriva_tanjore", [0.5, 0.35, 1.0], [0.5, 0.3, 1.12], { ...F, grade: "warm" })],
  /* 50 */ [S("hanuman_carrying_rama", [0.5, 0.5, 1.1], [0.5, 0.5, 1.3], { grade: "divine", fx: ["glow"] })],
  /* 51 */ [S("rama_bow", [0.2, 0.42, 1.0], [0.2, 0.38, 1.15], { ...F, grade: "sorrow" })],
  /* 52 */ [S("hanuman_visit_lanka", [0.5, 0.5, 1.05], [0.5, 0.55, 1.25], { grade: "night" })],
  /* 53 */ [dim("hanuman_visit_lanka", 0.25, 0.3)],
];

export const ram17_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [{ line: 10, at: 0.3, kind: "big", text: "80,000", sub: "కింకరులు · ఒక్క వానరుడు" }],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Mewar, Pahari, Mughal, Kalighat, Khmer and Javanese works; Raja Ravi Varma; K. Venkatappa; British Library; The Met; Cleveland Museum of Art; LACMA; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
