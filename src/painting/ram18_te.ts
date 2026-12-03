// Ramayana Ep 18 (Telugu): "శరణు కోరిన సోదరుడు". Lines: plans/ramayana/ep18_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram18_te.timings.json";
import lines from "../../out/ram18_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 44]), TITLE = new Set([4]), CHAPTER = new Set([5, 10, 15, 21, 27, 34, 38]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("vibhishana_bows_1790", 0.3, 0.6)],
  /* 1 */ [S("vibhishana_bows_1790", [0.3, 0.6, 1.6], [0.3, 0.6, 1.85], { grade: "divine", fx: ["glow"] })],
  /* 2 */ [S("lanka_burning_1914", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], { ...F, grade: "memory" })],
  /* 3 */ [S("hanuman_shoulders_kalighat", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], { ...F, grade: "warm" })],
  /* 4 */ [dim("vibhishana_meets_1916", 0.5, 0.4)],
  /* 5 */ [dim("spies_caught_1725", 0.6, 0.4)],
  /* 6 */ [S("spies_caught_1725", [0.6, 0.35, 1.2], [0.6, 0.4, 1.4], { grade: "warm" })],
  /* 7 */ [S("hanuman_carrying_rama", [0.5, 0.5, 1.1], [0.5, 0.5, 1.3])],
  /* 8 */ [S("monkeys_crags_shangri", [0.5, 0.5, 1.1], [0.5, 0.5, 1.3])],
  /* 9 */ [S("mahendra_leap_1916", [0.4, 0.8, 1.5], [0.5, 0.8, 1.8], { grade: "storm" })],
  /* 10 */ [dim("hanuman_before_ravana_mewar", 0.35, 0.5)],
  /* 11 */ [S("hanuman_before_ravana_mewar", [0.35, 0.5, 1.5], [0.35, 0.45, 1.8], { grade: "warm" })],
  /* 12 */ [S("ravana_ministers_asoka", [0.25, 0.5, 1.6], [0.25, 0.5, 1.9])],
  /* 13 */ [S("anoman_rawana_java", [0.3, 0.45, 1.3], [0.3, 0.45, 1.5])],
  /* 14 */ [S("kumbhakarna_19c", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], { ...F, grade: "night" })],
  /* 15 */ [dim("ravana_1916", 0.5, 0.4)],
  /* 16 */ [S("hanuman_before_ravana_mewar", [0.2, 0.55, 1.8], [0.2, 0.55, 2.1])],
  /* 17 */ [S("lanka_dahan_ravivarma", [0.5, 0.85, 1.5], [0.5, 0.85, 1.7], { grade: "storm" })],
  /* 18 */ [S("indrajit_hanuman_brahma", [0.55, 0.65, 1.7], [0.55, 0.65, 1.9])],
  /* 19 */ [S("ravana_1916", [0.65, 0.35, 1.7], [0.65, 0.3, 1.95], { grade: "fire", fx: ["shake"] })],
  /* 20 */ [S("ravana_ministers_asoka", [0.35, 0.3, 1.3], [0.35, 0.2, 1.5], { grade: "night" })],
  /* 21 */ [dim("vibhishana_bows_1790", 0.8, 0.15)],
  /* 22 */ [S("vibhishana_bows_1790", [0.75, 0.2, 2.0], [0.7, 0.25, 2.3], { grade: "warm", fx: ["glow"] })],
  /* 23 */ [S("vibhishana_meets_1916", [0.55, 0.35, 1.5], [0.55, 0.3, 1.7])],
  /* 24 */ [S("sugriva_tanjore", [0.5, 0.35, 1.0], [0.5, 0.3, 1.12], { ...F, grade: "storm" })],
  /* 25 */ [S("allies_profile_1820", [0.5, 0.45, 1.0], [0.5, 0.45, 1.1], F)],
  /* 26 */ [S("hanuman_shoulders_kalighat", [0.5, 0.3, 1.1], [0.5, 0.3, 1.25], { ...F, grade: "warm" })],
  /* 27 */ [dim("vibhishana_bows_1790", 0.3, 0.6)],
  /* 28 */ [S("vibhishana_bows_1790", [0.35, 0.6, 1.4], [0.3, 0.6, 1.7], { grade: "divine" })],
  /* 29 */ [S("rama_kills_vali_impey", [0.5, 0.42, 1.0], [0.5, 0.38, 1.15], { ...F, grade: "divine", fx: ["rays"] })],
  /* 30 */ [S("vibhishana_bows_1790", [0.4, 0.6, 1.8], [0.4, 0.6, 2.0])],
  /* 31 */ [S("vibhishana_meets_1916", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], F)],
  /* 32 */ [S("vibhishana_meets_1916", [0.65, 0.3, 1.6], [0.65, 0.3, 1.8], { grade: "divine", fx: ["glow"] })],
  /* 33 */ [S("vibhishana_bows_1790", [0.5, 0.5, 1.05], [0.5, 0.5, 1.2], { grade: "warm" })],
  /* 34 */ [dim("mahendra_leap_1916", 0.4, 0.8)],
  /* 35 */ [S("cross_ganga_1775", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25])],
  /* 36 */ [S("rama_kills_vali_impey", [0.5, 0.45, 1.1], [0.5, 0.45, 1.25], { ...F, grade: "night" })],
  /* 37 */ [S("mahendra_leap_1916", [0.45, 0.85, 1.6], [0.45, 0.85, 1.8], { grade: "night" })],
  /* 38 */ [dim("rama_kills_vali_impey", 0.5, 0.4)],
  /* 39 */ [S("rama_kills_vali_impey", [0.5, 0.3, 1.3], [0.5, 0.25, 1.5], { ...F, grade: "fire" })],
  /* 40 */ [S("rama_kills_vali_impey", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "fire", fx: ["embers"] })],
  /* 41 */ [S("mahendra_leap_1916", [0.4, 0.75, 1.4], [0.4, 0.7, 1.7], { grade: "storm", fx: ["shake", "flash"] })],
  /* 42 */ [S("hanuman_carrying_rama", [0.5, 0.5, 1.3], [0.5, 0.5, 1.5], { grade: "sorrow" })],
  /* 43 */ [S("rama_kills_vali_impey", [0.5, 0.4, 1.2], [0.5, 0.35, 1.4], { ...F, grade: "storm", fx: ["rays", "shake"] })],
  /* 44 */ [S("mahendra_leap_1916", [0.4, 0.85, 1.3], [0.4, 0.8, 1.5], { grade: "divine", fx: ["glow"] })],
  /* 45 */ [S("mahendra_leap_1916", [0.5, 0.7, 1.1], [0.5, 0.7, 1.25], { grade: "divine" })],
  /* 46 */ [S("vanara_bridge_1916", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "warm" })],
  /* 47 */ [S("pampa_1653", [0.5, 0.5, 1.1], [0.5, 0.55, 1.3], { grade: "divine", fx: ["glow"] })],
  /* 48 */ [dim("vanara_bridge_1916", 0.5, 0.5)],
];

export const ram18_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [{ line: 37, at: 0.3, kind: "big", text: "3", sub: "రాత్రులు · సముద్ర తీరంలో" }],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Mewar, Pahari, Mughal, Kalighat and Javanese works; Raja Ravi Varma; K. Venkatappa; The Met; Walters; British Library; LACMA; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
