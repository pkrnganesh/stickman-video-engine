import type { Episode, Item, Scene } from "../types";

const ch = (who: string, x: number, o: Partial<Extract<Item, { k: "char" }>> = {}): Item => ({ k: "char", who, x, ...o });
const pr = (p: any, x: number, y = 900, o: Record<string, any> = {}): Item => ({ k: "prop", p, x, y, ...o });
const lb = (text: string, x: number, y: number, o: Record<string, any> = {}): Item => ({ k: "label", text, x, y, ...o });
const sg = (text: string, x: number, y: number, o: Record<string, any> = {}): Item => ({ k: "sign", text, x, y, ...o });
const tx = (text: string, x: number, y: number, o: Record<string, any> = {}): Item => ({ k: "text", text, x, y, ...o });
const card = (t: string, text?: string): Scene => ({ t, card: text ?? t });
const chapter = (t: string, tag: string, title: string): Scene => ({ t, chapter: `${tag}|${title}` });

const G = "#76b900"; // Nvidia green
const JK = "#1b1c1f";
const SKIN = 1;

export const jensen: Episode = {
  id: "jensen",
  title: "The Life of Jensen Huang: From Cleaning Toilets to Building a $5 Trillion Company",
  cast: {
    jensen: { hair: "swept", hairColor: "#d3d6db", outfit: "leather", color: JK, skin: SKIN, grin: true },
    jmid: { hair: "side", hairColor: "#55575c", outfit: "leather", color: JK, skin: SKIN, grin: true },
    j93: { hair: "side", hairColor: "#1f1a17", outfit: "shirt", color: "#cfe0f2", glasses: true, skin: SKIN },
    jcollege: { hair: "bowl", hairColor: "#1f1a17", outfit: "sweater", color: "#e8a23a", skin: SKIN },
    jteen: { hair: "bowl", hairColor: "#1f1a17", outfit: "apron", color: "#c0392b", skin: SKIN },
    jkid: { hair: "bowl", hairColor: "#1f1a17", outfit: "tee", color: "#d9483b", kid: true, skin: SKIN },
    bro: { hair: "short", hairColor: "#1f1a17", outfit: "tee", color: "#3c6fb6", kid: true, skin: SKIN },
    bully: { hair: "kid", hairColor: "#6b4a2a", outfit: "tee", color: "#555", skin: 0 },
    lori: { hair: "long", hairColor: "#6a4a2a", outfit: "sweater", color: "#3fa35b", skin: 0 },
    chris: { hair: "bald", outfit: "sweater", color: "#7a5134", mustache: true, skin: 0 },
    curtis: { hair: "short", hairColor: "#7a5134", outfit: "shirt", color: "#e6d3a8", glasses: true, skin: 0 },
    sega: { hair: "gray", outfit: "suit", color: "#4f5664", tie: "#1f6fd1", mustache: true, skin: SKIN },
    banker: { hair: "slick", outfit: "suit", color: "#30343c", tie: "#7d1f2a", skin: 0 },
    analyst: { hair: "bald", glasses: true, outfit: "suit", color: "#2f3a2f", tie: "#d9483b", skin: 2 },
    research: { hair: "curly", outfit: "tee", color: "#3c6fb6", glasses: true, skin: 2 },
    kress: { hair: "bob", hairColor: "#d9b46a", outfit: "suit", color: "#2c3a57", tie: "#2c3a57", skin: 0 },
    jones: { hair: "gray", outfit: "suit", color: "#3a3f4b", tie: "#7d1f2a", skin: 0 },
    fan1: { hair: "kid", outfit: "tee", color: G, skin: 2 },
    fan2: { hair: "bob", hairColor: "#2a1d14", outfit: "tee", color: "#e58b3a", skin: 3 },
    worker: { hair: "short", outfit: "tee", color: "#3c6fb6", skin: 2 },
  },
  scenes: [
    // ================= COLD OPEN =================
    card("November 2026. One of the most valuable companies in the world lost the only boss it had ever had."),
    {
      t: "For thirty-three years, Jensen Huang ran Nvidia. Every keynote. Every big bet. Always in the same black leather jacket.",
      bg: "keynote", cam: "in",
      items: [ch("jensen", 960, { ex: "happy", pose: "present", talk: true, s: 2.3, y: 960 }), lb("33 YEARS", 1450, 200, { at: 0.3 })],
    },
    {
      t: "He turned a struggling graphics-chip startup into the first company ever worth five trillion dollars.",
      bg: "stockboard", cam: "in",
      items: [{ k: "counter", from: 0, to: 5, prefix: "$", suffix: " TRILLION", x: 960, y: 820, size: 110, tone: "green", at: 0.15 }],
    },
    {
      t: "And then, in one week, it was over. Or so everyone thought.",
      bg: "keynote", cam: { x: 960, y: 560, z: 1.3 },
      items: [pr("jacket", 960, 900, { s: 1.3 }), lb("RESIGNED", 1300, 300, { tone: "red", at: 0.45, size: 64 })],
    },
    card("But to understand why Nvidia could not let him go, you have to see where he started. Because it was not a boardroom."),
    { t: "It was a bathroom floor in rural Kentucky.", title: "From Cleaning Toilets to $5 Trillion" },

    // ================= CH1 =================
    chapter("Chapter one. The boy they sent away.", "CHAPTER 1", "The Boy They Sent Away"),
    {
      t: "Jensen Huang was born in Taiwan in 1963.",
      bg: "taiwan", cam: "right",
      items: [ch("jkid", 900, { ex: "happy" }), lb("TAIWAN, 1963", 960, 200, { at: 0.1, size: 54 })],
    },
    {
      t: "When he was five, his family moved to Thailand. A few years later, the country was getting unstable.",
      bg: "taiwan", cam: "in",
      items: [ch("jkid", 760, { ex: "worried" }), ch("bro", 1000, { ex: "worried" }), lb("THAILAND", 1400, 260, { at: 0.2, tone: "white" })],
    },
    {
      t: "So his parents made a hard decision. They sent him and his older brother to America, alone. Jensen was nine.",
      bg: "sky", cam: "left",
      items: [pr("plane", 1200, 500, { s: 1.2, at: 0.3, enter: "left" }), ch("jkid", 520, { ex: "sad", pose: "sad" }), ch("bro", 720, { ex: "worried" }), lb("AGE 9", 520, 330, { at: 0.6 })],
    },
    {
      t: "An uncle in Washington State looked for a good boarding school and picked one in Kentucky.",
      bg: "office", cam: "in",
      items: [ch("worker", 760, { ex: "smug", hold: { p: "paper", s: 1.1, a: { text: "SCHOOL" } } }), lb("KENTUCKY", 1300, 300, { at: 0.4 })],
    },
    {
      t: "There was just one problem. It wasn't a fancy prep school. It was a religious reform academy for troubled kids.",
      bg: "washroom", cam: "in",
      items: [ch("bully", 1300, { ex: "angry", pose: "hips", flip: true }), ch("jkid", 700, { ex: "shock", at: 0.15 }), lb("REFORM SCHOOL", 960, 220, { tone: "red", at: 0.45 })],
    },
    {
      t: "The youngest boy there got a job. Every single day, Jensen cleaned the toilets.",
      bg: "washroom", cam: { x: 820, y: 640, z: 1.25 },
      items: [pr("toilet", 1150, 900), pr("bucket", 520, 900, { s: 0.9 }), ch("jkid", 820, { ex: "sad", hold: { p: "mop", s: 0.7 } }), lb("EVERY DAY", 1150, 420, { at: 0.5, tone: "white" })],
    },
    {
      t: "He didn't quit. He didn't complain his way out. He got good at it.",
      bg: "washroom", cam: "in",
      items: [ch("jkid", 900, { ex: "smug", pose: "hips" }), pr("toilet", 1300, 900), lb("SPARKLING", 1300, 420, { at: 0.5 })],
    },
    {
      t: "He also found something he loved there. Table tennis.",
      bg: "office", cam: "in",
      items: [pr("pingpong", 960, 900), ch("jkid", 520, { ex: "happy", hold: { p: "paddle", s: 0.8 } }), ch("bro", 1400, { ex: "happy", hold: { p: "paddle", s: 0.8 }, flip: true })],
    },
    {
      t: "Later, his parents made it to America and settled in Oregon. Jensen skipped two grades and finished high school at sixteen.",
      bg: "street", cam: "in",
      items: [ch("jcollege", 820, { ex: "happy", pose: "cheer" }), lb("OREGON", 1300, 300, { at: 0.2 }), lb("GRADUATED AT 16", 1320, 430, { at: 0.55, tone: "green" })],
    },
    {
      t: "And at fifteen, he finished third in junior doubles at the U.S. table tennis open.",
      bg: "stage", cam: "in",
      items: [pr("podium", 960, 900, { a: { place: "3", h: 140, color: "#cd7f32" } }), ch("jcollege", 960, { y: 760, ex: "happy", hold: { p: "paddle", s: 0.8 } }), lb("U.S. OPEN · JUNIOR DOUBLES", 960, 220, { at: 0.3 })],
    },

    // ================= CH2 =================
    chapter("Chapter two. The night shift.", "CHAPTER 2", "The Night Shift"),
    {
      t: "His first real job? Denny's. The graveyard shift.",
      bg: "diner", cam: "in",
      items: [ch("jteen", 960, { ex: "neutral", hold: { p: "coffee", s: 0.8 } }), lb("AGE 15", 1350, 300, { at: 0.3 })],
    },
    {
      t: "He washed dishes. Then he bussed tables. Then he became a waiter.",
      bg: "diner", cam: "still",
      items: [pr("dishes", 500, 760, { s: 1.4, at: 0.02 }), ch("jteen", 960, { ex: "happy", hold: { p: "dishes", s: 0.5 }, at: 0.3 }), ch("jteen", 1420, { ex: "happy", pose: "present", at: 0.6, talk: true })],
    },
    {
      t: "He later said that job taught him humility, and how to handle stress when everything goes wrong at once.",
      bg: "diner", cam: { x: 960, y: 560, z: 1.25 },
      items: [ch("jteen", 960, { ex: "worried", hold: { p: "dishes", s: 0.5 } }), pr("coffee", 1250, 720, { at: 0.3 }), pr("coffee", 1350, 700, { at: 0.4 }), pr("coffee", 700, 710, { at: 0.5 })],
    },
    {
      t: "He studied electrical engineering at Oregon State, and graduated in 1984 with highest honors.",
      bg: "chalk", cam: "in",
      items: [ch("jcollege", 1480, { ex: "happy", pose: "point", flip: true }), tx("V = I × R", 820, 380, { size: 90, color: "#f4f1e6", font: "marker", at: 0.1 }), lb("1984", 820, 560, { at: 0.5 })],
    },
    {
      t: "His lab partner there was a student named Lori Mills. She later became his wife.",
      bg: "chalk", cam: "in",
      items: [ch("jcollege", 760, { ex: "happy" }), ch("lori", 1100, { ex: "happy", flip: true }), lb("LAB PARTNERS", 930, 280, { at: 0.4 })],
    },
    {
      t: "Then came Silicon Valley. He designed microprocessors at AMD, moved to a chip company called LSI Logic, and earned a master's degree from Stanford while working.",
      bg: "office", cam: "left",
      items: [ch("j93", 760, { ex: "think", pose: "think" }), pr("chip", 1300, 760, { s: 0.9, a: { label: "CPU" } }), lb("AMD → LSI LOGIC → STANFORD", 1100, 220, { at: 0.35, size: 40 })],
    },

    // ================= CH3 =================
    chapter("Chapter three. The booth.", "CHAPTER 3", "The Booth"),
    {
      t: "In 1993, Jensen turned thirty. He sat down with two engineer friends at, of all places, a Denny's in East San Jose.",
      bg: "diner", cam: "in",
      items: [ch("chris", 560, { ex: "happy" }), ch("j93", 960, { ex: "happy", talk: true }), ch("curtis", 1360, { ex: "happy", flip: true }), lb("1993", 960, 220, { at: 0.2 })],
    },
    {
      t: "Chris Malachowsky, Curtis Priem and Jensen shared one idea: computers were about to need a special chip just for graphics.",
      bg: "diner", cam: { x: 960, y: 560, z: 1.2 },
      items: [ch("chris", 600, { ex: "smug", pose: "point" }), ch("curtis", 1320, { ex: "smug", pose: "point", flip: true }), pr("bulb", 960, 520, { at: 0.4 })],
    },
    {
      t: "They sat in a booth, drank a lot of coffee, and planned a company.",
      bg: "diner", cam: "in",
      items: [ch("chris", 640, { ex: "think", pose: "think" }), ch("j93", 960, { ex: "think", pose: "think" }), ch("curtis", 1280, { ex: "think", pose: "think", flip: true }), pr("coffee", 820, 760, { at: 0.2 }), pr("coffee", 1100, 760, { at: 0.35 }), pr("coffee", 960, 740, { at: 0.5 })],
    },
    {
      t: "Starting money? Two hundred dollars each. Six hundred dollars in total.",
      bg: "diner", cam: "in",
      items: [{ k: "counter", from: 0, to: 600, prefix: "$", x: 960, y: 360, size: 140, tone: "yellow", at: 0.15 }, pr("bill", 960, 700, { s: 1.4, at: 0.5 })],
    },
    {
      t: "They named their files NV, for next version. Then they found the Latin word invidia. Envy. And Nvidia was born.",
      bg: "chalk", cam: "in",
      items: [tx("NV", 560, 420, { size: 140, color: "#f4f1e6", font: "marker", at: 0.05 }), tx("invidia = envy", 1060, 420, { size: 80, color: "#f4f1e6", font: "marker", at: 0.4 }), tx("NVIDIA", 960, 620, { size: 130, color: G, font: "marker", at: 0.75 })],
    },

    // ================= CH4 =================
    chapter("Chapter four. Thirty days to live.", "CHAPTER 4", "Thirty Days to Live"),
    {
      t: "Their first chip, the NV1, was ambitious. It drew 3D graphics with curved surfaces.",
      bg: "office", cam: "in",
      items: [pr("curves", 1250, 700, { s: 1.4 }), ch("j93", 640, { ex: "happy", pose: "present", talk: true }), lb("NV1", 1250, 300, { at: 0.3 })],
    },
    {
      t: "There was one problem. Microsoft's new standard for PC games used triangles, not curves.",
      bg: "office", cam: "in",
      items: [pr("triangles", 1250, 760, { s: 1.3 }), ch("j93", 640, { ex: "shock", pose: "up" }), lb("TRIANGLES WIN", 1250, 260, { tone: "red", at: 0.5 })],
    },
    {
      t: "Nvidia had built the wrong chip. And its biggest customer, the video game company Sega, was paying for the next one.",
      bg: "boardroom", cam: "in",
      items: [ch("sega", 1300, { ex: "neutral", flip: true }), ch("j93", 700, { ex: "worried" }), pr("table", 960, 960, { a: { w: 1300 } }), lb("SEGA", 1300, 330, { at: 0.4 })],
    },
    {
      t: "So Jensen flew to Japan and did something almost nobody does. He told his biggest customer to hire someone else.",
      bg: "sky", cam: "left",
      items: [pr("plane", 1100, 520, { s: 1.1, enter: "left" }), lb("JAPAN", 1500, 220, { at: 0.5 })],
    },
    {
      t: "And Sega, instead of walking away, invested five million dollars into Nvidia anyway.",
      bg: "boardroom", cam: { x: 960, y: 560, z: 1.2 },
      items: [ch("sega", 1300, { ex: "happy", pose: "present", flip: true }), ch("j93", 640, { ex: "shock" }), pr("money", 960, 900, { a: { rows: 3, cols: 3 }, at: 0.4 }), lb("$5 MILLION", 960, 300, { tone: "green", at: 0.5 })],
    },
    {
      t: "That money kept the lights on. Barely. Nvidia still had to let many of its people go.",
      bg: "officeNight", cam: "still",
      items: [ch("worker", 760, { ex: "sad", pose: "hold", hold: { p: "box", s: 0.45, a: { open: true } } }), ch("j93", 1180, { ex: "sad", pose: "sad" })],
    },
    {
      t: "By 1997, the company was down to about one month of payroll. Jensen's line became a company motto: we are thirty days from going out of business.",
      bg: "officeNight", cam: "in",
      items: [pr("calendar", 760, 600, { s: 1.4, a: { text: "30", sub: "DAYS LEFT" } }), ch("j93", 1250, { ex: "worried", pose: "think", flip: true })],
    },
    {
      t: "Then they shipped the RIVA 128. It was fast, it used triangles, and it sold. Nvidia survived.",
      bg: "office", cam: "in",
      items: [pr("chip", 900, 780, { s: 1.1, a: { label: "RIVA 128", glow: 1 } }), ch("j93", 1450, { ex: "happy", pose: "cheer", flip: true }), pr("moneyFly", 900, 900, { a: { dir: "in", n: 7 }, at: 0.5 })],
    },
    {
      t: "In 1999, Nvidia went public. That same year it launched the GeForce 256, and called it the world's first GPU.",
      bg: "stockboard", cam: "in",
      items: [pr("gpu", 960, 860, { s: 1.4, a: { label: "GEFORCE 256" } }), lb("IPO · 1999", 960, 300, { at: 0.2, tone: "green", size: 60 })],
    },
    {
      t: "Gamers loved it. Nvidia became the king of PC graphics.",
      bg: "living", cam: "in",
      items: [pr("couch", 960, 920), pr("gameTV", 960, 640, { s: 1.1 }), ch("fan1", 760, { y: 880, ex: "happy", pose: "cheer" }), ch("fan2", 1160, { y: 880, ex: "happy", pose: "cheer" }), pr("crown", 960, 330, { s: 0.6, at: 0.5, enter: "drop" })],
    },

    // ================= CH5 =================
    chapter("Chapter five. The bet nobody wanted.", "CHAPTER 5", "The Bet Nobody Wanted"),
    {
      t: "In 2006, Jensen made a bet that looked crazy. It was called CUDA.",
      bg: "keynote", cam: "in",
      items: [ch("jmid", 960, { ex: "happy", pose: "present", talk: true }), lb("CUDA · 2006", 1420, 220, { at: 0.3 })],
    },
    {
      t: "The idea: let programmers use graphics chips for any kind of heavy math, not just games.",
      bg: "chalk", cam: "in",
      items: [pr("chip", 600, 760, { s: 0.9 }), pr("arrow", 820, 600, { a: { len: 220, color: G } }), tx("SCIENCE · PHYSICS · MATH", 1300, 520, { size: 52, color: "#f4f1e6", font: "marker", at: 0.4 })],
    },
    {
      t: "It cost a fortune. Every chip had to carry extra hardware that most customers didn't use.",
      bg: "boardroom", cam: "in",
      items: [ch("analyst", 600, { ex: "angry", pose: "point", talk: true }), ch("jmid", 1300, { ex: "smug", flip: true }), lb("COSTS ↑", 960, 300, { tone: "red", at: 0.4 })],
    },
    {
      t: "Wall Street hated it. For years, the stock went nowhere. Some investors saw CUDA as an expensive distraction.",
      bg: "stockboard", cam: "in",
      items: [{ k: "chart", pts: [0.5, 0.6, 0.35, 0.2, 0.3, 0.25, 0.35], x: 420, y: 860, w: 1000, h: 300, color: "#d9483b" }, ch("analyst", 1550, { ex: "smug", pose: "shrug", flip: true })],
    },
    {
      t: "He didn't stop. He kept paying for CUDA for six years, waiting for the world to need it.",
      bg: "officeNight", cam: "in",
      items: [ch("jmid", 900, { ex: "think", pose: "think" }), pr("calendar", 1400, 560, { a: { text: "2012", sub: "STILL WAITING" }, at: 0.3 })],
    },
    {
      t: "2012. A team of university researchers trained a neural network called AlexNet to recognize images.",
      bg: "chalk", cam: "in",
      items: [ch("research", 1450, { ex: "happy", pose: "point", flip: true }), tx("AlexNet", 820, 400, { size: 110, color: "#f4f1e6", font: "marker", at: 0.1 })],
    },
    {
      t: "It crushed the competition. And it was trained on two Nvidia gaming cards.",
      bg: "office", cam: "in",
      items: [pr("gpu", 720, 820, { s: 0.9, a: { label: "GPU #1" } }), pr("gpu", 1250, 820, { s: 0.9, a: { label: "GPU #2" } }), lb("AI BOOM BEGINS", 960, 260, { tone: "green", at: 0.5 })],
    },
    {
      t: "Suddenly, every AI lab on Earth wanted Nvidia chips. The expensive distraction had become the future.",
      bg: "datacenter", cam: "in",
      items: [ch("jmid", 960, { ex: "happy", pose: "cheer", s: 1.7 })],
    },
    {
      t: "In 2016, Jensen personally delivered the first DGX-1 AI supercomputer to a small lab in San Francisco called OpenAI.",
      bg: "office", cam: "in",
      items: [pr("dgx", 960, 900, { s: 1.1 }), ch("jmid", 560, { ex: "happy", pose: "present", talk: true }), ch("research", 1400, { ex: "shock", flip: true }), lb("OPENAI · 2016", 960, 280, { at: 0.4 })],
    },

    // ================= CH6 =================
    chapter("Chapter six. The jacket and the trillions.", "CHAPTER 6", "The Jacket and the Trillions"),
    {
      t: "Six years later, OpenAI released ChatGPT. And the whole world wanted to build AI.",
      bg: "datacenter", cam: "in",
      items: [pr("phone", 960, 900, { s: 1.4, a: { text: "ChatGPT", sub: "AI" } })],
    },
    {
      t: "Almost all of it ran on Nvidia chips. Data centers were buying them faster than Nvidia could make them.",
      bg: "datacenter", cam: "left",
      items: [pr("rack", 600, 900), pr("rack", 820, 900), pr("rack", 1040, 900), pr("rack", 1260, 900), lb("SOLD OUT", 960, 260, { tone: "green", at: 0.4 })],
    },
    {
      t: "In 2023, Nvidia passed one trillion dollars in value. In 2024, three trillion. For a moment, it was the most valuable company on the planet.",
      bg: "stockboard", cam: "in",
      items: [{ k: "chart", pts: [0.05, 0.1, 0.3, 0.5, 0.7], x: 420, y: 860, w: 1000, h: 400, color: G }, lb("$1T · 2023", 600, 320, { tone: "green", at: 0.3 }), lb("$3T · 2024", 1300, 220, { tone: "green", at: 0.6 })],
    },
    {
      t: "Then it became the first company ever to reach four trillion. And then, in October 2025, five.",
      bg: "stockboard", cam: "in",
      items: [{ k: "counter", from: 3, to: 5, prefix: "$", suffix: " TRILLION", x: 960, y: 820, size: 120, tone: "green", at: 0.1 }],
    },
    {
      t: "Jensen became one of the richest people alive. Forbes puts his fortune at around one hundred and forty billion dollars.",
      bg: "keynote", cam: "in",
      items: [ch("jensen", 960, { ex: "happy", pose: "cheer", s: 2.3, y: 960 }), pr("moneyFly", 960, 900, { a: { dir: "in", n: 10 } })],
    },
    {
      t: "But he never really changed. Same leather jacket. Nvidia's logo tattooed on his arm, from when the stock first hit one hundred dollars.",
      bg: "keynote", cam: { x: 960, y: 520, z: 1.3 },
      items: [ch("jensen", 960, { ex: "smug", pose: "wave", talk: true, s: 2.3, y: 960 }), lb("$100 TATTOO", 1350, 300, { at: 0.5 })],
    },
    {
      t: "And a famously flat company. Around sixty people reported directly to him. No layers. No number two.",
      bg: "boardroom", cam: "out",
      items: [ch("jensen", 960, { ex: "happy", pose: "present", talk: true }), ...[300, 450, 600, 1320, 1470, 1620].map((x, i) => ch(["worker", "fan2", "research", "analyst", "fan1", "kress"][i], x, { ex: "neutral" as const, s: 1.1 })), lb("~60 DIRECT REPORTS", 960, 250, { at: 0.4 })],
    },

    // ================= CH7 =================
    chapter("Chapter seven. The fall, and the return.", "CHAPTER 7", "The Fall and the Return"),
    {
      t: "On November 8th, 2026, Jensen sent an email to every Nvidia employee.",
      bg: "officeNight", cam: "in",
      items: [ch("jensen", 960, { ex: "sad", pose: "sad" }), pr("phone", 1400, 900, { s: 1.1, a: { text: "TO: ALL NVIDIA", sub: "EMAIL" }, at: 0.3 })],
    },
    {
      t: "In it, he admitted, in his own words: I was unfaithful to my wife. He wrote that there was no excuse, and that he took full responsibility.",
      bg: "black", cam: "still",
      items: [tx("“I was unfaithful to my wife.”", 960, 500, { size: 80, color: "#fff", at: 0.2, enter: "fade" }), tx("— Jensen Huang, email to employees, Nov 8, 2026", 960, 610, { size: 40, color: "#f6d23f", at: 0.45, enter: "fade" })],
    },
    {
      t: "Nvidia's board started an independent investigation. Four days later, he was gone.",
      bg: "boardroom", cam: "in",
      items: [pr("chair", 960, 900), pr("desk", 960, 960, { a: { nameplate: "CEO" } }), ch("jensen", 1400, { ex: "sad", flip: true, walk: [1400, 2200, 0.9] }), lb("NOV 12", 560, 300, { tone: "red", at: 0.4 })],
    },
    {
      t: "He resigned as chief executive, as president, and from the board, effective immediately.",
      bg: "keynote", cam: { x: 960, y: 560, z: 1.25 },
      items: [pr("jacket", 960, 900, { s: 1.4 }), lb("CEO · PRESIDENT · BOARD", 960, 250, { tone: "red", at: 0.3 })],
    },
    {
      t: "His chief financial officer, Colette Kress, stepped in as interim CEO. And Nvidia named its first ever board chair.",
      bg: "boardroom", cam: "in",
      items: [ch("kress", 760, { ex: "neutral", pose: "hips" }), ch("jones", 1180, { ex: "neutral" }), lb("INTERIM CEO", 760, 300, { at: 0.3 }), lb("BOARD CHAIR", 1180, 420, { at: 0.55, tone: "white" })],
    },
    {
      t: "Some investors and fans wanted him back. A petition gathered well over a hundred thousand signatures. But on November 17th, the board said it did not plan to bring him back.",
      bg: "street", cam: "in",
      items: [ch("fan1", 600, { ex: "angry", pose: "up" }), ch("fan2", 840, { ex: "angry", pose: "cheer" }), pr("phone", 1300, 900, { s: 1.2, a: { text: "PETITION", sub: "176K+" }, at: 0.3 })],
    },
    card("Then, six days later, the board changed its mind."),
    {
      t: "On November 23rd, in a unanimous vote, Nvidia's board reinstated Jensen Huang as president, chief executive, and board director.",
      bg: "keynote", cam: "in",
      items: [pr("jacket", 1450, 900, { s: 1.1 }), ch("jensen", 300, { ex: "happy", walk: [300, 860, 0.5], s: 2.1, y: 960, exAt: [0.55, "happy"] }), lb("NOV 23 · REINSTATED", 1300, 230, { tone: "green", at: 0.45 })],
    },
    {
      t: "Eleven days after he left, he was back.",
      bg: "keynote", cam: { x: 960, y: 560, z: 1.3 },
      items: [ch("jensen", 960, { ex: "happy", pose: "up", s: 2.3, y: 960 }), lb("11 DAYS", 1450, 250, { at: 0.3, size: 64 })],
    },
    {
      t: "The board says its independent investigation will continue to its conclusion. And some investors and governance experts have questioned the decision.",
      bg: "boardroom", cam: "in",
      items: [ch("jones", 700, { ex: "neutral", pose: "present", talk: true }), ch("analyst", 1250, { ex: "worried", pose: "think", at: 0.5 }), lb("INVESTIGATION CONTINUES", 960, 260, { tone: "white", at: 0.3 })],
    },
    card("Nobody knows how this story ends. But we know how it started."),
    {
      t: "A nine-year-old on a bathroom floor in Kentucky. A teenager washing dishes on the night shift. Three engineers and six hundred dollars in a diner booth.",
      bg: "diner", cam: "out",
      items: [ch("jkid", 520, { ex: "neutral", hold: { p: "mop", s: 0.6 } }), ch("jteen", 960, { ex: "neutral", hold: { p: "dishes", s: 0.5 } }), ch("j93", 1400, { ex: "happy" })],
    },
    {
      t: "He built a company that survived because he refused to quit when quitting made sense.",
      bg: "keynote", cam: "in",
      items: [ch("jensen", 960, { ex: "neutral", s: 2.3, y: 960 })],
    },
    card("Now the question is whether he can win back the trust of the company he refused to let die."),
    {
      t: "Was the board right to bring him back? Tell us in the comments. And subscribe. Tomorrow, another founder story you won't believe.",
      bg: "keynote", cam: "still",
      items: [ch("jensen", 520, { ex: "happy", pose: "wave", s: 2.0, y: 960 }), pr("screen", 1250, 760, { a: { w: 760, h: 430, dark: true }, at: 0.3 }), tx("WATCH NEXT", 1250, 300, { size: 54, font: "marker", color: G, at: 0.35 })],
    },
  ],
};
