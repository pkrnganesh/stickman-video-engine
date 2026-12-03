// Ramayana Ep 5 (Telugu): "పద్నాలుగు సంవత్సరాలు". Lines: plans/ramayana/ep05_script_te.md (63 lines).
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram05_te.timings.json";
import lines from "../../out/ram05_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 60]), TITLE = new Set([4]), CHAPTER = new Set([5, 13, 20, 26, 35, 42, 50]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 CARD */ [dim("rama_exile_leaving")],
  /* 1 why did Ayodhya weep */ [S("rama_exile_leaving", [0.5, 0.5, 1.1], [0.55, 0.55, 1.3], { grade: "sorrow" })],
  /* 2 recap */ [S("kaikeyi_vilap_1895", [0.48, 0.45, 1.15], [0.48, 0.5, 1.3], { grade: "night" })],
  /* 3 Rama summoned */ [S("kaikeyi_informs_1750", [0.5, 0.3, 1.4], [0.45, 0.3, 1.6])],
  /* 4 TITLE */ [dim("rama_exile_leaving", 0.55, 0.55)],
  /* 5 CH1 */ [dim("mewar_pages_9_10", 0.5, 0.4)],
  /* 6 Rama enters */ [S("mewar_pages_9_10", [0.3, 0.4, 1.3], [0.45, 0.32, 1.5])],
  /* 7 what is wrong */ [S("kaikeyi_informs_1750", [0.45, 0.3, 1.7], [0.48, 0.3, 1.9])],
  /* 8 Kaikeyi tells */ [S("kaikeyi_informs_1750", [0.18, 0.3, 1.8], [0.15, 0.3, 2.0], { grade: "sorrow" })],
  /* 9 no anger */ [S("rama_bow", [0.2, 0.42, 1.5], [0.2, 0.42, 1.7])],
  /* 10 so be it */ [S("rama_bow", [0.2, 0.4, 1.75], [0.2, 0.4, 1.95], { grade: "divine" })],
  /* 11 you could have asked me */ [S("mewar_pages_9_10", [0.55, 0.3, 1.8], [0.5, 0.3, 2.0])],
  /* 12 he walks out */ [S("mewar_pages_9_10", [0.4, 0.35, 1.6], [0.15, 0.45, 1.6])],
  /* 13 CH2 */ [dim("birth_brothers", 0.2, 0.55)],
  /* 14 Kausalya waits */ [S("birth_brothers", [0.2, 0.55, 1.6], [0.2, 0.55, 1.85])],
  /* 15 she falls */ [S("birth_brothers", [0.2, 0.55, 1.9], [0.2, 0.6, 2.1], { grade: "sorrow", fx: ["shake"] })],
  /* 16 I will come too */ [S("mewar_pages_9_10", [0.75, 0.6, 1.8], [0.75, 0.62, 2.0], { grade: "sorrow" })],
  /* 17 your place is with him */ [S("mewar_pages_9_10", [0.75, 0.62, 2.0], [0.72, 0.62, 1.8])],
  /* 18 bless me */ [S("rama_sita_enthroned", [0.5, 0.5, 0.95], [0.5, 0.5, 1.04], { ...F, grade: "sorrow" })],
  /* 19 her blessing */ [S("valmiki_narada", [0.5, 0.3, 1.25], [0.5, 0.26, 1.08], { grade: "divine" })],
  /* 20 CH3 */ [dim("tataka_1916", 0.3, 0.45)],
  /* 21 Lakshmana's fury */ [S("tataka_1916", [0.28, 0.45, 1.8], [0.28, 0.45, 2.05], { grade: "storm" })],
  /* 22 my bow */ [S("tataka_1916", [0.4, 0.4, 1.3], [0.4, 0.4, 1.5], { grade: "storm", fx: ["shake"] })],
  /* 23 a hand on his shoulder */ [S("parashurama_road", [0.75, 0.45, 1.5], [0.7, 0.45, 1.7])],
  /* 24 it is fate */ [S("parashurama_road", [0.62, 0.42, 1.8], [0.62, 0.42, 2.0], { grade: "divine" })],
  /* 25 I will walk ahead */ [S("parashurama_road", [0.75, 0.5, 1.4], [0.7, 0.5, 1.25])],
  /* 26 CH4 */ [dim("rama_marriage_1914", 0.3, 0.5)],
  /* 27 the forest is hard */ [S("exile_meal_pahari", [0.5, 0.3, 1.2], [0.5, 0.4, 1.4], { grade: "night" })],
  /* 28 stay here */ [S("rama_sita_enthroned", [0.6, 0.5, 1.0], [0.6, 0.5, 1.1], F)],
  /* 29 Sita smiles */ [S("rama_marriage_1914", [0.25, 0.45, 1.5], [0.25, 0.4, 1.75])],
  /* 30 a wife shares */ [S("rama_marriage_1914", [0.25, 0.4, 1.8], [0.25, 0.4, 2.0], { grade: "divine" })],
  /* 31 I'll walk ahead */ [S("exile_meal_pahari", [0.65, 0.45, 1.4], [0.65, 0.45, 1.65])],
  /* 32 the forest is heaven */ [S("exile_meal_pahari", [0.5, 0.45, 1.05], [0.5, 0.4, 1.2], { grade: "divine" })],
  /* 33 take me */ [S("rama_marriage_1914", [0.22, 0.4, 2.0], [0.22, 0.38, 2.2], { grade: "sorrow" })],
  /* 34 together */ [S("rama_marriage_1914", [0.45, 0.45, 1.2], [0.45, 0.45, 1.05], { grade: "divine" })],
  /* 35 CH5 */ [dim("mewar_pages_9_10", 0.5, 0.4)],
  /* 36 the wealth given away */ [S("ayodhya", [0.65, 0.25, 1.6], [0.6, 0.22, 1.85])],
  /* 37 the bark garments */ [S("kaikeyi_informs_1750", [0.2, 0.3, 1.5], [0.35, 0.3, 1.5])],
  /* 38 silk off, bark on */ [S("kaikeyi_informs_1750", [0.48, 0.3, 1.8], [0.48, 0.3, 2.0])],
  /* 39 Sita does not know how */ [S("mewar_pages_9_10", [0.78, 0.62, 2.0], [0.78, 0.62, 2.2], { grade: "sorrow" })],
  /* 40 Vasishtha's anger */ [S("vishvamitra_1916", [0.15, 0.45, 1.7], [0.15, 0.45, 1.9], { grade: "storm" })],
  /* 41 garments for Sita */ [S("mewar_pages_9_10", [0.6, 0.3, 1.5], [0.6, 0.3, 1.7])],
  /* 42 CH6 */ [dim("rama_exile_leaving", 0.55, 0.55)],
  /* 43 the chariot */ [S("rama_exile_leaving", [0.55, 0.6, 1.8], [0.55, 0.6, 2.0])],
  /* 44 the city runs after */ [S("rama_exile_leaving", [0.3, 0.3, 1.4], [0.55, 0.4, 1.3], { grade: "sorrow" })],
  /* 45 stop, Sumantra */ [S("rama_exile_leaving", [0.85, 0.4, 1.7], [0.8, 0.45, 1.9], { grade: "sorrow" })],
  /* 46 go faster */ [S("rama_exile_leaving", [0.55, 0.6, 2.0], [0.5, 0.6, 2.2])],
  /* 47 the king in the dust */ [S("dasaratha_court", [0.34, 0.38, 2.4], [0.34, 0.37, 2.7], { grade: "sorrow" })],
  /* 48 the Tamasa night */ [S("valmiki_narada", [0.5, 0.85, 1.6], [0.5, 0.8, 1.4], { grade: "night" })],
  /* 49 leaving before dawn */ [S("crossing_ganges_1712", [0.4, 0.55, 1.4], [0.6, 0.5, 1.3], { grade: "night" })],
  /* 50 CH7 */ [dim("exile_meal_pahari", 0.5, 0.4)],
  /* 51 Sringaverapura */ [S("crossing_ganges_1712", [0.5, 0.55, 1.15], [0.55, 0.5, 1.3])],
  /* 52 Guha */ [S("crossing_ganges_1712", [0.15, 0.45, 1.6], [0.2, 0.45, 1.8])],
  /* 53 this kingdom is yours */ [S("exile_meal_pahari", [0.3, 0.5, 1.4], [0.35, 0.55, 1.6])],
  /* 54 only water */ [S("exile_meal_pahari", [0.45, 0.4, 1.5], [0.45, 0.4, 1.7])],
  /* 55 under a tree */ [S("exile_meal_pahari", [0.5, 0.3, 1.15], [0.5, 0.3, 1.3], { grade: "night" })],
  /* 56 Lakshmana keeps watch */ [S("exile_meal_pahari", [0.28, 0.4, 1.7], [0.28, 0.4, 1.95], { grade: "night" })],
  /* 57 matted hair */ [S("exile_meal_pahari", [0.45, 0.35, 1.8], [0.45, 0.35, 2.0], { grade: "divine" })],
  /* 58 the boat */ [S("cross_ganga_1775", [0.6, 0.4, 1.6], [0.6, 0.38, 1.9])],
  /* 59 not in Valmiki */ [S("cross_ganga_1775", [0.55, 0.45, 1.15], [0.5, 0.45, 1.05])],
  /* 60 CARD */ [dim("cross_ganga_1775", 0.6, 0.4)],
  /* 61 an empty chariot */ [S("dasaratha_sulking_kaikeyi", [0.75, 0.3, 1.1], [0.75, 0.3, 1.25], { ...F, grade: "night" })],
  /* 62 next time */ [S("dasaratha_sulking_kaikeyi", [0.5, 0.5, 1.0], [0.5, 0.5, 1.06], { ...F, grade: "night" })],
];

export const ram05_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [
    { line: 8, at: 0.4, kind: "big", text: "14", sub: "సంవత్సరాల వనవాసం" },
  ],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Mewar, Pahari and Kangra schools; British Library; M. V. Dhurandhar; Ravi Varma Press; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
