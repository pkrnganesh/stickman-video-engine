// Ramayana Ep 25 (Telugu): "అగ్నిపరీక్ష, పట్టాభిషేకం". Lines: plans/ramayana/ep25_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram25_te.timings.json";
import lines from "../../out/ram25_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 46]), TITLE = new Set([4]), CHAPTER = new Set([5, 11, 18, 24, 30, 35, 40]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("yajna", 0.5, 0.6)],
  /* 1 */ [S("yajna", [0.5, 0.6, 1.3], [0.5, 0.5, 1.1], { grade: "divine", fx: ["embers", "glow"] })],
  /* 2 */ [S("ravana_killing_1916", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "memory" })],
  /* 3 */ [S("vibhishana_bows_1790", [0.5, 0.6, 1.2], [0.5, 0.6, 1.4], { grade: "warm" })],
  /* 4 */ [dim("yajna")],
  /* 5 */ [dim("vibhishana_bows_1790", 0.3, 0.6)],
  /* 6 */ [S("vibhishana_bows_1790", [0.3, 0.6, 1.8], [0.3, 0.6, 2.0], { grade: "sorrow" })],
  /* 7 */ [S("rama_kills_vali_impey", [0.5, 0.45, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "sorrow" })],
  /* 8 */ [S("vibhishana_bows_1790", [0.25, 0.65, 2.2], [0.25, 0.65, 2.5], { grade: "sorrow" })],
  /* 9 */ [S("sita_captivity_tagore", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "sorrow" })],
  /* 10 */ [S("valmiki_recites", [0.47, 0.55, 1.3], [0.47, 0.55, 1.5], { grade: "memory" })],
  /* 11 */ [dim("sita_captivity_tagore", 0.5, 0.4)],
  /* 12 */ [S("sita_captivity_tagore", [0.5, 0.4, 1.2], [0.5, 0.35, 1.35], { ...F, grade: "sorrow" })],
  /* 13 */ [S("hanuman_sita_ashoka_1916", [0.75, 0.45, 1.8], [0.75, 0.45, 2.0], { grade: "warm" })],
  /* 14 */ [S("sita_captivity_tagore", [0.5, 0.45, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "memory" })],
  /* 15 */ [S("ring_envoy_java", [0.3, 0.5, 1.4], [0.3, 0.5, 1.6], { grade: "memory" })],
  /* 16 */ [S("yajna", [0.5, 0.7, 1.3], [0.5, 0.7, 1.5], { grade: "fire", fx: ["embers"] })],
  /* 17 */ [S("allies_profile_1820", [0.5, 0.45, 1.0], [0.5, 0.45, 1.1], { ...F, grade: "sorrow" })],
  /* 18 */ [dim("yajna", 0.5, 0.6)],
  /* 19 */ [S("hanuman_sita_ashoka_1916", [0.75, 0.4, 1.6], [0.75, 0.35, 1.8], { grade: "divine" })],
  /* 20 */ [S("yajna", [0.5, 0.6, 1.1], [0.5, 0.6, 1.3], { grade: "fire", fx: ["embers"] })],
  /* 21 */ [S("yajna", [0.5, 0.65, 1.5], [0.5, 0.65, 1.8], { grade: "fire", fx: ["embers", "shake"] })],
  /* 22 */ [S("yajna", [0.5, 0.5, 1.2], [0.5, 0.4, 1.4], { grade: "divine", fx: ["rays", "glow"] })],
  /* 23 */ [S("gods_brahma_mughal", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], { ...F, grade: "divine", fx: ["glow"] })],
  /* 24 */ [dim("rama_kills_vali_impey", 0.5, 0.4)],
  /* 25 */ [S("rama_kills_vali_impey", [0.5, 0.3, 1.3], [0.5, 0.3, 1.45], { ...F, grade: "sorrow" })],
  /* 26 */ [S("rama_sita_enthroned", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25], { grade: "divine", fx: ["glow"] })],
  /* 27 */ [S("gods_brahma_mughal", [0.5, 0.3, 1.3], [0.5, 0.25, 1.45], { ...F, grade: "divine", fx: ["rays"] })],
  /* 28 */ [S("dasaratha_court", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25], { grade: "divine", fx: ["glow"] })],
  /* 29 */ [S("hanuman_revives_met", [0.5, 0.6, 1.1], [0.5, 0.6, 1.3], { grade: "divine", fx: ["glow"] })],
  /* 30 */ [dim("pushpaka_chariot", 0.5, 0.25)],
  /* 31 */ [S("pushpaka_chariot", [0.5, 0.3, 1.0], [0.5, 0.25, 1.12], { ...F, grade: "warm", fx: ["glow"] })],
  /* 32 */ [S("battle_lanka_mewar", [0.5, 0.5, 1.05], [0.5, 0.5, 1.2], { grade: "memory" })],
  /* 33 */ [S("vanara_bridge_1916", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "memory" })],
  /* 34 */ [S("panchavati_lacma", [0.5, 0.5, 1.05], [0.5, 0.5, 1.2], { grade: "memory" })],
  /* 35 */ [dim("padukas_return", 0.5, 0.5)],
  /* 36 */ [S("padukas_return", [0.5, 0.5, 1.1], [0.5, 0.5, 1.3], { grade: "sorrow" })],
  /* 37 */ [S("flying_hanuman_khmer", [0.5, 0.45, 1.0], [0.5, 0.4, 1.12], { ...F, grade: "divine", fx: ["rays"] })],
  /* 38 */ [S("padukas_return", [0.4, 0.5, 1.5], [0.4, 0.5, 1.7], { grade: "warm" })],
  /* 39 */ [S("padukas_return", [0.6, 0.5, 1.5], [0.6, 0.5, 1.7], { grade: "divine", fx: ["glow"] })],
  /* 40 */ [dim("ayodhya", 0.5, 0.5)],
  /* 41 */ [S("ayodhya", [0.5, 0.5, 1.05], [0.5, 0.5, 1.2], { grade: "warm" })],
  /* 42 */ [S("padukas_return", [0.5, 0.5, 1.6], [0.5, 0.55, 1.9], { grade: "divine" })],
  /* 43 */ [S("rama_king_1916", [0.5, 0.5, 1.0], [0.5, 0.45, 1.12], { ...F, grade: "divine", fx: ["rays", "glow"] })],
  /* 44 */ [S("rama_sita_enthroned", [0.5, 0.5, 1.2], [0.5, 0.5, 1.4], { grade: "warm", fx: ["petals"] })],
  /* 45 */ [S("ayodhya", [0.5, 0.5, 1.3], [0.5, 0.5, 1.5], { grade: "night", fx: ["embers", "glow"] })],
  /* 46 */ [S("valmiki_recites", [0.47, 0.55, 1.2], [0.47, 0.55, 1.4], { grade: "memory" })],
  /* 47 */ [S("valmiki_narada", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25], { grade: "memory" })],
  /* 48 */ [dim("ravana_1916", 0.5, 0.35)],
];

export const ram25_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [{ line: 36, at: 0.3, kind: "big", text: "14", sub: "సంవత్సరాలు · చివరి రోజు" }],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Mewar, Pahari, Mughal, Kalighat and Javanese works; Raja Ravi Varma; The Met; Walters; British Library; LACMA; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
