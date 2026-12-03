import type { Episode, Item } from "../types";

// Vertical Shorts (9:16). Only the centre 1080 px of each 1920-wide scene is visible
// (x 420..1500), so everything is placed between x≈480 and x≈1440.
const ch = (who: string, x: number, o: Partial<Extract<Item, { k: "char" }>> = {}): Item => ({ k: "char", who, x, s: 1.9, ...o });
const pr = (p: any, x: number, y = 900, o: Record<string, any> = {}): Item => ({ k: "prop", p, x, y, ...o });
const lb = (text: string, x: number, y: number, o: Record<string, any> = {}): Item => ({ k: "label", text, x, y, ...o });
const tx = (text: string, x: number, y: number, o: Record<string, any> = {}): Item => ({ k: "text", text, x, y, ...o });

const G = "#76b900";
const JK = "#1b1c1f";
const cast = {
  jensen: { hair: "swept", hairColor: "#d3d6db", outfit: "leather", color: JK, skin: 1, grin: true },
  j93: { hair: "side", hairColor: "#1f1a17", outfit: "shirt", color: "#cfe0f2", glasses: true, skin: 1 },
  jteen: { hair: "bowl", hairColor: "#1f1a17", outfit: "apron", color: "#c0392b", skin: 1 },
  jkid: { hair: "bowl", hairColor: "#1f1a17", outfit: "tee", color: "#d9483b", kid: true, skin: 1 },
  bro: { hair: "short", hairColor: "#1f1a17", outfit: "tee", color: "#3c6fb6", kid: true, skin: 1 },
  bully: { hair: "kid", hairColor: "#6b4a2a", outfit: "tee", color: "#555", skin: 0 },
  chris: { hair: "bald", outfit: "sweater", color: "#7a5134", mustache: true, skin: 0 },
  curtis: { hair: "short", hairColor: "#7a5134", outfit: "shirt", color: "#e6d3a8", glasses: true, skin: 0 },
  sega: { hair: "gray", outfit: "suit", color: "#4f5664", tie: "#1f6fd1", mustache: true, skin: 1 },
  worker: { hair: "short", outfit: "tee", color: "#3c6fb6", skin: 2 },
} as Episode["cast"];

export type Short = { ep: Episode; hook: [string, string]; hookColor: string };

export const SHORTS: Short[] = [
  {
    hook: ["HE CLEANED TOILETS", "THEN BUILT NVIDIA"], hookColor: G,
    ep: {
      id: "short_toilets", title: "He cleaned toilets at 9. Then he built Nvidia.", cast,
      scenes: [
        { t: "At nine years old, this boy cleaned toilets. Every single day.", bg: "washroom", cam: "in",
          items: [pr("toilet", 1270, 900), ch("jkid", 820, { ex: "sad", hold: { p: "mop", s: 0.7 } }), lb("AGE 9", 960, 230, { at: 0.2, size: 70 })] },
        { t: "His parents had sent him to America, alone, with his older brother.", bg: "sky", cam: "in",
          items: [pr("plane", 1150, 420, { s: 1.0, enter: "left" }), ch("jkid", 700, { ex: "sad", pose: "sad" }), ch("bro", 980, { ex: "worried" })] },
        { t: "The school they picked in Kentucky turned out to be a reform academy for troubled kids.", bg: "washroom", cam: "in",
          items: [ch("bully", 1260, { ex: "angry", pose: "hips", flip: true }), ch("jkid", 720, { ex: "shock", at: 0.1 }), lb("REFORM SCHOOL", 960, 230, { tone: "red", at: 0.4, size: 64 })] },
        { t: "As a teenager, he washed dishes on the night shift at Denny's.", bg: "diner", cam: "in",
          items: [ch("jteen", 960, { ex: "neutral", hold: { p: "dishes", s: 0.5 } }), lb("NIGHT SHIFT", 960, 260, { at: 0.4, size: 60 })] },
        { t: "At thirty, he sat in a diner booth with two friends and six hundred dollars, and started a chip company.", bg: "diner", cam: "in",
          items: [ch("chris", 620, { ex: "happy", s: 1.6 }), ch("j93", 960, { ex: "happy", talk: true, s: 1.6 }), ch("curtis", 1300, { ex: "happy", flip: true, s: 1.6 }),
            { k: "counter", from: 0, to: 600, prefix: "$", x: 960, y: 300, size: 120, tone: "yellow", at: 0.45 }] },
        { t: "That company was Nvidia.", bg: "chalk", cam: "in",
          items: [tx("NVIDIA", 960, 560, { size: 190, color: G, font: "marker", at: 0.05 })] },
        { t: "That boy was Jensen Huang. And Nvidia became the first company ever worth five trillion dollars.", bg: "keynote", cam: "in",
          items: [ch("jensen", 960, { ex: "happy", pose: "cheer", s: 2.3, y: 960 }),
            { k: "counter", from: 0, to: 5, prefix: "$", suffix: "T", x: 960, y: 260, size: 140, tone: "green", at: 0.45 }] },
        { t: "This month, after thirty-three years, he resigned. And it all started with a mop.", bg: "keynote", cam: { x: 960, y: 560, z: 1.25 },
          items: [pr("jacket", 960, 900, { s: 1.3 }), lb("RESIGNED", 960, 260, { tone: "red", at: 0.2, size: 80 })] },
      ],
    },
  },
  {
    hook: ["NVIDIA WAS 30 DAYS", "FROM DYING"], hookColor: "#ff4b3a",
    ep: {
      id: "short_30days", title: "Nvidia was 30 days from dying", cast,
      scenes: [
        { t: "Nvidia, now worth trillions, was once thirty days from going out of business.", bg: "officeNight", cam: "in",
          items: [pr("calendar", 760, 600, { s: 1.3, a: { text: "30", sub: "DAYS LEFT" } }), ch("j93", 1250, { ex: "worried", pose: "think", flip: true })] },
        { t: "Its first chip, the NV1, drew 3D graphics with curves.", bg: "office", cam: "in",
          items: [pr("curves", 1180, 700, { s: 1.2 }), ch("j93", 700, { ex: "happy", pose: "present", talk: true }), lb("NV1", 1180, 260, { at: 0.3, size: 70 })] },
        { t: "But Microsoft's new standard for PC games used triangles. Nvidia had built the wrong chip.", bg: "office", cam: "in",
          items: [pr("triangles", 1180, 760, { s: 1.1 }), ch("j93", 700, { ex: "shock", pose: "up" }), lb("WRONG CHIP", 960, 230, { tone: "red", at: 0.55, size: 70 })] },
        { t: "Its biggest customer, Sega, was paying for the next one. So Jensen Huang flew to Japan and told Sega to hire someone else.", bg: "boardroom", cam: "in",
          items: [ch("sega", 1240, { ex: "neutral", flip: true }), ch("j93", 700, { ex: "worried", talk: true }), lb("SEGA", 1240, 260, { at: 0.2 })] },
        { t: "Sega invested five million dollars anyway.", bg: "boardroom", cam: "in",
          items: [ch("sega", 1260, { ex: "happy", pose: "present", flip: true }), ch("j93", 680, { ex: "shock" }), pr("money", 960, 900, { a: { rows: 3, cols: 3 }, at: 0.3 }), lb("$5 MILLION", 960, 260, { tone: "green", at: 0.35, size: 70 })] },
        { t: "It was barely enough. Nvidia let many people go, and got down to about one month of payroll.", bg: "officeNight", cam: "still",
          items: [ch("worker", 700, { ex: "sad", pose: "hold", hold: { p: "box", s: 0.45, a: { open: true } } }), ch("j93", 1220, { ex: "sad", pose: "sad" })] },
        { t: "Then they shipped the RIVA 128. It used triangles, it sold, and Nvidia survived.", bg: "office", cam: "in",
          items: [pr("chip", 820, 780, { s: 1.0, a: { label: "RIVA 128", glow: 1 } }), ch("j93", 1250, { ex: "happy", pose: "cheer", flip: true }), pr("moneyFly", 900, 900, { a: { dir: "in", n: 7 }, at: 0.5 })] },
        { t: "Thirty years later, its chips run the AI boom. Follow for more stories like this.", bg: "datacenter", cam: "in",
          items: [ch("jensen", 960, { ex: "happy", pose: "cheer", s: 2.1 })] },
      ],
    },
  },
  {
    hook: ["NVIDIA STARTED AT", "DENNY'S WITH $600"], hookColor: "#ffd54a",
    ep: {
      id: "short_dennys", title: "Nvidia started at a Denny's with $600", cast,
      scenes: [
        { t: "One of the most valuable companies on Earth was planned in a Denny's booth.", bg: "diner", cam: "in",
          items: [ch("chris", 620, { ex: "happy", s: 1.6 }), ch("j93", 960, { ex: "happy", talk: true, s: 1.6 }), ch("curtis", 1300, { ex: "happy", flip: true, s: 1.6 })] },
        { t: "In 1993, Jensen Huang and two engineer friends, Chris Malachowsky and Curtis Priem, sat down with a lot of coffee.", bg: "diner", cam: "in",
          items: [ch("chris", 620, { ex: "think", pose: "think", s: 1.6 }), ch("j93", 960, { ex: "think", pose: "think", s: 1.6 }), ch("curtis", 1300, { ex: "think", pose: "think", flip: true, s: 1.6 }),
            pr("coffee", 800, 760, { at: 0.3 }), pr("coffee", 1120, 760, { at: 0.5 }), lb("1993", 960, 230, { at: 0.05, size: 70 })] },
        { t: "Their idea: computers would soon need a special chip just for graphics.", bg: "diner", cam: "in",
          items: [ch("chris", 640, { ex: "smug", pose: "point" }), ch("curtis", 1280, { ex: "smug", pose: "point", flip: true }), pr("bulb", 960, 480, { at: 0.3 })] },
        { t: "Starting money? Two hundred dollars each. Six hundred dollars total.", bg: "diner", cam: "in",
          items: [{ k: "counter", from: 0, to: 600, prefix: "$", x: 960, y: 380, size: 170, tone: "yellow", at: 0.15 }, pr("bill", 960, 720, { s: 1.4, at: 0.5 })] },
        { t: "And Jensen knew Denny's well. As a teenager, he had washed dishes there on the night shift.", bg: "diner", cam: "in",
          items: [ch("jteen", 960, { ex: "happy", hold: { p: "dishes", s: 0.5 } }), lb("AGE 15", 960, 260, { at: 0.4, size: 64 })] },
        { t: "They named their files NV, for next version. Then they found the Latin word invidia. Envy.", bg: "chalk", cam: "in",
          items: [tx("NV", 960, 330, { size: 150, color: "#f4f1e6", font: "marker", at: 0.05 }), tx("invidia = envy", 960, 520, { size: 90, color: "#f4f1e6", font: "marker", at: 0.45 }), tx("NVIDIA", 960, 720, { size: 140, color: G, font: "marker", at: 0.8 })] },
        { t: "Nvidia went on to become the first company ever worth five trillion dollars.", bg: "stockboard", cam: "in",
          items: [{ k: "counter", from: 0, to: 5, prefix: "$", suffix: " TRILLION", x: 960, y: 820, size: 110, tone: "green", at: 0.15 }] },
        { t: "Not bad for six hundred dollars and a cup of coffee. Follow for more billion-dollar stories.", bg: "diner", cam: "in",
          items: [ch("jensen", 960, { ex: "happy", hold: { p: "coffee", s: 0.7 } })] },
      ],
    },
  },
];
