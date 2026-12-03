// Ramayana Ep 13 (Telugu): "ఇద్దరు అన్నదమ్ములు, ఒక్క బాణం". Lines: plans/ramayana/ep13_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram13_te.timings.json";
import lines from "../../out/ram13_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 53]), TITLE = new Set([4]), CHAPTER = new Set([5, 15, 21, 29, 35, 40, 46]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("rama_kills_vali_impey")],
  /* 1 */ [S("rama_kills_vali_impey", [0.5, 0.5, 1.0], [0.5, 0.45, 1.1], F)],
  /* 2 */ [S("hanuman_shoulders_kalighat", [0.5, 0.4, 1.0], [0.5, 0.4, 1.1], { ...F, grade: "memory" })],
  /* 3 */ [S("sugriva_farewell", [0.5, 0.5, 1.1], [0.45, 0.5, 1.25])],
  /* 4 */ [dim("vali_sugriva_fight")],
  /* 5 */ [dim("sugriva_challenge_nurpur", 0.75, 0.5)],
  /* 6 */ [S("vali_sugriva_fight", [0.25, 0.5, 1.4], [0.25, 0.5, 1.6], { grade: "memory" })],
  /* 7 */ [S("sugriva_roars", [0.3, 0.5, 1.2], [0.3, 0.5, 1.4], { grade: "night" })],
  /* 8 */ [S("sugriva_challenge_nurpur", [0.75, 0.5, 1.4], [0.75, 0.55, 1.65], { grade: "night" })],
  /* 9 */ [S("sugriva_challenge_nurpur", [0.62, 0.45, 1.5], [0.62, 0.45, 1.75], { grade: "night" })],
  /* 10 */ [S("sugriva_challenge_nurpur", [0.8, 0.6, 1.8], [0.8, 0.6, 2.1], { grade: "fire" })],
  /* 11 */ [S("sugriva_tanjore", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], { ...F, grade: "sorrow" })],
  /* 12 */ [S("vali_killed_19c", [0.5, 0.45, 1.0], [0.5, 0.35, 1.15], { ...F, grade: "storm", fx: ["shake"] })],
  /* 13 */ [S("sugriva_roars", [0.55, 0.5, 1.2], [0.55, 0.5, 1.35], { grade: "storm" })],
  /* 14 */ [S("pampa_1653", [0.78, 0.25, 1.7], [0.78, 0.25, 1.9])],
  /* 15 */ [dim("rama_bow")],
  /* 16 */ [S("bharadvaja_hermitage", [0.5, 0.35, 1.3], [0.5, 0.3, 1.1], { fx: ["shake"] })],
  /* 17 */ [S("sugriva_farewell", [0.55, 0.5, 1.5], [0.55, 0.5, 1.7])],
  /* 18 */ [S("death_of_bali", [0.35, 0.3, 1.4], [0.35, 0.3, 1.6])],
  /* 19 */ [S("rama_bow", [0.22, 0.35, 1.1], [0.22, 0.35, 1.3], { ...F, grade: "divine", fx: ["flash", "rays"] })],
  /* 20 */ [S("sugriva_farewell", [0.35, 0.5, 1.4], [0.35, 0.5, 1.6], { grade: "divine" })],
  /* 21 */ [dim("sugriva_challenge_nurpur")],
  /* 22 */ [S("sugriva_challenge_nurpur", [0.5, 0.5, 1.05], [0.6, 0.5, 1.25])],
  /* 23 */ [S("vali_sugriva_fight", [0.25, 0.5, 1.5], [0.25, 0.5, 1.75], { fx: ["shake"] })],
  /* 24 */ [S("vali_sugriva_fight", [0.2, 0.45, 1.9], [0.3, 0.45, 1.9])],
  /* 25 */ [S("sugriva_challenge_nurpur", [0.15, 0.55, 1.6], [0.15, 0.55, 1.85])],
  /* 26 */ [S("sugriva_roars", [0.85, 0.6, 1.5], [0.85, 0.6, 1.7])],
  /* 27 */ [S("vali_sugriva_fight", [0.8, 0.55, 1.6], [0.8, 0.55, 1.8])],
  /* 28 */ [S("vali_sugriva_fight", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25], { fx: ["petals"] })],
  /* 29 */ [dim("kishkindha_tara_lacma")],
  /* 30 */ [S("kishkindha_tara_lacma", [0.35, 0.5, 1.3], [0.35, 0.5, 1.5])],
  /* 31 */ [S("kishkindha_tara_lacma", [0.25, 0.5, 1.6], [0.25, 0.5, 1.85])],
  /* 32 */ [S("kishkindha_tara_lacma", [0.6, 0.5, 1.2], [0.6, 0.5, 1.4])],
  /* 33 */ [S("vali_killed_19c", [0.5, 0.4, 1.05], [0.5, 0.35, 1.2], F)],
  /* 34 */ [S("kishkindha_tara_lacma", [0.3, 0.5, 1.5], [0.3, 0.5, 1.7], { grade: "sorrow" })],
  /* 35 */ [dim("vali_sugriva_fight")],
  /* 36 */ [S("vali_sugriva_fight", [0.3, 0.5, 1.4], [0.3, 0.5, 1.6], { fx: ["shake"] })],
  /* 37 */ [S("sugriva_challenge_nurpur", [0.12, 0.5, 1.8], [0.12, 0.5, 2.05], { grade: "night" })],
  /* 38 */ [S("rama_kills_vali_impey", [0.5, 0.55, 1.1], [0.5, 0.55, 1.3], { ...F, grade: "storm", fx: ["flash"] })],
  /* 39 */ [S("death_of_bali", [0.55, 0.55, 1.3], [0.55, 0.55, 1.5], { grade: "divine", fx: ["glow"] })],
  /* 40 */ [dim("death_of_bali")],
  /* 41 */ [S("death_of_bali", [0.5, 0.5, 1.05], [0.5, 0.55, 1.25])],
  /* 42 */ [S("vali_killed_19c", [0.5, 0.4, 1.15], [0.5, 0.3, 1.35], { ...F, grade: "sorrow" })],
  /* 43 */ [S("death_of_bali", [0.4, 0.45, 1.5], [0.4, 0.45, 1.75], { grade: "sorrow" })],
  /* 44 */ [S("battle_lanka_mewar", [0.5, 0.5, 1.1], [0.5, 0.5, 1.3], { grade: "memory" })],
  /* 45 */ [S("valmiki_recites", [0.47, 0.55, 1.3], [0.47, 0.55, 1.5])],
  /* 46 */ [dim("rama_bow")],
  /* 47 */ [S("padukas_return", [0.5, 0.45, 1.2], [0.5, 0.45, 1.35], { grade: "memory" })],
  /* 48 */ [S("kishkindha_tara_lacma", [0.4, 0.5, 1.4], [0.4, 0.5, 1.6], { grade: "sorrow" })],
  /* 49 */ [S("rama_bow", [0.2, 0.4, 1.0], [0.2, 0.4, 1.12], F)],
  /* 50 */ [S("death_of_bali", [0.45, 0.55, 1.6], [0.45, 0.55, 1.85], { grade: "sorrow" })],
  /* 51 */ [S("vali_dying", [0.82, 0.6, 1.7], [0.82, 0.6, 1.9], { grade: "sorrow" })],
  /* 52 */ [S("valmiki_narada", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25], { grade: "memory" })],
  /* 53 */ [dim("kishkindha_tara_lacma")],
  /* 54 */ [S("pampa_1653", [0.5, 0.3, 1.3], [0.5, 0.35, 1.15], { grade: "storm", fx: ["rain"] })],
  /* 55 */ [S("kishkindha_tara_lacma", [0.35, 0.5, 1.2], [0.35, 0.5, 1.4], { grade: "night" })],
];

export const ram13_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [{ line: 19, at: 0.3, kind: "big", text: "7", sub: "సాల వృక్షాలు · ఒక్క బాణం" }],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Pahari, Mewar, Mughal, Shangri, Kalighat, Tanjore and Javanese works; The Met; Cleveland Museum of Art; LACMA; Walters; British Library; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
