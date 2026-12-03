// Ramayana Ep 14 (Telugu): "అన్వేషణ". Lines: plans/ramayana/ep14_script_te.md.
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram14_te.timings.json";
import lines from "../../out/ram14_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 47]), TITLE = new Set([4]), CHAPTER = new Set([5, 10, 18, 23, 28, 34, 39]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 */ [dim("monkeys_crags_shangri")],
  /* 1 */ [S("sampati_meeting", [0.3, 0.65, 1.3], [0.3, 0.65, 1.5], { grade: "night" })],
  /* 2 */ [S("death_of_bali", [0.5, 0.5, 1.1], [0.5, 0.55, 1.25], { grade: "memory" })],
  /* 3 */ [S("pampa_1653", [0.5, 0.3, 1.2], [0.5, 0.35, 1.35], { grade: "storm", fx: ["rain"] })],
  /* 4 */ [dim("monkeys_crags_shangri")],
  /* 5 */ [dim("mewar_1650_master", 0.5, 0.4)],
  /* 6 */ [S("mewar_1650_master", [0.5, 0.45, 1.1], [0.5, 0.5, 1.3], { grade: "storm", fx: ["rain"] })],
  /* 7 */ [S("mewar_1650_master", [0.5, 0.2, 1.5], [0.5, 0.2, 1.7], { grade: "storm", fx: ["rain", "flash"] })],
  /* 8 */ [S("mewar_1650_master", [0.5, 0.45, 1.8], [0.5, 0.45, 2.1], { grade: "night", fx: ["rain"] })],
  /* 9 */ [S("mewar_1650_master", [0.35, 0.75, 1.6], [0.35, 0.75, 1.8], { fx: ["rain"] })],
  /* 10 */ [dim("kishkindha_tara_lacma")],
  /* 11 */ [S("bharadvaja_hermitage", [0.5, 0.5, 1.05], [0.5, 0.45, 1.2], { grade: "warm" })],
  /* 12 */ [S("kishkindha_tara_lacma", [0.3, 0.5, 1.4], [0.3, 0.45, 1.6], { grade: "warm" })],
  /* 13 */ [S("kishkindha_tara_lacma", [0.65, 0.55, 1.4], [0.65, 0.55, 1.6])],
  /* 14 */ [S("rama_bow", [0.2, 0.4, 1.0], [0.2, 0.4, 1.12], { ...F, grade: "storm" })],
  /* 15 */ [S("tara_lakshmana_1820", [0.5, 0.6, 1.3], [0.55, 0.6, 1.5], { fx: ["shake"] })],
  /* 16 */ [S("tara_lakshmana_1820", [0.55, 0.75, 1.7], [0.55, 0.75, 1.95])],
  /* 17 */ [S("kishkindha_tara_lacma", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25])],
  /* 18 */ [dim("hanuman_carrying_rama")],
  /* 19 */ [S("monkeys_crags_shangri", [0.5, 0.5, 1.05], [0.5, 0.5, 1.25])],
  /* 20 */ [S("allies_profile_1820", [0.5, 0.45, 1.0], [0.5, 0.45, 1.12], F)],
  /* 21 */ [S("hanuman_carrying_rama", [0.5, 0.5, 1.05], [0.5, 0.5, 1.2])],
  /* 22 */ [S("sugriva_jambavat_met", [0.5, 0.5, 1.0], [0.5, 0.4, 1.12], F)],
  /* 23 */ [dim("ring_envoy_java")],
  /* 24 */ [S("sampati_meeting", [0.6, 0.55, 1.4], [0.65, 0.55, 1.6])],
  /* 25 */ [S("sugriva_tanjore", [0.5, 0.4, 1.0], [0.5, 0.35, 1.12], F)],
  /* 26 */ [S("ring_envoy_java", [0.5, 0.5, 1.05], [0.45, 0.45, 1.25], { grade: "divine", fx: ["glow"] })],
  /* 27 */ [S("ring_envoy_java", [0.3, 0.45, 1.5], [0.3, 0.45, 1.7], { grade: "divine" })],
  /* 28 */ [dim("rikshabila_cave_shangri")],
  /* 29 */ [S("monkeys_crags_shangri", [0.3, 0.5, 1.4], [0.6, 0.5, 1.4])],
  /* 30 */ [S("rikshabila_cave_shangri", [0.5, 0.5, 1.05], [0.5, 0.55, 1.25])],
  /* 31 */ [S("rikshabila_cave_shangri", [0.45, 0.7, 1.6], [0.45, 0.7, 1.85], { grade: "divine", fx: ["glow"] })],
  /* 32 */ [S("rikshabila_cave_shangri", [0.7, 0.5, 1.5], [0.7, 0.5, 1.7], { grade: "divine", fx: ["rays"] })],
  /* 33 */ [S("cross_ganga_1775", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25], { grade: "memory" })],
  /* 34 */ [dim("cross_ganga_1775")],
  /* 35 */ [S("cross_ganga_1775", [0.6, 0.4, 1.3], [0.6, 0.4, 1.5])],
  /* 36 */ [S("sampati_meeting", [0.75, 0.55, 1.6], [0.75, 0.55, 1.8], { grade: "sorrow" })],
  /* 37 */ [S("jatayu_mughal_1605", [0.5, 0.5, 1.0], [0.5, 0.45, 1.1], { ...F, grade: "memory" })],
  /* 38 */ [S("sampati_meeting", [0.25, 0.6, 1.5], [0.3, 0.6, 1.7], { grade: "night" })],
  /* 39 */ [dim("sampati_meeting")],
  /* 40 */ [S("sampati_meeting", [0.35, 0.65, 1.6], [0.4, 0.65, 1.8])],
  /* 41 */ [S("sampati_meeting", [0.45, 0.55, 1.4], [0.45, 0.55, 1.6])],
  /* 42 */ [S("sampati_meeting", [0.6, 0.5, 1.3], [0.6, 0.5, 1.45], { grade: "sorrow" })],
  /* 43 */ [S("jatayu_attack_18c", [0.75, 0.35, 1.8], [0.75, 0.35, 2.0], { grade: "fire", fx: ["rays", "embers"] })],
  /* 44 */ [S("sampati_meeting", [0.38, 0.55, 1.8], [0.38, 0.55, 2.0])],
  /* 45 */ [S("sita_ashoka_1916", [0.5, 0.6, 1.0], [0.5, 0.65, 1.15], { ...F, grade: "night" })],
  /* 46 */ [S("sampati_meeting", [0.4, 0.5, 1.2], [0.4, 0.4, 1.4], { grade: "divine", fx: ["glow", "rays"] })],
  /* 47 */ [dim("cross_ganga_1775")],
  /* 48 */ [S("monkeys_crags_shangri", [0.5, 0.5, 1.2], [0.5, 0.5, 1.4])],
  /* 49 */ [S("sampati_meeting", [0.6, 0.55, 1.7], [0.6, 0.55, 1.95], { grade: "memory" })],
  /* 50 */ [S("hanuman_shoulders_kalighat", [0.5, 0.4, 1.0], [0.5, 0.3, 1.15], { ...F, grade: "divine" })],
  /* 51 */ [S("hanuman_shoulders_kalighat", [0.5, 0.5, 1.25], [0.5, 0.5, 0.95], { ...F, grade: "divine", fx: ["rays", "glow"] })],
  /* 52 */ [S("cross_ganga_1775", [0.5, 0.5, 1.0], [0.5, 0.5, 1.2], { grade: "divine" })],
];

export const ram14_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [{ line: 45, at: 0.25, kind: "big", text: "100", sub: "యోజనాలు · సముద్రం దాటి లంక" }],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Pahari, Mewar, Mughal, Shangri, Kalighat, Tanjore and Javanese works; The Met; Cleveland Museum of Art; LACMA; Walters; British Library; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
