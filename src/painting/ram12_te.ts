// Ramayana Ep 12 (Telugu): "కొండ మీద దూత". Lines: plans/ramayana/ep12_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram12_te.timings.json";
import lines from "../../out/ram12_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 48]), TITLE = new Set([4]), CHAPTER = new Set([5, 13, 17, 22, 31, 36, 42]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("exiles_hermitage_1200")],
  /* 1 */ [S("exiles_hermitage_1200", [0.5, 0.5, 1.1], [0.45, 0.55, 1.3], { grade: "memory" })],
  /* 2 */ [S("rama_meets_jatayu", [0.75, 0.35, 1.5], [0.75, 0.35, 1.7], { grade: "sorrow" })],
  /* 3 */ [S("pampa_1653", [0.35, 0.65, 1.4], [0.45, 0.6, 1.15])],
  /* 4 */ [dim("pampa_1653")],
  /* 5 */ [dim("exiles_hermitage_1200")],
  /* 6 */ [S("bharadvaja_hermitage", [0.5, 0.5, 1.05], [0.5, 0.55, 1.25])],
  /* 7 */ [S("exiles_hermitage_1200", [0.35, 0.4, 1.6], [0.35, 0.4, 1.85], { grade: "memory" })],
  /* 8 */ [S("exiles_hermitage_1200", [0.55, 0.5, 1.3], [0.55, 0.45, 1.5], { grade: "sorrow" })],
  /* 9 */ [S("exiles_hermitage_1200", [0.45, 0.65, 1.5], [0.42, 0.65, 1.75], { grade: "warm" })],
  /* 10 */ [S("exile_meal_pahari", [0.5, 0.7, 1.0], [0.5, 0.65, 1.15], F)],
  /* 11 */ [S("exile_meal_pahari", [0.5, 0.75, 1.1], [0.5, 0.75, 1.25], { ...F, grade: "memory" })],
  /* 12 */ [S("yajna", [0.5, 0.7, 1.3], [0.5, 0.5, 1.1], { grade: "divine", fx: ["embers", "rays"] })],
  /* 13 */ [dim("pampa_1653")],
  /* 14 */ [S("pampa_1653", [0.5, 0.5, 1.05], [0.4, 0.55, 1.25], { fx: ["petals"] })],
  /* 15 */ [S("pampa_1653", [0.3, 0.6, 1.6], [0.3, 0.6, 1.85], { grade: "sorrow" })],
  /* 16 */ [S("pampa_1653", [0.22, 0.6, 1.7], [0.25, 0.6, 1.5])],
  /* 17 */ [dim("pampa_1653", 0.8, 0.3)],
  /* 18 */ [S("pampa_1653", [0.78, 0.25, 1.8], [0.78, 0.25, 2.1])],
  /* 19 */ [S("sugriva_tanjore", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], F)],
  /* 20 */ [S("vali_killed_19c", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "storm" })],
  /* 21 */ [S("allies_profile_1820", [0.5, 0.45, 1.0], [0.5, 0.45, 1.1], F)],
  /* 22 */ [dim("hanuman_shoulders_kalighat")],
  /* 23 */ [S("pampa_1653", [0.45, 0.55, 1.3], [0.4, 0.6, 1.5])],
  /* 24 */ [S("atri_anasuya_1635", [0.6, 0.5, 1.4], [0.6, 0.5, 1.6])],
  /* 25 */ [S("atri_anasuya_1635", [0.75, 0.5, 1.6], [0.75, 0.5, 1.8])],
  /* 26 */ [S("valmiki_recites", [0.47, 0.55, 1.4], [0.47, 0.55, 1.6], { grade: "memory" })],
  /* 27 */ [S("atri_anasuya_1635", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25])],
  /* 28 */ [S("pampa_1653", [0.3, 0.6, 1.5], [0.3, 0.6, 1.7])],
  /* 29 */ [S("hanuman_shoulders_kalighat", [0.5, 0.5, 1.0], [0.5, 0.35, 1.15], { ...F, grade: "divine", fx: ["glow"] })],
  /* 30 */ [S("hanuman_shoulders_kalighat", [0.5, 0.3, 1.1], [0.5, 0.3, 1.25], { ...F, grade: "divine", fx: ["rays"] })],
  /* 31 */ [dim("sugriva_farewell")],
  /* 32 */ [S("yajna", [0.5, 0.7, 1.6], [0.5, 0.7, 1.8], { grade: "fire", fx: ["embers"] })],
  /* 33 */ [S("sugriva_farewell", [0.4, 0.5, 1.2], [0.45, 0.5, 1.4], { fx: ["glow"] })],
  /* 34 */ [S("jatayu_ravivarma_1906", [0.5, 0.5, 1.0], [0.5, 0.45, 1.1], { ...F, grade: "memory" })],
  /* 35 */ [S("sugriva_farewell", [0.65, 0.55, 1.4], [0.65, 0.55, 1.6])],
  /* 36 */ [dim("sugriva_farewell", 0.3, 0.5)],
  /* 37 */ [S("sugriva_farewell", [0.35, 0.55, 1.5], [0.35, 0.55, 1.75])],
  /* 38 */ [S("sugriva_farewell", [0.25, 0.45, 1.8], [0.25, 0.45, 2.0], { grade: "sorrow" })],
  /* 39 */ [S("sugriva_farewell", [0.4, 0.4, 1.6], [0.4, 0.4, 1.8])],
  /* 40 */ [S("panchavati_food", [0.28, 0.65, 1.6], [0.28, 0.7, 1.85], { grade: "memory" })],
  /* 41 */ [S("panchavati_food", [0.5, 0.5, 1.1], [0.5, 0.55, 1.25], { grade: "memory" })],
  /* 42 */ [dim("sugriva_jambavat_met")],
  /* 43 */ [S("sugriva_jambavat_met", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], F)],
  /* 44 */ [S("sugriva_roars", [0.3, 0.5, 1.3], [0.3, 0.5, 1.5], { grade: "storm" })],
  /* 45 */ [S("rama_bow", [0.2, 0.42, 1.0], [0.2, 0.4, 1.12], { ...F, grade: "divine" })],
  /* 46 */ [S("sugriva_tanjore", [0.5, 0.35, 1.1], [0.5, 0.3, 1.25], F)],
  /* 47 */ [S("pampa_1653", [0.5, 0.5, 1.1], [0.5, 0.55, 1.3], { grade: "night" })],
  /* 48 */ [dim("bharadvaja_hermitage", 0.5, 0.3)],
  /* 49 */ [S("bharadvaja_hermitage", [0.5, 0.3, 1.4], [0.5, 0.3, 1.7], { grade: "night", fx: ["shake"] })],
  /* 50 */ [S("vali_killed_19c", [0.5, 0.4, 1.1], [0.5, 0.35, 1.3], { ...F, grade: "storm" })],
  /* 51 */ [S("vali_sugriva_fight", [0.25, 0.5, 1.3], [0.3, 0.5, 1.15], { grade: "storm" })],
];

export const ram12_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [{ line: 26, at: 0.3, kind: "big", text: "3 వేదాలు", sub: "ఒక్క తప్పు మాట కూడా లేదు" }],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Pahari, Mewar, Mughal, Shangri, Kalighat, Tanjore and Javanese works; The Met; Cleveland Museum of Art; LACMA; Walters; British Library; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
