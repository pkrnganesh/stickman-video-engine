// Ramayana Ep 7 (Telugu): "సింహాసనం మీద పాదుకలు". Lines: plans/ramayana/ep07_script_te.md (57 lines).
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram07_te.timings.json";
import lines from "../../out/ram07_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 54]), TITLE = new Set([4]), CHAPTER = new Set([5, 12, 18, 26, 34, 41, 47]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 CARD */ [dim("padukas_return", 0.5, 0.45)],
  /* 1 a brother who refused */ [S("padukas_return", [0.5, 0.45, 1.5], [0.48, 0.45, 1.25])],
  /* 2 recap */ [S("dasaratha_death_met", [0.5, 0.6, 1.2], [0.5, 0.6, 1.35], { grade: "sorrow" })],
  /* 3 to the forest */ [S("bharata_sets_out_kangra", [0.6, 0.55, 1.3], [0.4, 0.55, 1.3])],
  /* 4 TITLE */ [dim("padukas_return", 0.5, 0.45)],
  /* 5 CH1 */ [dim("crossing_ganges_1712")],
  /* 6 Guha's suspicion */ [S("bharata_sets_out_kangra", [0.45, 0.55, 1.1], [0.55, 0.55, 1.3])],
  /* 7 boats and warriors */ [S("crossing_ganges_1712", [0.15, 0.45, 1.5], [0.2, 0.45, 1.7], { grade: "storm" })],
  /* 8 Bharata in bark */ [S("crossing_ganges_1712", [0.5, 0.55, 1.6], [0.48, 0.55, 1.85])],
  /* 9 where did he sleep */ [S("exile_meal_pahari", [0.5, 0.3, 1.2], [0.5, 0.35, 1.4], { grade: "night" })],
  /* 10 the grass bed */ [S("exile_meal_pahari", [0.5, 0.75, 1.5], [0.5, 0.75, 1.7], { grade: "sorrow" })],
  /* 11 Bharata's vow */ [S("exile_meal_pahari", [0.5, 0.5, 1.1], [0.5, 0.5, 1.25], { grade: "sorrow" })],
  /* 12 CH2 */ [dim("mewar_1650_master")],
  /* 13 Chitrakuta's beauty */ [S("mewar_1650_master", [0.5, 0.3, 1.1], [0.6, 0.3, 1.3])],
  /* 14 the Kovidara banner */ [S("bharata_sets_out_kangra", [0.8, 0.3, 1.6], [0.6, 0.55, 1.5])],
  /* 15 take up the bow */ [S("mewar_1650_master", [0.5, 0.6, 1.5], [0.5, 0.6, 1.75], { grade: "storm" })],
  /* 16 Bharata is not like that */ [S("mewar_1650_master", [0.4, 0.6, 1.6], [0.4, 0.6, 1.8])],
  /* 17 Lakshmana ashamed */ [S("mewar_1650_master", [0.6, 0.55, 1.6], [0.6, 0.55, 1.8], { grade: "sorrow" })],
  /* 18 CH3 */ [dim("mewar_1650_master", 0.5, 0.5)],
  /* 19 on foot */ [S("bharata_sets_out_kangra", [0.5, 0.55, 1.5], [0.4, 0.55, 1.6])],
  /* 20 Rama in bark */ [S("mewar_1650_master", [0.45, 0.35, 1.5], [0.45, 0.4, 1.8])],
  /* 21 at his feet */ [S("mewar_1650_master", [0.4, 0.62, 1.8], [0.4, 0.62, 2.0], { grade: "sorrow" })],
  /* 22 the embrace */ [S("mewar_1650_master", [0.45, 0.6, 1.5], [0.45, 0.6, 1.3], { grade: "divine" })],
  /* 23 the news */ [S("dasaratha_death_met", [0.45, 0.6, 1.5], [0.45, 0.6, 1.7], { grade: "night" })],
  /* 24 Rama falls */ [S("mewar_1650_master", [0.5, 0.55, 1.3], [0.5, 0.55, 1.5], { grade: "sorrow", fx: ["shake"] })],
  /* 25 the water offering */ [S("cross_ganga_1775", [0.5, 0.6, 1.2], [0.5, 0.6, 1.4], { grade: "sorrow" })],
  /* 26 CH4 */ [dim("mewar_1650_master")],
  /* 27 come home */ [S("mewar_1650_master", [0.35, 0.6, 1.4], [0.4, 0.6, 1.6])],
  /* 28 everyone pleads */ [S("bharata_sets_out_kangra", [0.5, 0.55, 1.1], [0.5, 0.55, 1.25])],
  /* 29 Jabali */ [S("valmiki_recites", [0.47, 0.55, 1.5], [0.47, 0.55, 1.75], { grade: "memory" })],
  /* 30 truth is the root */ [S("rama_bow", [0.2, 0.42, 1.5], [0.2, 0.42, 1.75], { grade: "divine" })],
  /* 31 fourteen years */ [S("mewar_1650_master", [0.45, 0.35, 1.2], [0.45, 0.35, 1.05])],
  /* 32 Bharata lies down */ [S("mewar_1650_master", [0.3, 0.65, 1.8], [0.3, 0.65, 2.0], { grade: "night" })],
  /* 33 rise, Bharata */ [S("mewar_1650_master", [0.45, 0.6, 1.6], [0.45, 0.55, 1.4])],
  /* 34 CH5 */ [dim("padukas_return", 0.5, 0.45)],
  /* 35 give me your sandals */ [S("mewar_1650_master", [0.4, 0.6, 1.9], [0.4, 0.62, 2.1])],
  /* 36 golden padukas */ [S("padukas_return", [0.5, 0.45, 2.0], [0.5, 0.45, 2.3], { grade: "divine", fx: ["glow"] })],
  /* 37 on his head */ [S("padukas_return", [0.5, 0.45, 1.6], [0.5, 0.45, 1.8], { grade: "divine" })],
  /* 38 they will rule */ [S("padukas_return", [0.5, 0.4, 1.3], [0.5, 0.4, 1.45])],
  /* 39 or I enter fire */ [S("yajna", [0.5, 0.7, 1.6], [0.5, 0.65, 1.35], { grade: "fire", fx: ["embers"] })],
  /* 40 honour Kaikeyi */ [S("mewar_1650_master", [0.45, 0.55, 1.3], [0.45, 0.55, 1.15])],
  /* 41 CH6 */ [dim("padukas_return", 0.6, 0.3)],
  /* 42 not into the palace */ [S("padukas_return", [0.3, 0.5, 1.2], [0.55, 0.4, 1.3])],
  /* 43 Nandigram */ [S("valmiki_narada", [0.42, 0.5, 1.3], [0.45, 0.5, 1.5])],
  /* 44 sandals on the throne */ [S("rama_sita_enthroned", [0.62, 0.55, 1.15], [0.62, 0.55, 1.28], { ...F, grade: "divine", fx: ["glow"] })],
  /* 45 every decision */ [S("dasaratha_court", [0.36, 0.42, 1.6], [0.36, 0.42, 1.85], { grade: "memory" })],
  /* 46 a servant king */ [S("padukas_return", [0.5, 0.45, 1.1], [0.5, 0.45, 1.0], { grade: "divine" })],
  /* 47 CH7 */ [dim("atri_anasuya_1635")],
  /* 48 memories everywhere */ [S("mewar_1650_master", [0.5, 0.35, 1.3], [0.5, 0.35, 1.1], { grade: "sorrow" })],
  /* 49 Atri's ashram */ [S("atri_anasuya_1635", [0.5, 0.5, 1.12], [0.45, 0.55, 1.3])],
  /* 50 Anasuya */ [S("atri_anasuya_1635", [0.15, 0.6, 1.7], [0.18, 0.6, 1.9])],
  /* 51 your courage */ [S("atri_anasuya_1635", [0.18, 0.6, 1.9], [0.2, 0.6, 2.1], { grade: "divine" })],
  /* 52 the divine gifts */ [S("atri_anasuya_1635", [0.15, 0.62, 2.0], [0.15, 0.62, 2.2], { grade: "divine", fx: ["glow"] })],
  /* 53 remember these jewels */ [S("atri_anasuya_1635", [0.4, 0.55, 1.3], [0.4, 0.55, 1.15], { grade: "divine" })],
  /* 54 CARD */ [dim("datia_giant", 0.4, 0.35)],
  /* 55 a giant bursts out */ [S("datia_giant", [0.4, 0.3, 1.6], [0.45, 0.4, 1.3], { grade: "storm", fx: ["shake"] })],
  /* 56 next time */ [S("krauncha_1700", [0.85, 0.4, 1.6], [0.75, 0.35, 1.3], { grade: "storm" })],
];

export const ram07_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [
    { line: 39, at: 0.3, kind: "big", text: "14", sub: "సంవత్సరాల తర్వాత మొదటి రోజు" },
  ],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Mewar, Pahari, Kangra and Datia schools; British Library; The Met; Harvard Art Museums; Cleveland Museum of Art) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
