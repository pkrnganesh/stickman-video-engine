// Ramayana Ep 22 (Telugu): "ఔషధ పర్వతం". Lines: plans/ramayana/ep22_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram22_te.timings.json";
import lines from "../../out/ram22_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 43]), TITLE = new Set([4]), CHAPTER = new Set([5, 10, 16, 22, 28, 33, 38]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("hanuman_revives_met", 0.4, 0.6)],
  /* 1 */ [S("hanuman_mountain_met", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "divine" })],
  /* 2 */ [S("kumbhakarna_defeated_1670", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "memory" })],
  /* 3 */ [S("indrajit_hanuman_brahma", [0.5, 0.4, 1.3], [0.5, 0.35, 1.5], { grade: "night", fx: ["rain"] })],
  /* 4 */ [dim("hanuman_himalaya_mewar")],
  /* 5 */ [dim("indrajit_hanuman_brahma", 0.5, 0.4)],
  /* 6 */ [S("indrajit_hanuman_brahma", [0.6, 0.65, 1.5], [0.6, 0.65, 1.7], { grade: "night" })],
  /* 7 */ [S("lakshmana_indrajit_walters", [0.4, 0.6, 1.4], [0.4, 0.6, 1.6], { grade: "night", fx: ["rain"] })],
  /* 8 */ [S("nagapasha_met", [0.75, 0.55, 1.6], [0.75, 0.55, 1.9], { grade: "divine", fx: ["flash"] })],
  /* 9 */ [S("hanuman_revives_met", [0.5, 0.6, 1.1], [0.5, 0.6, 1.3], { grade: "night" })],
  /* 10 */ [dim("hanuman_revives_met", 0.5, 0.6)],
  /* 11 */ [S("hanuman_revives_met", [0.6, 0.55, 1.6], [0.6, 0.55, 1.85], { grade: "night", fx: ["embers"] })],
  /* 12 */ [S("sugriva_jambavat_met", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], { ...F, grade: "night" })],
  /* 13 */ [S("vibhishana_meets_1916", [0.15, 0.66, 1.6], [0.15, 0.66, 1.8], { grade: "night" })],
  /* 14 */ [S("vibhishana_meets_1916", [0.65, 0.3, 1.6], [0.65, 0.3, 1.8], { grade: "night" })],
  /* 15 */ [S("vibhishana_meets_1916", [0.15, 0.66, 1.9], [0.15, 0.66, 2.1], { grade: "warm", fx: ["glow"] })],
  /* 16 */ [dim("hanuman_himalaya_mewar", 0.3, 0.15)],
  /* 17 */ [S("hanuman_shoulders_kalighat", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], { ...F, grade: "warm" })],
  /* 18 */ [S("hanuman_himalaya_mewar", [0.5, 0.5, 1.1], [0.5, 0.5, 1.3])],
  /* 19 */ [S("hanuman_himalaya_mewar", [0.5, 0.55, 1.6], [0.6, 0.55, 1.9], { grade: "divine", fx: ["glow"] })],
  /* 20 */ [S("flying_hanuman_khmer", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "divine", fx: ["rays"] })],
  /* 21 */ [S("hanuman_himalaya_mewar", [0.3, 0.15, 2.0], [0.4, 0.15, 2.3])],
  /* 22 */ [dim("hanuman_himalaya_mewar", 0.6, 0.5)],
  /* 23 */ [S("hanuman_himalaya_mewar", [0.6, 0.45, 1.3], [0.6, 0.45, 1.5], { grade: "divine", fx: ["glow"] })],
  /* 24 */ [S("hanuman_himalaya_mewar", [0.45, 0.5, 1.8], [0.45, 0.5, 2.1], { grade: "night" })],
  /* 25 */ [S("hanuman_shoulders_kalighat", [0.5, 0.3, 1.1], [0.5, 0.3, 1.25], { ...F, grade: "fire" })],
  /* 26 */ [S("hanuman_mountain_met", [0.5, 0.5, 1.0], [0.5, 0.4, 1.15], { ...F, grade: "divine", fx: ["shake"] })],
  /* 27 */ [S("hanuman_mountain_met", [0.4, 0.3, 1.4], [0.4, 0.3, 1.6], { ...F, grade: "divine", fx: ["rays", "glow"] })],
  /* 28 */ [dim("hanuman_revives_met", 0.4, 0.55)],
  /* 29 */ [S("hanuman_mountain_met", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25], { ...F, grade: "warm", fx: ["petals"] })],
  /* 30 */ [S("hanuman_revives_met", [0.4, 0.55, 1.6], [0.4, 0.55, 1.85], { grade: "divine", fx: ["glow"] })],
  /* 31 */ [S("mahendra_leap_1916", [0.4, 0.85, 1.6], [0.4, 0.85, 1.8], { grade: "night" })],
  /* 32 */ [S("hanuman_himalaya_mewar", [0.5, 0.5, 1.05], [0.5, 0.5, 1.2], { grade: "divine" })],
  /* 33 */ [dim("lanka_dahan_ravivarma", 0.5, 0.8)],
  /* 34 */ [S("sugriva_tanjore", [0.5, 0.35, 1.0], [0.5, 0.3, 1.12], { ...F, grade: "fire" })],
  /* 35 */ [S("lanka_dahan_ravivarma", [0.5, 0.85, 1.5], [0.5, 0.85, 1.7], { grade: "fire", fx: ["embers"] })],
  /* 36 */ [S("battle_lanka_mewar", [0.6, 0.5, 1.4], [0.6, 0.5, 1.6], { grade: "fire" })],
  /* 37 */ [S("atikaya_1595", [0.55, 0.45, 1.4], [0.55, 0.45, 1.6], { grade: "storm" })],
  /* 38 */ [dim("lakshmana_indrajit_walters", 0.75, 0.35)],
  /* 39 */ [S("lakshmana_indrajit_walters", [0.8, 0.35, 1.7], [0.8, 0.35, 1.9], { grade: "night" })],
  /* 40 */ [S("sita_captivity_tagore", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "sorrow" })],
  /* 41 */ [S("hanuman_carrying_rama", [0.5, 0.5, 1.3], [0.5, 0.5, 1.5], { grade: "sorrow" })],
  /* 42 */ [S("rama_kills_vali_impey", [0.5, 0.45, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "sorrow" })],
  /* 43 */ [S("vibhishana_meets_1916", [0.65, 0.3, 1.6], [0.65, 0.3, 1.8], { grade: "warm" })],
  /* 44 */ [S("lakshmana_indrajit_walters", [0.12, 0.12, 2.2], [0.12, 0.12, 2.4], { grade: "night", fx: ["embers"] })],
  /* 45 */ [dim("lakshmana_indrajit_walters", 0.5, 0.5)],
];

export const ram22_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [{ line: 9, at: 0.3, kind: "big", text: "67", sub: "కోట్ల వానరులు · కదలకుండా" }],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Mewar, Pahari, Mughal, Kalighat and Javanese works; Raja Ravi Varma; The Met; Walters; British Library; LACMA; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
