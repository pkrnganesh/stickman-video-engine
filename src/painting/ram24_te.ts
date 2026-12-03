// Ramayana Ep 24 (Telugu): "రాముడు, రావణుడు". Lines: plans/ramayana/ep24_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram24_te.timings.json";
import lines from "../../out/ram24_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 41]), TITLE = new Set([4]), CHAPTER = new Set([5, 9, 15, 20, 24, 28, 34]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("ravana_killing_1916", 0.5, 0.4)],
  /* 1 */ [S("ravana_killing_1916", [0.5, 0.3, 1.3], [0.5, 0.25, 1.5], { ...F, grade: "storm", fx: ["flash"] })],
  /* 2 */ [S("lakshmana_indrajit_walters", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25], { grade: "memory" })],
  /* 3 */ [S("ravana_1916", [0.65, 0.35, 1.6], [0.65, 0.3, 1.85], { grade: "night" })],
  /* 4 */ [dim("ravana_killing_1916")],
  /* 5 */ [dim("gods_brahma_mughal", 0.5, 0.4)],
  /* 6 */ [S("gods_brahma_mughal", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], { ...F, grade: "divine", fx: ["rays"] })],
  /* 7 */ [S("lakshmana_indrajit_walters", [0.8, 0.35, 1.6], [0.8, 0.35, 1.8], { grade: "divine", fx: ["glow"] })],
  /* 8 */ [S("battle_lanka_mewar", [0.5, 0.5, 1.1], [0.5, 0.5, 1.3], { grade: "storm", fx: ["rain"] })],
  /* 9 */ [dim("battle_lanka_mewar")],
  /* 10 */ [S("gods_brahma_mughal", [0.5, 0.25, 1.4], [0.5, 0.2, 1.6], { ...F, grade: "divine" })],
  /* 11 */ [S("battle_lanka_mewar", [0.35, 0.4, 1.6], [0.35, 0.4, 1.8], { fx: ["flash"] })],
  /* 12 */ [S("ravana_killing_1916", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "fire", fx: ["shake"] })],
  /* 13 */ [S("lakshmana_indrajit_walters", [0.85, 0.35, 1.8], [0.85, 0.35, 2.0], { grade: "sorrow" })],
  /* 14 */ [S("ravana_1916", [0.65, 0.35, 1.6], [0.65, 0.35, 1.8], { grade: "warm" })],
  /* 15 */ [dim("agastya_1780", 0.5, 0.5)],
  /* 16 */ [S("agastya_1780", [0.5, 0.5, 1.1], [0.5, 0.5, 1.3], { grade: "divine", fx: ["glow"] })],
  /* 17 */ [S("agastya_1780", [0.4, 0.5, 1.5], [0.4, 0.5, 1.7], { grade: "divine", fx: ["rays"] })],
  /* 18 */ [S("rama_kills_vali_impey", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "divine", fx: ["rays", "glow"] })],
  /* 19 */ [S("gods_brahma_mughal", [0.5, 0.2, 1.6], [0.5, 0.15, 1.8], { ...F, grade: "divine", fx: ["rays"] })],
  /* 20 */ [dim("ravana_killing_1916", 0.5, 0.3)],
  /* 21 */ [S("ravana_killing_1916", [0.5, 0.25, 1.5], [0.5, 0.25, 1.7], { ...F, grade: "storm", fx: ["flash"] })],
  /* 22 */ [S("ravana_1916", [0.6, 0.3, 1.8], [0.6, 0.3, 2.0], { grade: "divine", fx: ["flash"] })],
  /* 23 */ [S("battle_lanka_mewar", [0.5, 0.5, 1.3], [0.5, 0.5, 1.5], { grade: "night" })],
  /* 24 */ [dim("lakshmana_indrajit_walters", 0.8, 0.35)],
  /* 25 */ [S("lakshmana_indrajit_walters", [0.8, 0.35, 1.8], [0.8, 0.35, 2.1])],
  /* 26 */ [S("rama_kills_vali_impey", [0.5, 0.3, 1.3], [0.5, 0.25, 1.5], { ...F, grade: "divine", fx: ["glow"] })],
  /* 27 */ [S("rama_kills_vali_impey", [0.5, 0.45, 1.0], [0.5, 0.45, 1.15], { ...F, grade: "divine", fx: ["rays", "glow"] })],
  /* 28 */ [dim("ravana_killing_1916", 0.5, 0.5)],
  /* 29 */ [S("ravana_killing_1916", [0.5, 0.4, 1.2], [0.5, 0.35, 1.4], { ...F, grade: "divine", fx: ["flash", "rays"] })],
  /* 30 */ [S("rama_kills_vali_impey", [0.5, 0.5, 1.0], [0.5, 0.5, 1.1], { ...F, grade: "warm" })],
  /* 31 */ [S("ravana_killing_1916", [0.5, 0.5, 1.0], [0.5, 0.5, 1.12], { ...F, grade: "sorrow" })],
  /* 32 */ [S("gods_brahma_mughal", [0.5, 0.35, 1.0], [0.5, 0.3, 1.12], { ...F, grade: "divine", fx: ["petals"] })],
  /* 33 */ [S("valmiki_recites", [0.47, 0.55, 1.3], [0.47, 0.55, 1.5], { grade: "memory" })],
  /* 34 */ [dim("death_of_ravana_17c", 0.5, 0.25)],
  /* 35 */ [S("death_of_ravana_17c", [0.75, 0.2, 1.8], [0.75, 0.2, 2.0], { grade: "sorrow" })],
  /* 36 */ [S("death_of_ravana_17c", [0.35, 0.2, 1.6], [0.35, 0.2, 1.8], { grade: "warm" })],
  /* 37 */ [S("death_of_ravana_17c", [0.4, 0.7, 1.6], [0.4, 0.7, 1.8], { grade: "sorrow" })],
  /* 38 */ [S("death_of_ravana_17c", [0.47, 0.7, 2.0], [0.47, 0.7, 2.2], { grade: "sorrow" })],
  /* 39 */ [S("ravana_ministers_asoka", [0.25, 0.5, 1.6], [0.25, 0.5, 1.8], { grade: "sorrow" })],
  /* 40 */ [S("yajna", [0.5, 0.7, 1.3], [0.5, 0.65, 1.5], { grade: "fire", fx: ["embers"] })],
  /* 41 */ [S("hanuman_sita_ashoka_1916", [0.6, 0.4, 1.4], [0.6, 0.4, 1.6], { grade: "warm" })],
  /* 42 */ [S("sita_captivity_tagore", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "divine", fx: ["glow"] })],
  /* 43 */ [S("vibhishana_bows_1790", [0.3, 0.6, 1.8], [0.3, 0.6, 2.0], { grade: "sorrow" })],
  /* 44 */ [dim("rama_kills_vali_impey", 0.5, 0.4)],
];

export const ram24_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [{ line: 22, at: 0.3, kind: "big", text: "100", sub: "తలలు · ప్రతిసారీ కొత్త తల" }],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Mewar, Pahari, Mughal, Kalighat and Javanese works; Raja Ravi Varma; The Met; Walters; British Library; LACMA; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
