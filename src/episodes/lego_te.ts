import type { Episode } from "../types";
import { lego } from "./lego";
import TE from "./lego_te.lines.json";

// Telugu version: same shots as `lego`, Telugu narration + Telugu text cards.
const CHAPTERS = ["ఒక వడ్రంగి", "ఓడిపోలేనంత పెద్దది", "కుప్పకూలింది", "బయటి వ్యక్తి", "మళ్ళీ బ్రిక్ దగ్గరికి", "కమ్‌బ్యాక్", "పాఠం"];
let ch = 0;
const lines = TE as string[];
if (lines.length !== lego.scenes.length) throw new Error(`lego_te has ${lines.length} lines, lego has ${lego.scenes.length} scenes`);

export const lego_te: Episode = {
  ...lego,
  id: "lego_te",
  title: "లెగో: దివాలా అంచు నుంచి ప్రపంచంలోనే నంబర్ వన్ టాయ్ కంపెనీ వరకు",
  scenes: lego.scenes.map((s, i) => ({
    ...s,
    t: lines[i],
    card: s.card ? lines[i].replace(/^"|"$/g, "") : undefined,
    title: s.title ? "లెగో: ఇటుక ఇటుకగా మళ్ళీ నిలబడిన కథ" : undefined,
    chapter: s.chapter ? `అధ్యాయం ${++ch}|${CHAPTERS[ch - 1]}` : undefined,
  })),
};
