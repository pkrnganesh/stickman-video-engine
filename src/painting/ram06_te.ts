// Ramayana Ep 6 (Telugu): "రాజు చివరి రాత్రి". Lines: plans/ramayana/ep06_script_te.md (61 lines).
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram06_te.timings.json";
import lines from "../../out/ram06_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 58]), TITLE = new Set([4]), CHAPTER = new Set([5, 12, 19, 31, 36, 41, 50]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

// shravana_cremation: only the left side (the hut and the blind parents) is ever framed; the pyre (x 0.4–0.65) is avoided.
const shots: Shot[][] = [
  /* 0 CARD */ [dim("shravana_cremation", 0.15, 0.3)],
  /* 1 the arrow came back */ [S("dasaratha_sulking_kaikeyi", [0.5, 0.5, 1.0], [0.5, 0.5, 1.07], { ...F, grade: "night" })],
  /* 2 recap */ [S("cross_ganga_1775", [0.6, 0.4, 1.4], [0.6, 0.4, 1.6])],
  /* 3 the empty chariot returns */ [S("rama_exile_leaving", [0.55, 0.6, 1.6], [0.6, 0.6, 1.8], { grade: "sorrow" })],
  /* 4 TITLE */ [dim("dasaratha_death_met", 0.5, 0.6)],
  /* 5 CH1 */ [dim("mewar_1650_master")],
  /* 6 Bharadvaja */ [S("bharadvaja_hermitage", [0.5, 0.5, 1.12], [0.48, 0.6, 1.4])],
  /* 7 go to Chitrakuta */ [S("bharadvaja_hermitage", [0.5, 0.6, 1.6], [0.52, 0.62, 1.85])],
  /* 8 the Yamuna raft */ [S("cross_ganga_1775", [0.5, 0.45, 1.15], [0.6, 0.4, 1.4])],
  /* 9 Chitrakuta */ [S("mewar_1650_master", [0.5, 0.35, 1.05], [0.6, 0.3, 1.25])],
  /* 10 the leaf hut */ [S("mewar_1650_master", [0.45, 0.35, 1.5], [0.45, 0.35, 1.75])],
  /* 11 a home in the forest */ [S("mewar_1650_master", [0.4, 0.6, 1.4], [0.45, 0.55, 1.2], { grade: "divine" })],
  /* 12 CH2 */ [dim("rama_exile_leaving")],
  /* 13 the chariot enters, empty */ [S("rama_exile_leaving", [0.6, 0.6, 1.8], [0.6, 0.6, 2.0], { grade: "sorrow" })],
  /* 14 the people weep */ [S("rama_exile_leaving", [0.4, 0.3, 1.5], [0.45, 0.35, 1.3], { grade: "sorrow" })],
  /* 15 where is Rama */ [S("dasaratha_court", [0.34, 0.38, 2.4], [0.34, 0.38, 2.7], { grade: "sorrow", fx: ["shake"] })],
  /* 16 Kausalya's reproach */ [S("birth_brothers", [0.2, 0.55, 1.8], [0.2, 0.55, 2.0], { grade: "sorrow" })],
  /* 17 the king's apology */ [S("dasaratha_sulking_kaikeyi", [0.45, 0.55, 1.2], [0.45, 0.55, 1.35], { ...F, grade: "night" })],
  /* 18 she forgives */ [S("birth_brothers", [0.2, 0.6, 2.0], [0.2, 0.6, 1.8], { grade: "sorrow" })],
  /* 19 CH3 */ [dim("shravana_cremation", 0.15, 0.3)],
  /* 20 the sixth night */ [S("dasaratha_sulking_kaikeyi", [0.5, 0.5, 1.0], [0.45, 0.55, 1.15], { ...F, grade: "night" })],
  /* 21 a young archer */ [S("dasaratha_procession", [0.45, 0.5, 1.15], [0.45, 0.5, 1.3], { grade: "memory" })],
  /* 22 a rainy night by the Sarayu */ [S("krauncha_1700", [0.5, 0.5, 1.2], [0.6, 0.5, 1.4], { grade: "night", fx: ["rain"] })],
  /* 23 the sound */ [S("krauncha_1700", [0.82, 0.55, 1.8], [0.75, 0.6, 2.0], { grade: "night", fx: ["rain"] })],
  /* 24 a human cry */ [S("krauncha_1700", [0.5, 0.75, 1.8], [0.5, 0.72, 2.0], { grade: "night", fx: ["flash"] })],
  /* 25 the boy */ [S("shravana_cremation", [0.12, 0.6, 2.0], [0.12, 0.6, 2.2], { grade: "night" })],
  /* 26 my blind parents */ [S("shravana_cremation", [0.15, 0.2, 2.0], [0.15, 0.22, 2.2], { grade: "night" })],
  /* 27 he died */ [S("shravana_cremation", [0.12, 0.62, 2.2], [0.12, 0.62, 2.4], { grade: "sorrow" })],
  /* 28 water to the parents */ [S("shravana_cremation", [0.22, 0.25, 2.0], [0.15, 0.22, 2.2], { grade: "memory" })],
  /* 29 the curse */ [S("shravana_cremation", [0.15, 0.22, 2.4], [0.15, 0.22, 2.7], { grade: "storm" })],
  /* 30 unnamed in Valmiki */ [S("shravana_cremation", [0.2, 0.4, 1.4], [0.2, 0.35, 1.6], { grade: "memory" })],
  /* 31 CH4 */ [dim("dasaratha_death_met", 0.5, 0.6)],
  /* 32 the curse comes true */ [S("dasaratha_death_met", [0.5, 0.6, 1.2], [0.48, 0.6, 1.4], { grade: "night" })],
  /* 33 Rama... */ [S("dasaratha_death_met", [0.45, 0.6, 1.5], [0.45, 0.6, 1.7], { grade: "night" })],
  /* 34 the bards at dawn */ [S("ayodhya", [0.65, 0.25, 1.5], [0.65, 0.25, 1.65], { grade: "sorrow" })],
  /* 35 a city without a king */ [S("dasaratha_death_met", [0.5, 0.55, 1.1], [0.5, 0.55, 1.25], { grade: "sorrow" })],
  /* 36 CH5 */ [dim("dasaratha_procession")],
  /* 37 messengers */ [S("dasaratha_procession", [0.6, 0.4, 1.2], [0.4, 0.45, 1.2])],
  /* 38 tell him nothing */ [S("vishvamitra_1916", [0.15, 0.45, 1.6], [0.18, 0.45, 1.8])],
  /* 39 Bharata's dream */ [S("dasaratha_court", [0.34, 0.38, 2.3], [0.34, 0.38, 2.6], { grade: "night" })],
  /* 40 seven days' ride */ [S("bharata_sets_out_kangra", [0.6, 0.55, 1.3], [0.4, 0.55, 1.3])],
  /* 41 CH6 */ [dim("ayodhya")],
  /* 42 a silent city */ [S("ayodhya", [0.5, 0.5, 1.15], [0.5, 0.5, 1.3], { grade: "sorrow" })],
  /* 43 to Kaikeyi */ [S("kaikeyi_manthara_1909", [0.35, 0.45, 1.4], [0.35, 0.45, 1.6])],
  /* 44 your father is in heaven */ [S("kaikeyi_manthara_1909", [0.35, 0.4, 1.7], [0.35, 0.4, 1.9], { grade: "sorrow" })],
  /* 45 where is Rama */ [S("mewar_pages_9_10", [0.4, 0.35, 1.7], [0.4, 0.35, 1.9], { grade: "sorrow" })],
  /* 46 now you are king */ [S("kaikeyi_manthara_1909", [0.35, 0.42, 2.0], [0.35, 0.42, 2.2])],
  /* 47 thunder in his voice */ [S("mewar_pages_9_10", [0.4, 0.35, 2.0], [0.4, 0.35, 2.2], { grade: "storm", fx: ["shake"] })],
  /* 48 you are not my mother */ [S("kaikeyi_manthara_1909", [0.45, 0.4, 1.2], [0.45, 0.4, 1.4], { grade: "storm" })],
  /* 49 oaths to Kausalya */ [S("mewar_pages_9_10", [0.75, 0.62, 1.8], [0.75, 0.62, 2.0], { grade: "sorrow" })],
  /* 50 CH7 */ [dim("manthara_1916")],
  /* 51 Manthara appears */ [S("manthara_1916", [0.5, 0.5, 0.95], [0.5, 0.5, 1.05], F)],
  /* 52 Shatrughna seizes her */ [S("manthara_1916", [0.4, 0.55, 1.05], [0.35, 0.6, 1.15], { ...F, fx: ["shake"] })],
  /* 53 let her go */ [S("mewar_pages_9_10", [0.4, 0.35, 1.6], [0.45, 0.35, 1.8])],
  /* 54 she trembles away */ [S("manthara_1916", [0.5, 0.5, 1.05], [0.5, 0.5, 0.98], { ...F, grade: "sorrow" })],
  /* 55 the funeral */ [S("crossing_ganges_1712", [0.15, 0.45, 1.5], [0.2, 0.45, 1.7], { grade: "fire", fx: ["embers"] })],
  /* 56 be our king */ [S("dasaratha_court", [0.5, 0.5, 1.0], [0.45, 0.45, 1.3])],
  /* 57 I'll bring him back */ [S("bharata_sets_out_kangra", [0.5, 0.55, 1.1], [0.55, 0.55, 1.3])],
  /* 58 CARD */ [dim("bharata_sets_out_kangra", 0.55, 0.55)],
  /* 59 Lakshmana sees the army */ [S("bharata_sets_out_kangra", [0.8, 0.3, 1.6], [0.55, 0.6, 1.6], { fx: ["shake"] })],
  /* 60 next time */ [S("mewar_1650_master", [0.5, 0.35, 1.3], [0.5, 0.35, 1.1], { grade: "storm" })],
];

export const ram06_te: EpisodeDef = {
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
  credits: "Paintings: public domain / CC0 (Mewar, Pahari, Kangra and Mughal schools; British Library; The Met; Cleveland Museum of Art; M. V. Dhurandhar; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
