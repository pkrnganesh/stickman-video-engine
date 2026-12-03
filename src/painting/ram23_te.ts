// Ramayana Ep 23 (Telugu): "లక్ష్మణుడు, ఇంద్రజిత్తు". Lines: plans/ramayana/ep23_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram23_te.timings.json";
import lines from "../../out/ram23_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 40]), TITLE = new Set([4]), CHAPTER = new Set([5, 10, 14, 17, 23, 29, 34]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("indrajit_hanuman_brahma", 0.55, 0.6)],
  /* 1 */ [S("lakshmana_indrajit_walters", [0.75, 0.35, 1.6], [0.75, 0.35, 1.85], { grade: "night" })],
  /* 2 */ [S("hanuman_mountain_met", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "memory" })],
  /* 3 */ [S("vibhishana_meets_1916", [0.65, 0.3, 1.6], [0.65, 0.3, 1.8])],
  /* 4 */ [dim("lakshmana_indrajit_walters")],
  /* 5 */ [dim("indrajit_hanuman_brahma", 0.55, 0.6)],
  /* 6 */ [S("indrajit_hanuman_brahma", [0.55, 0.6, 1.6], [0.55, 0.55, 1.85])],
  /* 7 */ [S("gods_brahma_mughal", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], { ...F, grade: "divine" })],
  /* 8 */ [S("lakshmana_indrajit_walters", [0.8, 0.35, 1.8], [0.8, 0.35, 2.0], { grade: "night", fx: ["glow"] })],
  /* 9 */ [S("brahma_hamsa", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], { ...F, grade: "memory" })],
  /* 10 */ [dim("lakshmana_indrajit_walters", 0.12, 0.12)],
  /* 11 */ [S("allies_profile_1820", [0.5, 0.45, 1.0], [0.5, 0.45, 1.1], F)],
  /* 12 */ [S("yajna", [0.5, 0.7, 1.3], [0.5, 0.6, 1.5], { grade: "night", fx: ["embers"] })],
  /* 13 */ [S("lakshmana_indrajit_walters", [0.5, 0.6, 1.2], [0.5, 0.6, 1.4], { fx: ["shake"] })],
  /* 14 */ [dim("vibhishana_meets_1916", 0.6, 0.4)],
  /* 15 */ [S("indrajit_hanuman_brahma", [0.6, 0.65, 1.8], [0.6, 0.65, 2.0], { grade: "fire" })],
  /* 16 */ [S("vibhishana_meets_1916", [0.65, 0.3, 1.6], [0.65, 0.3, 1.85], { grade: "divine" })],
  /* 17 */ [dim("lakshmana_indrajit_walters", 0.5, 0.4)],
  /* 18 */ [S("lakshmana_indrajit_walters", [0.3, 0.35, 1.6], [0.35, 0.35, 1.8])],
  /* 19 */ [S("lakshmana_indrajit_walters", [0.5, 0.5, 1.1], [0.5, 0.5, 1.3], { grade: "storm", fx: ["shake"] })],
  /* 20 */ [S("lakshmana_indrajit_walters", [0.8, 0.4, 1.6], [0.8, 0.4, 1.85], { fx: ["flash"] })],
  /* 21 */ [S("battle_lanka_mewar", [0.6, 0.5, 1.4], [0.6, 0.5, 1.6], { grade: "storm" })],
  /* 22 */ [S("lakshmana_indrajit_walters", [0.5, 0.3, 1.4], [0.5, 0.3, 1.6], { grade: "divine", fx: ["flash", "rays"] })],
  /* 23 */ [dim("rama_kills_vali_impey", 0.5, 0.4)],
  /* 24 */ [S("rama_kills_vali_impey", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "divine", fx: ["glow"] })],
  /* 25 */ [S("rama_kills_vali_impey", [0.5, 0.3, 1.3], [0.5, 0.25, 1.5], { ...F, grade: "divine", fx: ["rays"] })],
  /* 26 */ [S("lakshmana_indrajit_walters", [0.8, 0.4, 1.4], [0.8, 0.4, 1.6], { grade: "divine", fx: ["flash", "glow"] })],
  /* 27 */ [S("gods_brahma_mughal", [0.5, 0.35, 1.0], [0.5, 0.3, 1.12], { ...F, grade: "divine", fx: ["petals"] })],
  /* 28 */ [S("hanuman_revives_met", [0.4, 0.55, 1.6], [0.4, 0.55, 1.85], { grade: "warm" })],
  /* 29 */ [dim("ravana_1916", 0.6, 0.4)],
  /* 30 */ [S("ravana_ministers_asoka", [0.25, 0.5, 1.8], [0.25, 0.5, 2.0], { grade: "sorrow" })],
  /* 31 */ [S("ravana_1916", [0.6, 0.6, 1.5], [0.6, 0.55, 1.7], { grade: "fire", fx: ["shake"] })],
  /* 32 */ [S("hanuman_before_ravana_mewar", [0.25, 0.55, 1.7], [0.25, 0.55, 1.9])],
  /* 33 */ [S("ravana_1916", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "sorrow" })],
  /* 34 */ [dim("battle_lanka_mewar")],
  /* 35 */ [S("ravana_killing_1916", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "storm" })],
  /* 36 */ [S("battle_lanka_mewar", [0.3, 0.4, 1.6], [0.3, 0.4, 1.8], { fx: ["flash"] })],
  /* 37 */ [S("atikaya_1595", [0.55, 0.45, 1.5], [0.55, 0.45, 1.7], { grade: "sorrow" })],
  /* 38 */ [S("hanuman_revives_met", [0.5, 0.6, 1.3], [0.5, 0.6, 1.5], { grade: "sorrow" })],
  /* 39 */ [S("hanuman_mountain_met", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "divine", fx: ["glow"] })],
  /* 40 */ [S("ravana_ministers_asoka", [0.3, 0.4, 1.4], [0.3, 0.4, 1.6], { grade: "night" })],
  /* 41 */ [S("ravana_killing_1916", [0.5, 0.3, 1.3], [0.5, 0.25, 1.5], { ...F, grade: "night", fx: ["embers"] })],
  /* 42 */ [dim("ravana_killing_1916", 0.5, 0.4)],
];

export const ram23_te: EpisodeDef = {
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
  credits: "Paintings: public domain / CC0 (Mewar, Pahari, Mughal, Kalighat and Javanese works; Raja Ravi Varma; The Met; Walters; British Library; LACMA; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
