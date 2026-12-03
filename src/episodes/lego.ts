import type { Episode, Item, Scene } from "../types";

// ---- shorthand builders -------------------------------------------------
const ch = (who: string, x: number, o: Partial<Extract<Item, { k: "char" }>> = {}): Item => ({ k: "char", who, x, ...o });
const pr = (p: any, x: number, y = 900, o: Record<string, any> = {}): Item => ({ k: "prop", p, x, y, ...o });
const lb = (text: string, x: number, y: number, o: Record<string, any> = {}): Item => ({ k: "label", text, x, y, ...o });
const sg = (text: string, x: number, y: number, o: Record<string, any> = {}): Item => ({ k: "sign", text, x, y, ...o });
const card = (t: string, text?: string): Scene => ({ t, card: text ?? t });
const chapter = (t: string, tag: string, title: string): Scene => ({ t, chapter: `${tag}|${title}` });

const RED = "#d8322b", BLUE = "#1f6fd1", YEL = "#f4c51f", GRN = "#2f9e4f";

export const lego: Episode = {
  id: "lego",
  title: "How LEGO Went From Almost Bankrupt to the World's Biggest Toy Company",
  cast: {
    ole: { hair: "gray", mustache: true, outfit: "apron", color: "#7a5134" },
    godt: { hair: "side", outfit: "suit", color: "#5b4636", tie: "#2c3a57" },
    kjeld: { hair: "slick", hairColor: "#b8925a", glasses: true, outfit: "suit", color: "#4f5664", tie: BLUE },
    jorgen: { hair: "short", glasses: true, outfit: "suit", color: "#2c3a57", tie: RED },
    kid1: { hair: "kid", outfit: "tee", color: GRN, kid: true, skin: 2 },
    kid2: { hair: "bob", hairColor: "#5a3a22", outfit: "dress", color: YEL, kid: true, skin: 0 },
    kid3: { hair: "curly", outfit: "tee", color: RED, kid: true, skin: 3 },
    banker: { hair: "bald", mustache: true, outfit: "suit", color: "#30343c", tie: "#7d1f2a", skin: 1 },
    board1: { hair: "gray", outfit: "suit", color: "#3a3f4b", tie: "#7d1f2a" },
    board2: { hair: "bob", hairColor: "#2a1d14", outfit: "suit", color: "#5a3e5e", tie: YEL, skin: 2 },
    board3: { hair: "bald", glasses: true, outfit: "suit", color: "#2f3a2f", tie: BLUE },
    designer: { hair: "bun", hairColor: "#7a3b2a", glasses: true, outfit: "sweater", color: "#7b5ea7" },
    designer2: { hair: "curly", outfit: "tee", color: "#e58b3a", skin: 2 },
    shop: { hair: "short", mustache: true, outfit: "apron", color: RED, skin: 1 },
    fan: { hair: "short", glasses: true, outfit: "sweater", color: "#3f7f74", skin: 3 },
    research: { hair: "bob", hairColor: "#c98a3a", outfit: "lab", color: "#f2f2f2", glasses: true },
    worker: { hair: "short", outfit: "tee", color: BLUE, skin: 2 },
    critic: { hair: "slick", outfit: "suit", color: "#6b2d2d", tie: "#222" },
  },
  scenes: [
    // ================= COLD OPEN =================
    card("In 2004, the most famous toy company on Earth was running out of time."),
    {
      t: "In just one year, its sales had collapsed by more than a quarter.",
      bg: "chalk", cam: "in",
      items: [
        { k: "chart", pts: [0.75, 0.82, 0.78, 0.86, 0.3], x: 420, y: 680, w: 1000, h: 480, chalk: true, at: 0.05 },
        lb("SALES  -26%", 1420, 230, { tone: "red", at: 0.6, size: 56 }),
      ],
    },
    {
      t: "It lost one point four billion Danish kroner. The next year, it lost even more.",
      bg: "office", cam: "in",
      items: [
        ch("kjeld", 760, { ex: "worried", pose: "sad" }),
        pr("moneyFly", 1250, 800, { a: { dir: "away" } }),
        lb("2003: -1.4 BILLION kr", 1250, 180, { tone: "red", at: 0.1 }),
        lb("2004: EVEN WORSE", 1290, 290, { tone: "red", at: 0.55, rot: 3 }),
      ],
    },
    {
      t: "The family that had owned it for seventy years was out of ideas.",
      bg: "boardroom", cam: "still",
      items: [
        ch("board1", 560, { ex: "worried" }), ch("kjeld", 860, { ex: "sad", pose: "sad" }), ch("board2", 1160, { ex: "worried" }), ch("board3", 1440, { ex: "sad" }),
        pr("table", 960, 960, { a: { w: 1400 } }),
        lb("70 YEARS", 960, 330, { at: 0.3 }),
      ],
    },
    {
      t: "So they handed the keys to a thirty-five-year-old who had never designed a toy in his life.",
      bg: "boardroom", cam: { x: 1100, y: 600, z: 1.25 },
      items: [
        ch("kjeld", 700, { pose: [{ at: 0, p: "stand" }, { at: 0.25, p: "point" }], hold: undefined }),
        pr("key", 870, 690, { at: 0.25, s: 0.9 }),
        ch("jorgen", 1180, { ex: "shock", walk: [1500, 1180, 0.25] }),
        lb("AGE 35", 1240, 380, { at: 0.55 }),
      ],
    },
    {
      t: "Ten years later, that company was bigger than the maker of Barbie.",
      bg: "stage", cam: "in",
      items: [
        pr("podium", 960, 900, { a: { place: "1", h: 240 } }),
        pr("podium", 680, 900, { a: { place: "2", h: 160, color: "#c9ced6" } }),
        ch("jorgen", 960, { y: 660, ex: "happy", pose: "cheer", at: 0.15, enter: "drop" }),
        ch("critic", 680, { y: 740, ex: "shock" }),
        lb("WORLD'S #1 TOYMAKER", 960, 170, { at: 0.5, size: 54 }),
      ],
    },
    {
      t: "Today it brings in more money than ever. More than ten billion dollars a year.",
      bg: "sky", cam: "in",
      items: [
        pr("money", 960, 900, { a: { rows: 5, cols: 4 } }),
        pr("moneyFly", 960, 640, { a: { dir: "in", n: 10 } }),
        { k: "counter", from: 0, to: 10.8, dec: 1, prefix: "$", suffix: " BILLION / YEAR", x: 960, y: 220, at: 0.2, size: 80, tone: "yellow" },
      ],
    },
    card("And the strange part? It got there by doing less, not more."),
    { t: "This is how LEGO rebuilt itself, brick by brick.", title: "How LEGO Rebuilt Itself, Brick by Brick" },

    // ================= CH1: THE CARPENTER =================
    chapter("It starts with a carpenter.", "CHAPTER 1", "The Carpenter"),
    {
      t: "1932. A tiny Danish village called Billund.",
      bg: "village", cam: "right",
      items: [lb("BILLUND, DENMARK", 960, 200, { at: 0.1, size: 56 }), pr("calendar", 1600, 640, { a: { text: "1932" }, at: 0.35 })],
    },
    {
      t: "Ole Kirk Christiansen is a carpenter. He builds houses, furniture, and ladders.",
      bg: "workshop", cam: "in",
      items: [pr("bench", 1250, 900), pr("ladder", 420, 900, { rot: -8 }), ch("ole", 800, { ex: "happy", talk: true, hold: { p: "hammer", s: 0.6 } })],
    },
    {
      t: "Then the Great Depression hits. Nobody can afford new furniture.",
      bg: "workshop", cam: "in",
      items: [pr("bench", 1250, 900), ch("ole", 800, { ex: "sad", pose: "sad" }), lb("THE GREAT DEPRESSION", 960, 220, { tone: "red", at: 0.1 }), lb("ORDERS: 0", 1260, 640, { at: 0.5, tone: "white" })],
    },
    {
      t: "So Ole does something odd. He starts making toys out of leftover wood.",
      bg: "workshop", cam: { x: 900, y: 620, z: 1.2 },
      items: [pr("bench", 1250, 900), ch("ole", 800, { ex: "think", pose: [{ at: 0, p: "think" }, { at: 0.5, p: "hold" }], exAt: [0.5, "happy"], hold: undefined }), pr("duck", 1250, 730, { at: 0.5, s: 0.9 })],
    },
    {
      t: "Yo-yos. Little trucks. A wooden duck you pull along on a string.",
      bg: "workshop", cam: "still",
      items: [pr("bench", 960, 900, { a: { w: 1300 } }), pr("yoyo", 560, 730, { at: 0.05 }), pr("truck", 960, 730, { at: 0.3 }), pr("duck", 1380, 730, { at: 0.6 })],
    },
    {
      t: "A couple of years later he names the business after two Danish words: leg godt. Play well.",
      bg: "workshop", cam: "in",
      items: [ch("ole", 560, { pose: "point", talk: true, ex: "happy" }), sg("LEG GODT", 1150, 330, { at: 0.2, size: 70, sub: "= \"play well\"" }), lb("LEGO", 1150, 600, { at: 0.65, tone: "red", size: 90, rot: -3 })],
    },
    {
      t: "And he paints one motto on the workshop wall: only the best is good enough.",
      bg: "workshop", cam: { x: 960, y: 380, z: 1.25 },
      items: [sg("ONLY THE BEST\nIS GOOD ENOUGH", 960, 360, { at: 0.15, size: 64 }), ch("ole", 400, { ex: "smug", pose: "present" })],
    },
    {
      t: "He meant it. The family story goes that his son once saved money by giving a batch of ducks two coats of varnish instead of three.",
      bg: "workshop", cam: "in",
      items: [pr("bench", 1100, 900), ch("godt", 760, { ex: "smug", hold: { p: "duck", s: 0.4 } }), lb("2 COATS", 1150, 640, { at: 0.55, tone: "red" }), lb("(SHOULD BE 3)", 1160, 740, { at: 0.75, tone: "white", size: 34 })],
    },
    {
      t: "\"Go back to the station. Bring the ducks back. And do it properly.\"",
      bg: "workshop", cam: { x: 820, y: 560, z: 1.3 },
      items: [ch("ole", 620, { ex: "angry", pose: "point", talk: true }), ch("godt", 1060, { ex: "worried", flip: true })],
    },
    {
      t: "That stubbornness about quality would save the company again and again.",
      bg: "workshop", cam: "out",
      items: [ch("godt", 760, { ex: "neutral", pose: "hold", walk: [1500, 860, 0.6], hold: { p: "box", s: 0.45, a: { text: "DUCKS" } } }), pr("bench", 1250, 900)],
    },

    // ================= FIRE & PLASTIC =================
    {
      t: "In 1942, the factory burns to the ground.",
      bg: "workshop", cam: "in",
      items: [pr("fire", 760, 900), pr("fire", 1220, 900, { s: 0.8 }), pr("fire", 1600, 900, { s: 0.6 }), lb("1942", 360, 220, { tone: "red", size: 70 })],
    },
    {
      t: "Ole rebuilds it from scratch.",
      bg: "workshop", cam: "still",
      items: [ch("ole", 960, { ex: "angry", hold: { p: "hammer", s: 0.6 }, pose: [{ at: 0, p: "hold" }, { at: 0.4, p: "pointUp" }] }), pr("ladder", 560, 900), pr("box", 1350, 900, { a: { text: "WOOD" }, at: 0.3 })],
    },
    {
      t: "And after the war, he makes a bet that most toymakers think is crazy.",
      bg: "factory", cam: "in",
      items: [ch("ole", 760, { ex: "smug", talk: true }), ch("shop", 1200, { ex: "shock", flip: true }), lb("1947", 960, 220)],
    },
    {
      t: "He buys a plastic injection-molding machine. A very expensive one.",
      bg: "factory", cam: { x: 1100, y: 620, z: 1.15 },
      items: [pr("machine", 1150, 900), ch("ole", 600, { ex: "happy", pose: "present" }), lb("VERY EXPENSIVE", 1150, 280, { tone: "red", at: 0.5 })],
    },
    {
      t: "Shop owners hate it. Plastic toys are cheap junk, they say. They'll never replace wood.",
      bg: "shop", cam: "in",
      items: [ch("shop", 700, { ex: "angry", pose: "hips", talk: true }), ch("critic", 1180, { ex: "smug", pose: "shrug" }), pr("brick", 960, 900, { s: 0.4, a: { color: RED }, at: 0.3 }), lb("\"JUNK\"", 960, 260, { at: 0.5, tone: "white" })],
    },
    {
      t: "For years, the plastic bricks barely sell. They don't even hold together very well.",
      bg: "warehouse", cam: "left",
      items: [pr("brickPile", 700, 900, { a: { n: 20 } }), ch("godt", 1150, { ex: "worried", pose: "shrug" }), lb("UNSOLD", 700, 520, { at: 0.3, tone: "red" })],
    },
    {
      t: "Then Ole's son Godtfred fixes it. He adds hollow tubes to the inside of the brick.",
      bg: "chalk", cam: "in",
      items: [pr("brick", 820, 640, { s: 1.6, a: { color: RED } }), lb("+ TUBES INSIDE", 1340, 320, { at: 0.35 }), ch("godt", 1440, { ex: "happy", pose: "point", flip: true, at: 0.1, enter: "right" })],
    },
    {
      t: "Now the bricks click together, and they stay together.",
      bg: "paper", cam: { x: 960, y: 560, z: 1.2 },
      items: [pr("brick", 960, 820, { s: 1.2, a: { color: BLUE } }), pr("brick", 960, 680, { s: 1.2, a: { color: RED }, at: 0.3, enter: "drop" }), lb("CLICK!", 1340, 420, { at: 0.42, size: 70 })],
    },
    {
      t: "January 1958. Patent filed.",
      bg: "office", cam: "in",
      items: [pr("calendar", 760, 560, { a: { text: "28", sub: "JAN 1958" }, s: 1.3 }), pr("paper", 1160, 600, { s: 2.4, a: { text: "PATENT" }, at: 0.35, enter: "drop" })],
    },
    {
      t: "That brick is basically unchanged today. A brick made in 1958 still clicks onto one made this morning.",
      bg: "paper", cam: "in",
      items: [pr("brick", 700, 760, { s: 1.1, a: { color: YEL, worn: true } }), lb("1958", 700, 380), pr("brick", 1220, 760, { s: 1.1, a: { color: YEL } }), lb("TODAY", 1220, 380, { at: 0.3 }), pr("arrow", 840, 600, { a: { len: 260, color: GRN }, at: 0.55 })],
    },
    {
      t: "And there's a little math trick hidden inside it.",
      bg: "chalk", cam: "in",
      items: [ch("research", 1500, { ex: "smug", pose: "point", flip: true }), { k: "text", text: "2x4 + 2x4 + 2x4 ...", x: 860, y: 420, size: 70, color: "#f4f1e6", at: 0.2 }],
    },
    {
      t: "Six of the classic two-by-four bricks can be snapped together in more than 915 million different ways.",
      bg: "chalk", cam: { x: 900, y: 450, z: 1.15 },
      items: [{ k: "counter", from: 0, to: 915103765, x: 900, y: 420, size: 100, tone: "chalk", at: 0.1 }, { k: "text", text: "ways to combine six bricks", x: 900, y: 560, size: 54, color: "#f4f1e6", at: 0.4 }],
    },
    {
      t: "Ole died that same year. He never saw what his little brick would become.",
      bg: "workshop", cam: { x: 960, y: 520, z: 1.25 },
      items: [pr("frame", 960, 650, { a: { who: "ole", ex: "happy" }, s: 1.4 }), lb("1891 - 1958", 960, 760, { tone: "white", at: 0.3 })],
    },

    // ================= CH2: TOO BIG TO FAIL =================
    chapter("For the next forty years, LEGO couldn't stop winning.", "CHAPTER 2", "Too Big to Fail"),
    {
      t: "Little yellow people in 1978. Space sets. Castles. Pirates.",
      bg: "paper", cam: "still",
      items: [pr("minifig", 420, 900, { at: 0.02, s: 1.7 }), pr("rocket", 960, 900, { at: 0.25, s: 1.6 }), pr("castle", 1500, 900, { at: 0.5, s: 1.4 }), lb("1978", 420, 380, { at: 0.05, size: 60 })],
    },
    {
      t: "Every Christmas, kids around the world were begging for the same thing.",
      bg: "street", cam: "in",
      items: [ch("kid1", 820, { ex: "happy", pose: "up" }), ch("kid2", 1000, { ex: "happy", pose: "cheer" }), ch("kid3", 1180, { ex: "happy", pose: "up" }), sg("NEW LEGO SETS!", 1200, 520, { size: 40 })],
    },
    {
      t: "But in the 1990s, two things started going wrong at the same time.",
      bg: "office", cam: "in",
      items: [ch("kjeld", 960, { ex: "worried", pose: "shrug" }), lb("PROBLEM #1", 520, 300, { tone: "red", at: 0.35 }), lb("PROBLEM #2", 1400, 300, { tone: "red", at: 0.6, rot: 4 })],
    },
    {
      t: "First, the original patents had expired. Now anyone could make a brick that fits a LEGO brick.",
      bg: "factory", cam: "in",
      items: [pr("paper", 560, 620, { s: 2.2, a: { text: "EXPIRED" } }), pr("machine", 1250, 900, { a: { label: "COPYCAT" } }), lb("PATENT", 560, 330)],
    },
    {
      t: "Cheaper copies started filling the shelves.",
      bg: "shop", cam: { x: 960, y: 640, z: 1.2 },
      items: [pr("clone", 640, 860, { at: 0.05 }), pr("clone", 960, 860, { at: 0.2 }), pr("clone", 1280, 860, { at: 0.35 }), ch("shop", 1600, { ex: "smug", pose: "present", flip: true })],
    },
    {
      t: "Second, kids found something more exciting than bricks.",
      bg: "living", cam: "in",
      items: [pr("couch", 960, 920), pr("brickPile", 1550, 960, { a: { n: 8 } }), ch("kid1", 960, { y: 880, ex: "shock", hold: { p: "controller", s: 0.9 } })],
    },
    {
      t: "Video games.",
      bg: "living", cam: { x: 960, y: 640, z: 1.35 },
      items: [pr("gameTV", 960, 760, { s: 1.4 }), ch("kid1", 1450, { ex: "happy", hold: { p: "controller", s: 0.9 }, flip: true })],
    },
    {
      t: "LEGO panicked. And when a company panics, it usually does the worst thing possible.",
      bg: "boardroom", cam: "in",
      items: [ch("board1", 560, { ex: "shock", pose: "up" }), ch("kjeld", 960, { ex: "worried", pose: "shrug", talk: true }), ch("board2", 1360, { ex: "shock", pose: "up" }), pr("table", 960, 960, { a: { w: 1400 } })],
    },
    card("It tries to be everything at once."),
    {
      t: "LEGO clothes. LEGO watches. LEGO video games.",
      bg: "paper", cam: "still",
      items: [ch("kjeld", 960, { ex: "happy", pose: "present", talk: true }), pr("shirt", 420, 780, { at: 0.05, s: 1.5 }), pr("watch", 700, 560, { at: 0.35, s: 1.4 }), pr("gameTV", 1450, 820, { at: 0.65, s: 1.3 })],
    },
    {
      t: "Theme parks. A TV show. Even action figures that barely needed building.",
      bg: "paper", cam: "out",
      items: [pr("ferris", 420, 900, { s: 1.35, at: 0.02 }), pr("tvShow", 960, 900, { at: 0.35, s: 1.5, a: { text: "TV SHOW" } }), pr("actionFig", 1500, 900, { at: 0.65, s: 1.5 })],
    },
    {
      t: "Inside the company, designers were rewarded for being creative, not for making money.",
      bg: "office", cam: "in",
      items: [ch("designer", 640, { ex: "happy", pose: "up" }), ch("designer2", 1020, { ex: "happy", pose: "cheer" }), pr("trophy", 1420, 900, { a: { text: "NEW!" }, s: 0.9 }), lb("PROFIT?", 1420, 340, { tone: "white", at: 0.6, rot: 6 })],
    },
    {
      t: "So they invented thousands of brand-new pieces. Special parts that fit just one set.",
      bg: "warehouse", cam: "in",
      items: [pr("shelf", 700, 880, { a: { w: 700 } }), ch("designer", 1350, { ex: "happy", hold: { p: "brick", s: 0.3, a: { color: "#e58bb0", studs: 1, w: 70 } } })],
    },
    {
      t: "By the early 2000s, LEGO was making around twelve thousand nine hundred different components.",
      bg: "warehouse", cam: "out",
      items: [pr("shelf", 480, 880, { a: { w: 640 } }), pr("shelf", 1440, 880, { a: { w: 640 } }), { k: "counter", from: 0, to: 12900, x: 960, y: 200, size: 96, tone: "yellow", at: 0.2, suffix: " PIECES" }],
    },
    {
      t: "Each one needed its own mold, its own storage, its own spot in a warehouse.",
      bg: "warehouse", cam: "left",
      items: [pr("box", 520, 900, { a: { text: "MOLD #4,512", w: 340, h: 200 }, at: 0.05 }), pr("box", 960, 900, { a: { text: "MOLD #8,903", w: 340, h: 200 }, at: 0.3 }), pr("box", 1400, 900, { a: { text: "MOLD #12,877", w: 340, h: 200 }, at: 0.55 })],
    },
    {
      t: "And here's the scary part: nobody could say which products actually made money.",
      bg: "chalk", cam: "in",
      items: [ch("board3", 1460, { ex: "worried", pose: "shrug" }), { k: "text", text: "PROFIT = ???", x: 820, y: 460, size: 120, color: "#f4f1e6", font: "marker", at: 0.25 }],
    },
    {
      t: "Some products cost so much to make that they lost money on every box sold.",
      bg: "shop", cam: "in",
      items: [pr("box", 760, 900, { a: { text: "NEW SET", w: 300, h: 220 } }), lb("COST TO MAKE", 760, 420, { tone: "red", at: 0.2 }), lb("> PRICE", 760, 540, { tone: "white", at: 0.5, rot: 3, size: 56 }), ch("board3", 1350, { ex: "shock", pose: "up", flip: true })],
    },

    // ================= CH3: THE CRASH =================
    chapter("Then the bill arrived.", "CHAPTER 3", "The Crash"),
    {
      t: "2003. Sales drop twenty-six percent in one year.",
      bg: "chalk", cam: "in",
      items: [{ k: "chart", pts: [0.6, 0.72, 0.8, 0.9, 0.4], x: 420, y: 680, w: 1000, h: 480, chalk: true }, lb("-26%", 1420, 340, { tone: "red", at: 0.55, size: 80 })],
    },
    {
      t: "The company loses about one point four billion kroner.",
      bg: "office", cam: "in",
      items: [ch("kjeld", 640, { ex: "shock", pose: "up" }), pr("moneyFly", 1250, 860, { a: { dir: "away", n: 11 } }), lb("-1.4 BILLION kr", 1250, 200, { tone: "red", at: 0.2 })],
    },
    {
      t: "In 2004, it loses even more. Close to two billion.",
      bg: "officeNight", cam: "in",
      items: [ch("kjeld", 760, { ex: "sad", pose: "sad" }), pr("desk", 1100, 900), pr("paper", 1100, 640, { s: 2, a: { text: "-1.9B" }, at: 0.3 }), pr("calendar", 1450, 560, { a: { text: "2004" } })],
    },
    {
      t: "After Christmas, toy stores were sitting on piles of LEGO boxes nobody had bought.",
      bg: "warehouse", cam: "left",
      items: [pr("box", 520, 900, { a: { text: "LEGO", w: 240, h: 180 } }), pr("box", 520, 720, { a: { text: "LEGO", w: 220, h: 160 } }), pr("box", 820, 900, { a: { text: "LEGO", w: 240, h: 180 } }), ch("shop", 1300, { ex: "angry", pose: "hips", flip: true }), lb("UNSOLD", 680, 420, { tone: "red", at: 0.4 })],
    },
    {
      t: "Years later, LEGO's own boss would admit it plainly. The company had been close to going bankrupt.",
      bg: "black", cam: "still",
      items: [{ k: "text", text: "CLOSE TO BANKRUPT.", x: 960, y: 520, size: 110, color: "#fff", font: "marker", at: 0.05, enter: "fade" }, { k: "text", text: "— as LEGO's CEO later admitted", x: 960, y: 640, size: 46, color: "#f6d23f", at: 0.4, enter: "fade" }],
    },
    {
      t: "Banks got nervous. There were even rumors that LEGO itself might be sold.",
      bg: "street", cam: { x: 760, y: 640, z: 1.2 },
      items: [ch("banker", 680, { ex: "angry", pose: "hips", talk: true }), ch("kjeld", 1000, { ex: "worried", flip: true }), lb("FOR SALE?", 1000, 300, { tone: "red", at: 0.55 })],
    },
    {
      t: "Kjeld Kirk Kristiansen, the founder's grandson, had run LEGO for twenty-five years.",
      bg: "office", cam: "in",
      items: [pr("chair", 960, 900), pr("desk", 960, 960, { a: { nameplate: "CEO" } }), ch("kjeld", 1380, { ex: "neutral", flip: true }), pr("frame", 560, 520, { a: { who: "ole" } }), lb("25 YEARS", 1380, 330, { at: 0.4 })],
    },
    {
      t: "And he did something most family owners never do.",
      bg: "office", cam: { x: 1380, y: 560, z: 1.3 },
      items: [pr("chair", 960, 900), pr("desk", 960, 960, { a: { nameplate: "CEO" } }), ch("kjeld", 1380, { ex: "sad", flip: true })],
    },
    {
      t: "He stepped aside.",
      bg: "office", cam: "out",
      items: [pr("chair", 960, 900), pr("desk", 960, 960, { a: { nameplate: "CEO" } }), ch("kjeld", 1380, { ex: "sad", flip: true, walk: [1380, 2200, 0.9] })],
    },

    // ================= CH4: THE OUTSIDER =================
    chapter("Enter the outsider.", "CHAPTER 4", "The Outsider"),
    {
      t: "October 2004. The new CEO is Jørgen Vig Knudstorp.",
      bg: "boardroom", cam: "in",
      items: [pr("door", 1500, 900, { a: { open: 0.8 } }), ch("jorgen", 960, { ex: "neutral", walk: [1500, 960, 0.4] }), lb("NEW CEO", 960, 300, { at: 0.5 })],
    },
    {
      t: "He's thirty-five. He has a PhD in economics and used to work at McKinsey.",
      bg: "office", cam: "in",
      items: [ch("jorgen", 760, { ex: "smug", pose: "hips" }), lb("AGE 35", 1250, 300, { at: 0.1 }), lb("PhD ECONOMICS", 1300, 430, { at: 0.35, tone: "white", rot: 2 }), lb("EX-McKINSEY", 1250, 560, { at: 0.6, tone: "white", rot: -2 })],
    },
    {
      t: "He's the first boss in LEGO's history from outside the family. And he has never made a toy.",
      bg: "boardroom", cam: { x: 960, y: 560, z: 1.15 },
      items: [ch("board1", 560, { ex: "smug" }), ch("jorgen", 960, { ex: "worried", pose: "shrug" }), ch("board2", 1360, { ex: "smug", flip: true }), pr("table", 960, 960, { a: { w: 1400 } }), lb("TOYS MADE: 0", 960, 300, { tone: "red", at: 0.6 })],
    },
    {
      t: "His first goal isn't growth. It's survival.",
      bg: "chalk", cam: "in",
      items: [ch("jorgen", 1480, { ex: "angry", pose: "point", flip: true }), { k: "text", text: "STEP 1: SURVIVE", x: 820, y: 460, size: 120, color: "#f4f1e6", font: "marker", at: 0.25 }],
    },
    card("Step one: stop the bleeding."),
    {
      t: "So he starts selling almost everything that isn't a brick.",
      bg: "street", cam: "in",
      items: [ch("jorgen", 600, { ex: "neutral", pose: "point", talk: true }), pr("box", 1000, 900, { a: { text: "SOLD" }, at: 0.2 }), pr("box", 1260, 900, { a: { text: "SOLD" }, at: 0.4 }), pr("box", 1520, 900, { a: { text: "SOLD" }, at: 0.6 })],
    },
    {
      t: "In 2005, LEGO sells seventy percent of its Legoland theme parks to the investment firm Blackstone.",
      bg: "sky", cam: "in",
      items: [pr("ferris", 760, 900), lb("SOLD: 70%", 760, 180, { tone: "red", at: 0.3 }), ch("banker", 1350, { ex: "happy", pose: "present", flip: true })],
    },
    {
      t: "Price: three hundred and seventy-five million euros.",
      bg: "sky", cam: { x: 1100, y: 600, z: 1.2 },
      items: [pr("ferris", 760, 900), pr("money", 1300, 900, { a: { rows: 4, cols: 3 }, at: 0.1 }), { k: "counter", from: 0, to: 375, prefix: "€", suffix: " MILLION", x: 1300, y: 300, size: 80, tone: "green", at: 0.15 }],
    },
    {
      t: "It stops making video games itself and licenses them out instead.",
      bg: "office", cam: "in",
      items: [pr("gameTV", 700, 900), ch("jorgen", 1250, { ex: "neutral", pose: "present", flip: true, talk: true }), lb("LICENSED OUT", 700, 330, { at: 0.5, tone: "white" })],
    },
    {
      t: "It hands much of its manufacturing to an outside partner — a move it would later reverse.",
      bg: "factory", cam: "left",
      items: [pr("machine", 760, 900), ch("worker", 1300, { ex: "neutral", pose: "hold", hold: { p: "box", s: 0.4, a: { text: "PARTS" } }, walk: [1100, 1700, 0.9] }), lb("OUTSOURCED", 760, 220, { at: 0.2 }), lb("(LATER REVERSED)", 1300, 330, { at: 0.6, tone: "white", size: 36 })],
    },
    {
      t: "Some of it is painful. Hundreds of jobs are cut.",
      bg: "officeNight", cam: "still",
      items: [ch("designer2", 760, { ex: "sad", pose: "hold", hold: { p: "box", s: 0.45, a: { open: true } } }), ch("worker", 1160, { ex: "sad", pose: "sad" })],
    },
    {
      t: "Then he goes after the real monster: the pieces.",
      bg: "warehouse", cam: { x: 760, y: 600, z: 1.2 },
      items: [pr("shelf", 760, 880, { a: { w: 700 } }), ch("jorgen", 1350, { ex: "angry", pose: "point", flip: true })],
    },
    {
      t: "New rule. Every set has to be built mostly from parts LEGO already makes.",
      bg: "office", cam: "in",
      items: [sg("NEW RULE", 1250, 300, { size: 64, sub: "use parts we already make" }), ch("jorgen", 600, { ex: "neutral", pose: "pointUp", talk: true }), ch("designer", 960, { ex: "worried", flip: true })],
    },
    {
      t: "\"But this set needs a brand-new piece!\"",
      bg: "office", cam: { x: 1100, y: 560, z: 1.3 },
      items: [ch("designer", 1150, { ex: "worried", pose: "hold", talk: true, flip: true, hold: { p: "brick", s: 0.3, a: { color: "#e58bb0", studs: 1, w: 70 } } }), ch("jorgen", 700, { ex: "neutral" })],
    },
    {
      t: "\"Can you build it with the pieces we already have?\"",
      bg: "office", cam: { x: 800, y: 560, z: 1.3 },
      items: [ch("jorgen", 700, { ex: "smug", pose: "present", talk: true }), ch("designer", 1150, { ex: "think", pose: "think", flip: true })],
    },
    {
      t: "\"... Yes.\"",
      bg: "office", cam: { x: 1150, y: 520, z: 1.45 },
      items: [ch("designer", 1150, { ex: "sad", flip: true, talk: true }), ch("jorgen", 700, { ex: "happy" })],
    },
    {
      t: "The number of different components drops from about twelve thousand nine hundred to about seven thousand.",
      bg: "chalk", cam: "in",
      items: [{ k: "counter", from: 12900, to: 7000, x: 960, y: 420, size: 140, tone: "chalk", at: 0.15 }, { k: "text", text: "different pieces", x: 960, y: 560, size: 60, color: "#f4f1e6", at: 0.2 }],
    },
    {
      t: "Fewer molds. Fewer warehouses. Lower costs.",
      bg: "paper", cam: "in",
      items: [pr("checklist", 960, 860, { s: 1.6, a: { items: ["FEWER MOLDS", "FEWER WAREHOUSES", "LOWER COSTS"] } })],
    },
    {
      t: "And something surprising happens. The designers don't get less creative. They get more creative.",
      bg: "office", cam: "in",
      items: [ch("designer", 760, { ex: "happy", pose: "cheer" }), pr("bulb", 760, 420, { at: 0.5 }), ch("designer2", 1200, { ex: "happy", pose: "point" }), pr("brickTower", 1500, 900, { a: { rows: 7, grow: true } })],
    },
    {
      t: "But cutting costs only buys you time. To actually grow again, LEGO had to figure out why kids loved it in the first place.",
      bg: "chalk", cam: "in",
      items: [{ k: "text", text: "CUT COSTS = TIME", x: 820, y: 360, size: 90, color: "#f4f1e6", font: "marker", at: 0.05 }, { k: "text", text: "GROWTH = ???", x: 820, y: 520, size: 90, color: "#f6d23f", font: "marker", at: 0.45 }, ch("jorgen", 1520, { ex: "think", pose: "think", flip: true })],
    },

    // ================= CH5: BACK TO THE BRICK =================
    chapter("Next, he asked a dangerous question.", "CHAPTER 5", "Back to the Brick"),
    {
      t: "What do our customers actually want?",
      bg: "boardroom", cam: { x: 960, y: 520, z: 1.25 },
      items: [ch("jorgen", 960, { ex: "think", pose: "think" }), lb("?", 1200, 330, { at: 0.3, size: 110 })],
    },
    {
      t: "LEGO's researchers went into family homes and simply watched how kids played.",
      bg: "living", cam: "in",
      items: [pr("brickPile", 900, 920), ch("kid2", 900, { ex: "happy", pose: "hold" }), ch("research", 1450, { ex: "think", hold: { p: "clipboard", s: 1 }, flip: true }), pr("magnifier", 1250, 520, { at: 0.5 })],
    },
    {
      t: "And kids didn't want TV shows or ready-made action heroes. They wanted to build.",
      bg: "living", cam: { x: 960, y: 640, z: 1.2 },
      items: [pr("tvShow", 1550, 900, { s: 0.7 }), ch("kid3", 860, { ex: "happy", pose: "up" }), pr("brickTower", 1120, 900, { a: { rows: 6, grow: true } }), lb("BUILD!", 860, 330, { at: 0.55, size: 70 })],
    },
    {
      t: "They were proud of finishing something hard. A tough build wasn't a bug. It was the whole point.",
      bg: "living", cam: "in",
      items: [ch("kid1", 760, { ex: "happy", pose: "cheer" }), pr("castle", 1250, 900, { s: 0.8 }), pr("trophy", 760, 470, { s: 0.6, at: 0.45, a: { text: "ME!" } })],
    },
    {
      t: "They also found an army LEGO had been ignoring: adult fans.",
      bg: "street", cam: "in",
      items: [ch("fan", 620, { ex: "happy", hold: { p: "box", s: 0.4, a: { text: "SET" } } }), ch("designer2", 960, { ex: "happy", pose: "up" }), ch("board2", 1300, { ex: "happy", pose: "cheer" }), lb("ADULT FANS", 960, 260, { at: 0.4 })],
    },
    {
      t: "Grown-ups who spent serious money on sets, built entire cities, and ran their own online communities.",
      bg: "living", cam: "left",
      items: [pr("castle", 500, 900, { s: 0.7 }), pr("rocket", 820, 900, { s: 0.8 }), pr("brickTower", 1080, 900, { a: { rows: 8 } }), ch("fan", 1420, { ex: "smug", pose: "present", flip: true })],
    },
    {
      t: "So LEGO started inviting fans in. Some of their ideas became official sets.",
      bg: "office", cam: "in",
      items: [ch("fan", 700, { ex: "happy", pose: "present", talk: true }), pr("bulb", 700, 420, { at: 0.3, s: 0.8 }), ch("jorgen", 1200, { ex: "happy", flip: true }), lb("FAN IDEAS", 1200, 300, { at: 0.55 })],
    },
    {
      t: "And the licenses it already had, like Star Wars and Harry Potter, turned into money machines.",
      bg: "paper", cam: "in",
      items: [pr("spaceship", 620, 560, { spin: true, s: 1.5 }), pr("wizardHat", 1350, 640, { s: 1.5 }), pr("moneyFly", 960, 900, { a: { dir: "in", n: 8 }, at: 0.45 })],
    },
    {
      t: "In 2005, one year after its worst loss ever, LEGO made a profit again.",
      bg: "chalk", cam: "in",
      items: [{ k: "chart", pts: [0.6, 0.25, 0.1, 0.45], x: 420, y: 680, w: 900, h: 480, chalk: true }, lb("2005: PROFIT", 1450, 300, { tone: "green", at: 0.6, size: 56 })],
    },

    // ================= CH6: THE COMEBACK =================
    chapter("Now LEGO could grow again. Carefully this time.", "CHAPTER 6", "The Comeback"),
    {
      t: "In 2012, after years of research, LEGO launched a line built for girls, called Friends.",
      bg: "shop", cam: "in",
      items: [ch("kid2", 760, { ex: "happy", pose: "cheer" }), pr("box", 1200, 900, { a: { text: "FRIENDS", w: 260, h: 200 }, at: 0.3 }), lb("2012", 1200, 360, { at: 0.35 })],
    },
    {
      t: "Critics mocked it. It became a giant hit anyway.",
      bg: "shop", cam: { x: 960, y: 560, z: 1.15 },
      items: [ch("critic", 560, { ex: "angry", pose: "point", talk: true }), pr("money", 1250, 900, { a: { rows: 4, cols: 3 }, at: 0.45 }), lb("HUGE HIT", 1250, 330, { tone: "green", at: 0.55 })],
    },
    {
      t: "Then, in 2014, came The LEGO Movie.",
      bg: "cinema", cam: "in",
      items: [{ k: "text", text: "THE LEGO MOVIE", x: 960, y: 420, size: 110, font: "marker", color: "#d8322b", at: 0.15 }, { k: "text", text: "2014", x: 960, y: 540, size: 70, font: "marker", color: "#2a211b", at: 0.3 }],
    },
    {
      t: "It made close to half a billion dollars at the box office.",
      bg: "cinema", cam: "in",
      items: [{ k: "counter", from: 0, to: 468, prefix: "$", suffix: " MILLION", x: 960, y: 400, size: 110, tone: "green", at: 0.1 }, pr("popcorn", 1500, 1000, { s: 1.2 })],
    },
    {
      t: "Think about that. It was a 100-minute advertisement, and people paid to watch it.",
      bg: "cinema", cam: "out",
      items: [ch("kid1", 760, { y: 1060, s: 1.9, ex: "happy", hold: { p: "popcorn", s: 0.5 } }), ch("fan", 1160, { y: 1060, s: 1.9, ex: "happy" }), lb("AD?", 960, 360, { at: 0.5, size: 90, tone: "red" })],
    },
    {
      t: "That same year, in the first half, LEGO's sales passed Mattel's, the company behind Barbie.",
      bg: "stage", cam: "in",
      items: [pr("podium", 760, 900, { a: { place: "1", h: 240 } }), pr("podium", 1180, 900, { a: { place: "2", h: 150, color: "#c9ced6" } }), pr("brickTower", 760, 660, { a: { rows: 3 }, at: 0.2, enter: "drop" }), pr("box", 1180, 750, { a: { text: "MATTEL" }, at: 0.2, enter: "drop" })],
    },
    {
      t: "Headlines around the world called LEGO the biggest toymaker on the planet.",
      bg: "paper", cam: "in",
      items: [pr("newspaper", 960, 900, { s: 2.2, a: { head: "LEGO IS #1", sub: "Bigger than Barbie" } })],
    },
    {
      t: "The outsider who had never made a toy had pulled it off.",
      bg: "stage", cam: { x: 960, y: 560, z: 1.2 },
      items: [ch("jorgen", 960, { ex: "happy", pose: "cheer" }), pr("crown", 960, 590, { s: 0.6, at: 0.4, enter: "drop" }), pr("moneyFly", 960, 900, { a: { dir: "in" } })],
    },
    {
      t: "Knudstorp stayed in charge until 2016. By then, LEGO's sales had grown several times over.",
      bg: "chalk", cam: "in",
      items: [{ k: "chart", pts: [0.08, 0.12, 0.2, 0.3, 0.42, 0.55, 0.68, 0.8, 0.9], x: 420, y: 680, w: 980, h: 500, chalk: true }, lb("2004", 440, 740, { tone: "white", size: 36 }), lb("2016", 1400, 740, { tone: "white", size: 36, at: 0.6 })],
    },

    // ================= CH7: THE LESSON =================
    chapter("So where is LEGO now?", "CHAPTER 7", "The Lesson"),
    {
      t: "In 2024, LEGO's revenue hit seventy-four point three billion Danish kroner. That's nearly eleven billion dollars.",
      bg: "chalk", cam: "in",
      items: [{ k: "counter", from: 0, to: 74.3, dec: 1, suffix: "B kr", x: 960, y: 400, size: 140, tone: "chalk", at: 0.05 }, { k: "text", text: "≈ $10.8 billion revenue in 2024", x: 960, y: 560, size: 60, color: "#f4f1e6", at: 0.45 }],
    },
    {
      t: "Its operating profit alone was eighteen point seven billion kroner.",
      bg: "sky", cam: "in",
      items: [pr("money", 960, 900, { a: { rows: 6, cols: 5 } }), { k: "counter", from: 0, to: 18.7, dec: 1, suffix: "B kr PROFIT", x: 960, y: 230, size: 90, tone: "green", at: 0.1 }],
    },
    {
      t: "That's roughly twice the sales of Mattel.",
      bg: "stage", cam: "in",
      items: [pr("brickTower", 760, 900, { a: { rows: 9 } }), pr("box", 1200, 900, { a: { text: "MATTEL", h: 280 } }), lb("2x", 960, 260, { at: 0.4, size: 100 })],
    },
    {
      t: "And it's still controlled by the founder's family, now in its fourth generation.",
      bg: "office", cam: "in",
      items: [pr("frame", 560, 520, { a: { who: "ole", ex: "happy" } }), pr("frame", 860, 520, { a: { who: "godt" } }), pr("frame", 1160, 520, { a: { who: "kjeld" } }), lb("STILL FAMILY-OWNED", 960, 230, { at: 0.3 })],
    },
    {
      t: "So what actually saved LEGO?",
      bg: "paper", cam: { x: 960, y: 560, z: 1.2 },
      items: [pr("brick", 960, 760, { s: 2.2, a: { color: RED } }), lb("?", 1380, 360, { at: 0.4, size: 110 })],
    },
    {
      t: "Not a new invention. Not a genius toy.",
      bg: "paper", cam: "still",
      items: [pr("ferris", 460, 900, { s: 1.2 }), pr("tvShow", 980, 900, { s: 1.3 }), pr("actionFig", 1480, 900, { s: 1.3 }), lb("NOPE", 980, 220, { tone: "red", at: 0.4, size: 90 })],
    },
    {
      t: "A company remembering what made it special, and having the guts to cut everything else.",
      bg: "paper", cam: "in",
      items: [pr("brick", 860, 800, { s: 2.2, a: { color: RED } }), ch("jorgen", 1500, { ex: "smug", pose: "point", flip: true })],
    },
    card("When everything is a priority, nothing is."),
    {
      t: "Ole Kirk had a rule for that, back in a tiny workshop in 1932.",
      bg: "workshop", cam: "in",
      items: [sg("ONLY THE BEST\nIS GOOD ENOUGH", 960, 360, { size: 64 }), ch("ole", 460, { ex: "happy", pose: "present" })],
    },
    card("Only the best is good enough. Everything else is just extra pieces."),
    {
      t: "If you liked this story, subscribe. Next time, we're breaking down another company that almost died.",
      bg: "stage", cam: "still",
      items: [ch("jorgen", 520, { ex: "happy", pose: "wave", talk: true }), pr("screen", 1250, 760, { a: { w: 760, h: 430, dark: true }, at: 0.3 }), { k: "text", text: "WATCH NEXT", x: 1250, y: 300, size: 54, font: "marker", color: "#f6d23f", at: 0.35 }],
    },
  ],
};
