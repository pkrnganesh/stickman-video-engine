// Ramayana Ep 21 (Telugu): "కుంభకర్ణుడు". Lines: plans/ramayana/ep21_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram21_te.timings.json";
import lines from "../../out/ram21_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 45]), TITLE = new Set([4]), CHAPTER = new Set([5, 10, 17, 22, 29, 33, 39]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("kumbhakarna_defeated_1670", 0.5, 0.5)],
  /* 1 */ [S("kumbhakarna_19c", [0.5, 0.3, 1.0], [0.5, 0.25, 1.12], { ...F, grade: "night", fx: ["glow"] })],
  /* 2 */ [S("hanuman_revives_met", [0.4, 0.55, 1.4], [0.4, 0.55, 1.6], { grade: "memory" })],
  /* 3 */ [S("ravana_1916", [0.65, 0.35, 1.6], [0.65, 0.3, 1.85], { grade: "night" })],
  /* 4 */ [dim("kumbhakarna_19c")],
  /* 5 */ [dim("kumbhakarna_19c", 0.5, 0.6)],
  /* 6 */ [S("kumbhakarna_19c", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "storm" })],
  /* 7 */ [S("gods_brahma_mughal", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], { ...F, grade: "divine", fx: ["glow"] })],
  /* 8 */ [S("brahma_hamsa", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], { ...F, grade: "memory" })],
  /* 9 */ [S("kumbhakarna_19c", [0.5, 0.2, 1.5], [0.5, 0.2, 1.7], { ...F, grade: "night" })],
  /* 10 */ [dim("kumbhakarna_defeated_1670", 0.5, 0.5)],
  /* 11 */ [S("ravana_ministers_asoka", [0.3, 0.5, 1.6], [0.3, 0.5, 1.8], { grade: "night" })],
  /* 12 */ [S("kumbhakarna_19c", [0.5, 0.35, 1.3], [0.5, 0.35, 1.5], { ...F, grade: "warm" })],
  /* 13 */ [S("kumbhakarna_defeated_1670", [0.5, 0.3, 1.4], [0.5, 0.3, 1.6], { fx: ["shake"] })],
  /* 14 */ [S("kumbhakarna_defeated_1670", [0.5, 0.55, 1.6], [0.5, 0.55, 1.85], { fx: ["shake"] })],
  /* 15 */ [S("kumbhakarna_defeated_1670", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, fx: ["shake"] })],
  /* 16 */ [S("kumbhakarna_19c", [0.5, 0.2, 1.6], [0.5, 0.2, 1.8], { ...F, grade: "fire" })],
  /* 17 */ [dim("hanuman_before_ravana_mewar", 0.35, 0.5)],
  /* 18 */ [S("ravana_1916", [0.65, 0.35, 1.6], [0.65, 0.3, 1.85], { grade: "sorrow" })],
  /* 19 */ [S("kumbhakarna_19c", [0.5, 0.3, 1.2], [0.5, 0.25, 1.35], F)],
  /* 20 */ [S("hanuman_before_ravana_mewar", [0.35, 0.5, 1.6], [0.35, 0.45, 1.9])],
  /* 21 */ [S("kumbhakarna_19c", [0.5, 0.5, 1.0], [0.5, 0.45, 1.1], { ...F, grade: "warm", fx: ["glow"] })],
  /* 22 */ [dim("kumbhakarna_defeated_1670", 0.5, 0.6)],
  /* 23 */ [S("kumbhakarna_defeated_1670", [0.5, 0.5, 1.0], [0.5, 0.4, 1.15], { ...F, grade: "storm", fx: ["shake"] })],
  /* 24 */ [S("vanara_bridge_1916", [0.5, 0.6, 1.3], [0.5, 0.6, 1.5], { grade: "storm" })],
  /* 25 */ [S("allies_profile_1820", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "fire" })],
  /* 26 */ [S("kumbhakarna_defeated_1670", [0.5, 0.85, 1.6], [0.5, 0.85, 1.8], { fx: ["shake"] })],
  /* 27 */ [S("kumbhakarna_defeated_1670", [0.4, 0.4, 1.7], [0.4, 0.4, 1.9], { grade: "storm" })],
  /* 28 */ [S("kumbhakarna_defeated_1670", [0.6, 0.6, 1.5], [0.6, 0.6, 1.7])],
  /* 29 */ [dim("sugriva_tanjore", 0.5, 0.4)],
  /* 30 */ [S("ravana_ministers_asoka", [0.35, 0.4, 1.4], [0.35, 0.4, 1.6], { grade: "warm", fx: ["petals"] })],
  /* 31 */ [S("sugriva_tanjore", [0.5, 0.35, 1.0], [0.5, 0.3, 1.12], { ...F, grade: "fire", fx: ["flash"] })],
  /* 32 */ [S("sugriva_roars", [0.3, 0.5, 1.3], [0.3, 0.5, 1.5], { fx: ["shake"] })],
  /* 33 */ [dim("rama_kills_vali_impey", 0.5, 0.4)],
  /* 34 */ [S("kumbhakarna_defeated_1670", [0.5, 0.45, 1.3], [0.5, 0.45, 1.5], { grade: "fire" })],
  /* 35 */ [S("rama_kills_vali_impey", [0.5, 0.4, 1.0], [0.5, 0.35, 1.15], { ...F, grade: "divine", fx: ["rays"] })],
  /* 36 */ [S("kumbhakarna_defeated_1670", [0.5, 0.5, 1.0], [0.5, 0.5, 1.15], { ...F, grade: "storm", fx: ["flash"] })],
  /* 37 */ [S("rama_kills_vali_impey", [0.5, 0.3, 1.3], [0.5, 0.25, 1.5], { ...F, grade: "divine", fx: ["rays", "glow"] })],
  /* 38 */ [S("gods_brahma_mughal", [0.5, 0.35, 1.0], [0.5, 0.3, 1.12], { ...F, grade: "divine", fx: ["petals"] })],
  /* 39 */ [dim("ravana_1916", 0.6, 0.4)],
  /* 40 */ [S("ravana_1916", [0.65, 0.35, 1.6], [0.65, 0.35, 1.9], { grade: "sorrow" })],
  /* 41 */ [S("hanuman_before_ravana_mewar", [0.25, 0.6, 1.6], [0.25, 0.6, 1.8])],
  /* 42 */ [S("battle_lanka_mewar", [0.5, 0.5, 1.1], [0.5, 0.5, 1.3], { grade: "storm" })],
  /* 43 */ [S("atikaya_1595", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "storm" })],
  /* 44 */ [S("atikaya_1595", [0.6, 0.35, 1.5], [0.6, 0.3, 1.7], { grade: "divine", fx: ["flash"] })],
  /* 45 */ [S("ravana_1916", [0.6, 0.3, 1.4], [0.6, 0.3, 1.6], { grade: "night" })],
  /* 46 */ [S("indrajit_hanuman_brahma", [0.55, 0.65, 1.5], [0.55, 0.6, 1.7], { grade: "night", fx: ["glow"] })],
  /* 47 */ [dim("indrajit_hanuman_brahma", 0.55, 0.6)],
];

export const ram21_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [{ line: 15, at: 0.3, kind: "big", text: "1000", sub: "ఏనుగులు · ఒక్క మేల్కొలుపు" }],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Mewar, Pahari, Mughal, Kalighat and Javanese works; Raja Ravi Varma; K. Venkatappa; The Met; Walters; British Library; LACMA; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
