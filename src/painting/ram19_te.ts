// Ramayana Ep 19 (Telugu): "సముద్రం మీద వారధి". Lines: plans/ramayana/ep19_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram19_te.timings.json";
import lines from "../../out/ram19_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 43]), TITLE = new Set([4]), CHAPTER = new Set([5, 11, 14, 21, 28, 34, 39]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("counterfeit_head", 0.6, 0.55)],
  /* 1 */ [S("counterfeit_head", [0.62, 0.55, 1.6], [0.62, 0.55, 1.85], { grade: "sorrow" })],
  /* 2 */ [S("vibhishana_meets_1916", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "memory" })],
  /* 3 */ [S("monkeys_crags_shangri", [0.5, 0.5, 1.2], [0.5, 0.5, 1.4], { grade: "warm" })],
  /* 4 */ [dim("vanara_bridge_1916", 0.5, 0.5)],
  /* 5 */ [dim("spies_caught_1725", 0.6, 0.4)],
  /* 6 */ [S("vanara_bridge_1916", [0.5, 0.55, 1.3], [0.5, 0.5, 1.5])],
  /* 7 */ [S("vanara_bridge_1916", [0.45, 0.7, 1.6], [0.45, 0.7, 1.8])],
  /* 8 */ [S("spies_caught_1725", [0.6, 0.3, 1.4], [0.65, 0.35, 1.7], { grade: "warm" })],
  /* 9 */ [S("spies_caught_1725", [0.55, 0.45, 1.1], [0.55, 0.45, 1.25], { grade: "divine", fx: ["glow"] })],
  /* 10 */ [S("vanara_bridge_1916", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "memory" })],
  /* 11 */ [dim("spies_released_met", 0.6, 0.5)],
  /* 12 */ [S("hanuman_carrying_rama", [0.5, 0.5, 1.1], [0.5, 0.5, 1.3])],
  /* 13 */ [S("vibhishana_bows_1790", [0.8, 0.2, 1.7], [0.8, 0.2, 1.9], { grade: "warm" })],
  /* 14 */ [dim("spies_caught_1725", 0.85, 0.5)],
  /* 15 */ [S("spies_caught_1725", [0.75, 0.45, 1.8], [0.75, 0.45, 2.1])],
  /* 16 */ [S("spies_caught_1725", [0.82, 0.55, 2.0], [0.82, 0.55, 2.3])],
  /* 17 */ [S("spies_released_met", [0.62, 0.6, 1.6], [0.65, 0.6, 1.85])],
  /* 18 */ [S("spies_released_met", [0.2, 0.2, 1.8], [0.2, 0.2, 2.0])],
  /* 19 */ [S("allies_profile_1820", [0.5, 0.45, 1.0], [0.5, 0.45, 1.1], F)],
  /* 20 */ [S("ravana_ministers_asoka", [0.25, 0.5, 1.6], [0.25, 0.5, 1.9], { grade: "fire" })],
  /* 21 */ [dim("counterfeit_head", 0.3, 0.5)],
  /* 22 */ [S("counterfeit_head", [0.3, 0.5, 1.6], [0.3, 0.5, 1.8], { grade: "sorrow" })],
  /* 23 */ [S("counterfeit_head", [0.62, 0.55, 1.8], [0.62, 0.55, 2.1], { grade: "sorrow" })],
  /* 24 */ [S("sita_captivity_tagore", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "sorrow" })],
  /* 25 */ [S("counterfeit_head", [0.5, 0.5, 1.05], [0.5, 0.5, 1.2], { grade: "sorrow" })],
  /* 26 */ [S("counterfeit_head", [0.85, 0.55, 1.8], [0.85, 0.55, 2.0], { grade: "divine", fx: ["glow"] })],
  /* 27 */ [S("ravana_ministers_asoka", [0.8, 0.5, 1.8], [0.8, 0.5, 2.0])],
  /* 28 */ [dim("ravana_ministers_asoka", 0.3, 0.4)],
  /* 29 */ [S("hanuman_before_ravana_mewar", [0.25, 0.55, 1.6], [0.25, 0.55, 1.8])],
  /* 30 */ [S("ravana_ministers_asoka", [0.5, 0.65, 1.2], [0.5, 0.6, 1.4], { grade: "storm" })],
  /* 31 */ [S("vibhishana_bows_1790", [0.75, 0.15, 2.0], [0.8, 0.15, 2.3])],
  /* 32 */ [S("angada_crown_met", [0.45, 0.2, 1.8], [0.45, 0.2, 2.0], { fx: ["shake"] })],
  /* 33 */ [S("hanuman_carrying_rama", [0.5, 0.5, 1.3], [0.5, 0.5, 1.5], { grade: "warm" })],
  /* 34 */ [dim("angada_crown_met", 0.5, 0.5)],
  /* 35 */ [S("vibhishana_bows_1790", [0.3, 0.6, 1.5], [0.3, 0.6, 1.7])],
  /* 36 */ [S("angada_crown_met", [0.2, 0.5, 1.6], [0.2, 0.5, 1.8])],
  /* 37 */ [S("angada_crown_met", [0.3, 0.55, 1.8], [0.3, 0.5, 2.0], { grade: "storm" })],
  /* 38 */ [S("angada_crown_met", [0.6, 0.2, 1.6], [0.7, 0.2, 1.8], { fx: ["shake"] })],
  /* 39 */ [dim("battle_lanka_mewar")],
  /* 40 */ [S("battle_lanka_mewar", [0.5, 0.5, 1.1], [0.5, 0.5, 1.3], { fx: ["shake"] })],
  /* 41 */ [S("lakshmana_indrajit_walters", [0.5, 0.6, 1.2], [0.5, 0.6, 1.4], { grade: "storm" })],
  /* 42 */ [S("battle_lanka_mewar", [0.3, 0.4, 1.6], [0.3, 0.4, 1.8], { grade: "night" })],
  /* 43 */ [S("nagapasha_met", [0.75, 0.55, 1.6], [0.75, 0.55, 1.9], { grade: "night" })],
  /* 44 */ [S("nagapasha_met", [0.5, 0.5, 1.0], [0.5, 0.5, 1.15], { grade: "sorrow" })],
  /* 45 */ [dim("nagapasha_met", 0.75, 0.55)],
];

export const ram19_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [{ line: 9, at: 0.3, kind: "big", text: "5", sub: "రోజులు · వంద యోజనాల వారధి" }],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Mewar, Pahari, Mughal, Kalighat and Javanese works; Raja Ravi Varma; K. Venkatappa; The Met; Walters; British Library; LACMA; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
