// Ramayana Ep 4 (Telugu): "ఒక గుసగుస". Lines: plans/ramayana/ep04_script_te.md (69 lines).
import { EpisodeDef, Shot, LineKind } from "./PaintingEpisode";
import timings from "../episodes/ram04_te.timings.json";
import lines from "../../out/ram04_te/lines.json";
import sizes from "../../public/ramayana_art/sizes.json";

const c = (x: number, y: number, s: number) => ({ x, y, s });
const S = (img: string, from: [number, number, number], to: [number, number, number], extra: Partial<Shot> = {}): Shot =>
  ({ img, from: c(...from), to: c(...to), ...extra });
const dim = (img: string, x = 0.5, y = 0.5): Shot => S(img, [x, y, 1.12], [x, y, 1.2], { grade: "dim" });
const F = { frame: true } as const;

const CARD = new Set([0, 66]), TITLE = new Set([4]), CHAPTER = new Set([5, 15, 24, 31, 38, 43, 54]);
const kinds: LineKind[] = (lines as string[]).map((_, i) =>
  CARD.has(i) ? "card" : TITLE.has(i) ? "title" : CHAPTER.has(i) ? "chapter" : "line");

const shots: Shot[][] = [
  /* 0 CARD */ [dim("kaikeyi_vilap_1895", 0.5, 0.5)],
  /* 1 one whisper */ [S("kaikeyi_manthara_1909", [0.6, 0.3, 1.4], [0.5, 0.35, 1.15], { grade: "night" })],
  /* 2 recap */ [S("wedding_ceremony", [0.5, 0.4, 1.15], [0.5, 0.4, 1.3])],
  /* 3 a decision */ [S("dasaratha_court", [0.34, 0.38, 2.0], [0.34, 0.38, 2.3])],
  /* 4 TITLE */ [dim("kaikeyi_manthara_1909", 0.5, 0.4)],
  /* 5 CH1 */ [dim("ayodhya")],
  /* 6 omens and age */ [S("dasaratha_court", [0.34, 0.38, 2.3], [0.34, 0.37, 2.6], { grade: "sorrow" })],
  /* 7 the assembly */ [S("dasaratha_court", [0.5, 0.5, 1.0], [0.45, 0.45, 1.3])],
  /* 8 the king speaks */ [S("dasaratha_court", [0.36, 0.42, 1.6], [0.36, 0.4, 1.85])],
  /* 9 one voice */ [S("ayodhya", [0.8, 0.62, 1.7], [0.65, 0.8, 1.9], { fx: ["petals"] })],
  /* 10 Rama's virtues */ [S("rama_king_1916", [0.5, 0.35, 1.5], [0.5, 0.38, 1.75])],
  /* 11 tomorrow, Pushya */ [S("ayodhya", [0.65, 0.25, 1.6], [0.6, 0.22, 1.8])],
  /* 12 Bharata away */ [S("dasaratha_procession", [0.6, 0.45, 1.2], [0.5, 0.5, 1.05], { grade: "memory" })],
  /* 13 the vigil */ [S("rama_sita_enthroned", [0.5, 0.5, 0.95], [0.5, 0.5, 1.05], { ...F, grade: "night" })],
  /* 14 the city decorates */ [S("ayodhya", [0.3, 0.4, 1.15], [0.7, 0.4, 1.25], { grade: "fire", fx: ["glow"] })],
  /* 15 CH2 */ [dim("kaikeyi_manthara_1909", 0.6, 0.35)],
  /* 16 Manthara */ [S("manthara_1916", [0.5, 0.5, 0.95], [0.5, 0.5, 1.05], F)],
  /* 17 from the terrace */ [S("dasaratha_sulking_kaikeyi", [0.5, 0.5, 0.95], [0.5, 0.45, 1.06], { ...F, grade: "night" })],
  /* 18 why the celebration */ [S("ayodhya", [0.75, 0.85, 1.9], [0.7, 0.8, 2.1], { grade: "night" })],
  /* 19 her face reddens */ [S("kaikeyi_manthara_1909", [0.65, 0.3, 1.7], [0.65, 0.3, 1.9], { grade: "storm" })],
  /* 20 wake, queen */ [S("kaikeyi_manthara_1909", [0.5, 0.35, 1.3], [0.55, 0.35, 1.5])],
  /* 21 Kaikeyi's joy */ [S("kaikeyi_manthara_1909", [0.35, 0.45, 1.5], [0.35, 0.42, 1.7], { grade: "divine" })],
  /* 22 the jewel */ [S("kaikeyi_manthara_1909", [0.35, 0.5, 1.7], [0.4, 0.5, 1.5])],
  /* 23 thrown down */ [S("manthara_1916", [0.5, 0.5, 1.05], [0.45, 0.55, 1.15], { ...F, fx: ["shake"] })],
  /* 24 CH3 */ [dim("kaikeyi_manthara_1909", 0.5, 0.35)],
  /* 25 you are innocent */ [S("kaikeyi_manthara_1909", [0.6, 0.3, 1.5], [0.6, 0.3, 1.75], { grade: "night" })],
  /* 26 a servant forever */ [S("kaikeyi_manthara_1909", [0.45, 0.4, 1.2], [0.45, 0.4, 1.35], { grade: "night" })],
  /* 27 even his life */ [S("kaikeyi_manthara_1909", [0.6, 0.3, 1.8], [0.62, 0.3, 2.0], { grade: "storm" })],
  /* 28 Kausalya the queen mother */ [S("birth_brothers", [0.2, 0.55, 1.7], [0.2, 0.55, 1.9], { grade: "night" })],
  /* 29 the poison sinks in */ [S("kaikeyi_manthara_1909", [0.4, 0.4, 1.4], [0.38, 0.42, 1.7], { grade: "night" })],
  /* 30 what shall I do */ [S("kaikeyi_manthara_1909", [0.35, 0.42, 1.8], [0.35, 0.42, 2.0], { grade: "sorrow" })],
  /* 31 CH4 */ [dim("dasaratha_procession")],
  /* 32 an old story */ [S("kaikeyi_manthara_1909", [0.6, 0.32, 1.5], [0.6, 0.32, 1.65], { grade: "memory" })],
  /* 33 the war with Shambara */ [S("dasaratha_procession", [0.45, 0.5, 1.0], [0.45, 0.5, 1.2], { grade: "memory", fx: ["shake"] })],
  /* 34 the king wounded */ [S("dasaratha_procession", [0.45, 0.55, 1.4], [0.45, 0.55, 1.6], { grade: "storm" })],
  /* 35 she drove him out */ [S("dasaratha_procession", [0.6, 0.6, 1.3], [0.35, 0.55, 1.3], { grade: "memory" })],
  /* 36 two boons */ [S("dasaratha_court", [0.34, 0.38, 2.0], [0.34, 0.38, 2.2], { grade: "divine", fx: ["glow"] })],
  /* 37 ask them now */ [S("kaikeyi_manthara_1909", [0.6, 0.3, 1.9], [0.6, 0.3, 2.1], { grade: "storm" })],
  /* 38 CH5 */ [dim("kaikeyi_vilap_1895", 0.45, 0.65)],
  /* 39 jewels thrown off */ [S("kaikeyi_dasaratha_1916", [0.5, 0.75, 1.15], [0.5, 0.7, 1.3], { ...F, grade: "night" })],
  /* 40 the anger chamber */ [S("kaikeyi_vilap_1895", [0.45, 0.65, 1.6], [0.45, 0.65, 1.8], { grade: "night" })],
  /* 41 scattered like stars */ [S("kaikeyi_dasaratha_1916", [0.7, 0.8, 1.3], [0.7, 0.8, 1.45], { ...F, grade: "night", fx: ["glow"] })],
  /* 42 make him swear first */ [S("kaikeyi_manthara_1909", [0.62, 0.3, 1.8], [0.62, 0.3, 2.0], { grade: "night" })],
  /* 43 CH6 */ [dim("kaikeyi_vilap_1895", 0.5, 0.3)],
  /* 44 the king comes in joy */ [S("dasaratha_sulking_kaikeyi", [0.7, 0.6, 1.25], [0.5, 0.5, 1.05], { ...F, grade: "night" })],
  /* 45 on the floor */ [S("kaikeyi_vilap_1895", [0.5, 0.35, 1.2], [0.45, 0.55, 1.4], { grade: "night" })],
  /* 46 what has happened */ [S("kaikeyi_dasaratha_1916", [0.45, 0.6, 1.0], [0.4, 0.55, 1.15], { ...F, grade: "night" })],
  /* 47 swear first */ [S("kaikeyi_vilap_1895", [0.45, 0.65, 1.7], [0.45, 0.65, 1.9], { grade: "night" })],
  /* 48 the oath on Rama */ [S("kaikeyi_vilap_1895", [0.5, 0.25, 1.7], [0.5, 0.25, 1.95], { grade: "night" })],
  /* 49 sun and moon as witnesses */ [S("dasaratha_sulking_kaikeyi", [0.8, 0.25, 1.3], [0.8, 0.2, 1.45], { ...F, grade: "night" })],
  /* 50 the Shambara boons */ [S("dasaratha_procession", [0.45, 0.5, 1.1], [0.45, 0.5, 1.25], { grade: "memory" })],
  /* 51 first boon */ [S("kaikeyi_vilap_1895", [0.45, 0.6, 1.3], [0.45, 0.6, 1.5], { grade: "storm" })],
  /* 52 second boon */ [S("kaikeyi_vilap_1895", [0.45, 0.62, 1.6], [0.45, 0.62, 1.9], { grade: "storm" })],
  /* 53 the king falls */ [S("kaikeyi_dasaratha_1916", [0.45, 0.55, 1.15], [0.45, 0.55, 1.3], { ...F, grade: "sorrow", fx: ["shake"] })],
  /* 54 CH7 */ [dim("dasaratha_sulking_kaikeyi")],
  /* 55 is this a dream */ [S("kaikeyi_dasaratha_1916", [0.4, 0.5, 1.2], [0.4, 0.5, 1.35], { ...F, grade: "sorrow" })],
  /* 56 he begs */ [S("kaikeyi_vilap_1895", [0.5, 0.3, 1.5], [0.5, 0.3, 1.75], { grade: "sorrow" })],
  /* 57 not the forest */ [S("kaikeyi_vilap_1895", [0.5, 0.45, 1.2], [0.5, 0.45, 1.35], { grade: "sorrow" })],
  /* 58 at her feet */ [S("kaikeyi_dasaratha_1916", [0.5, 0.65, 1.3], [0.5, 0.65, 1.5], { ...F, grade: "sorrow" })],
  /* 59 she does not move */ [S("kaikeyi_vilap_1895", [0.45, 0.65, 1.8], [0.45, 0.65, 2.0], { grade: "night" })],
  /* 60 night, do not end */ [S("dasaratha_sulking_kaikeyi", [0.75, 0.25, 1.15], [0.75, 0.25, 1.3], { ...F, grade: "night" })],
  /* 61 but dawn came */ [S("ayodhya", [0.5, 0.5, 1.25], [0.5, 0.5, 1.1], { grade: "divine" })],
  /* 62 the preparations */ [S("ayodhya", [0.65, 0.25, 1.6], [0.6, 0.22, 1.85])],
  /* 63 Vasishtha waits */ [S("vishvamitra_1916", [0.15, 0.45, 1.6], [0.2, 0.45, 1.5])],
  /* 64 Sumantra goes in */ [S("kaikeyi_informs_1750", [0.75, 0.6, 1.5], [0.7, 0.55, 1.7])],
  /* 65 bring Rama */ [S("kaikeyi_informs_1750", [0.2, 0.3, 1.7], [0.2, 0.3, 1.9])],
  /* 66 CARD */ [dim("kaikeyi_informs_1750", 0.4, 0.3)],
  /* 67 he could not look */ [S("kaikeyi_informs_1750", [0.5, 0.3, 1.5], [0.25, 0.3, 1.7], { grade: "sorrow" })],
  /* 68 next time */ [S("kaikeyi_informs_1750", [0.4, 0.35, 1.2], [0.4, 0.35, 1.05], { grade: "sorrow" })],
];

export const ram04_te: EpisodeDef = {
  dir: "ramayana_art",
  audio: (timings as any).audio,
  lines: lines as string[],
  kinds,
  shots,
  overlays: [
    { line: 37, at: 0.45, kind: "list", text: ["1. భరతుడికి పట్టాభిషేకం", "2. రాముడికి 14 ఏళ్ళ వనవాసం"] },
  ],
  imgSize: sizes as unknown as Record<string, [number, number]>,
  scenes: (timings as any).scenes,
  total: (timings as any).total,
  titleSub: "VALMIKI'S RAMAYANA",
  tail: 3,
  credits: "Paintings: public domain / CC0 (Pahari, Mewar and Shangri schools; M. V. Dhurandhar 1909; Ravi Varma Press; Chitra Ramayana 1916) via Wikimedia Commons",
  music: "ramayana_art/drone.wav",
  musicVolume: 0.1,
};
