// Ramayana Ep 20 (Telugu): "నాగాస్త్రాలు". Lines: plans/ramayana/ep20_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram20_te.timings.json";
import lines from "../../out/ram20_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 45]), TITLE = new Set([4]), CHAPTER = new Set([5, 9, 14, 20, 25, 30, 39]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("pushpaka_chariot", 0.5, 0.3)],
  /* 1 */ [S("nagapasha_met", [0.75, 0.55, 1.6], [0.75, 0.55, 1.85], { grade: "sorrow" })],
  /* 2 */ [S("vanara_bridge_1916", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "memory" })],
  /* 3 */ [S("ravana_ministers_asoka", [0.3, 0.4, 1.4], [0.3, 0.4, 1.6], { grade: "fire" })],
  /* 4 */ [dim("nagapasha_met", 0.6, 0.5)],
  /* 5 */ [dim("nagapasha_met", 0.75, 0.55)],
  /* 6 */ [S("nagapasha_met", [0.35, 0.45, 1.4], [0.35, 0.45, 1.6], { grade: "sorrow" })],
  /* 7 */ [S("vibhishana_meets_1916", [0.6, 0.35, 1.5], [0.6, 0.3, 1.7], { grade: "sorrow" })],
  /* 8 */ [S("nagapasha_met", [0.75, 0.55, 2.0], [0.75, 0.55, 2.3], { grade: "night" })],
  /* 9 */ [dim("pushpaka_chariot", 0.5, 0.25)],
  /* 10 */ [S("ravana_1916", [0.65, 0.35, 1.6], [0.65, 0.3, 1.85], { grade: "fire" })],
  /* 11 */ [S("pushpaka_chariot", [0.5, 0.3, 1.0], [0.5, 0.25, 1.12], { ...F, grade: "warm", fx: ["glow"] })],
  /* 12 */ [S("sita_captivity_tagore", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "sorrow" })],
  /* 13 */ [S("hanuman_sita_ashoka_1916", [0.75, 0.5, 1.8], [0.75, 0.45, 2.1], { grade: "warm" })],
  /* 14 */ [dim("gods_brahma_mughal", 0.5, 0.4)],
  /* 15 */ [S("nagapasha_met", [0.78, 0.55, 2.2], [0.78, 0.55, 2.5], { grade: "sorrow" })],
  /* 16 */ [S("mahendra_leap_1916", [0.4, 0.8, 1.4], [0.4, 0.75, 1.7], { grade: "storm", fx: ["shake"] })],
  /* 17 */ [S("jatayu_mughal_1605", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], { ...F, grade: "divine", fx: ["rays", "glow"] })],
  /* 18 */ [S("hanuman_revives_met", [0.4, 0.55, 1.6], [0.4, 0.55, 1.85], { grade: "divine", fx: ["glow"] })],
  /* 19 */ [S("jatayu_mughal_1605", [0.5, 0.3, 1.1], [0.5, 0.25, 1.25], { ...F, grade: "divine", fx: ["rays"] })],
  /* 20 */ [dim("battle_lanka_mewar")],
  /* 21 */ [S("battle_lanka_mewar", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25], { grade: "storm" })],
  /* 22 */ [S("lakshmana_indrajit_walters", [0.3, 0.6, 1.5], [0.3, 0.6, 1.7])],
  /* 23 */ [S("battle_lanka_mewar", [0.7, 0.6, 1.6], [0.7, 0.6, 1.8])],
  /* 24 */ [S("atikaya_1595", [0.5, 0.6, 1.3], [0.5, 0.6, 1.5])],
  /* 25 */ [dim("lakshmana_indrajit_walters", 0.5, 0.5)],
  /* 26 */ [S("lakshmana_indrajit_walters", [0.75, 0.4, 1.5], [0.75, 0.4, 1.7], { grade: "storm" })],
  /* 27 */ [S("battle_lanka_mewar", [0.5, 0.5, 1.4], [0.45, 0.5, 1.6], { grade: "sorrow" })],
  /* 28 */ [S("lakshmana_indrajit_walters", [0.4, 0.65, 1.7], [0.4, 0.65, 1.9], { grade: "storm", fx: ["rain"] })],
  /* 29 */ [S("monkeys_crags_shangri", [0.5, 0.5, 1.2], [0.5, 0.5, 1.4], { fx: ["shake"] })],
  /* 30 */ [dim("ravana_killing_1916", 0.5, 0.4)],
  /* 31 */ [S("ravana_killing_1916", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "fire" })],
  /* 32 */ [S("battle_lanka_mewar", [0.3, 0.4, 1.6], [0.3, 0.4, 1.8], { grade: "fire" })],
  /* 33 */ [S("hanuman_shoulders_kalighat", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], { ...F, grade: "fire", fx: ["shake"] })],
  /* 34 */ [S("ravana_killing_1916", [0.5, 0.4, 1.3], [0.5, 0.35, 1.5], { ...F, grade: "storm", fx: ["flash"] })],
  /* 35 */ [S("atikaya_1595", [0.55, 0.45, 1.5], [0.55, 0.45, 1.7], { grade: "sorrow" })],
  /* 36 */ [S("hanuman_carrying_rama", [0.5, 0.5, 1.2], [0.5, 0.5, 1.4], { grade: "warm" })],
  /* 37 */ [S("vibhishana_bows_1790", [0.3, 0.6, 1.6], [0.3, 0.6, 1.8])],
  /* 38 */ [S("hanuman_carrying_rama", [0.5, 0.5, 1.0], [0.5, 0.5, 1.15], { grade: "divine", fx: ["glow"] })],
  /* 39 */ [dim("ravana_killing_1916", 0.5, 0.5)],
  /* 40 */ [S("rama_kills_vali_impey", [0.5, 0.4, 1.0], [0.5, 0.35, 1.15], { ...F, grade: "divine", fx: ["rays"] })],
  /* 41 */ [S("ravana_killing_1916", [0.5, 0.3, 1.4], [0.5, 0.25, 1.6], { ...F, grade: "storm", fx: ["shake"] })],
  /* 42 */ [S("rama_kills_vali_impey", [0.5, 0.3, 1.3], [0.5, 0.3, 1.45], { ...F, grade: "warm" })],
  /* 43 */ [S("vibhishana_meets_1916", [0.65, 0.3, 1.6], [0.65, 0.3, 1.8])],
  /* 44 */ [S("ravana_1916", [0.65, 0.35, 1.6], [0.65, 0.35, 1.8], { grade: "sorrow" })],
  /* 45 */ [S("ravana_ministers_asoka", [0.3, 0.45, 1.4], [0.3, 0.45, 1.6], { grade: "night" })],
  /* 46 */ [S("kumbhakarna_19c", [0.5, 0.25, 1.4], [0.5, 0.2, 1.6], { ...F, grade: "night" })],
  /* 47 */ [dim("kumbhakarna_19c", 0.5, 0.3)],
];

export const ram20_te: EpisodeDef = {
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
  credits: "Paintings: public domain / CC0 (Mewar, Pahari, Mughal, Kalighat and Javanese works; Raja Ravi Varma; K. Venkatappa; The Met; Walters; British Library; LACMA; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
