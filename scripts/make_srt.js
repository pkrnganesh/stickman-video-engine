// Build a YouTube caption file (.srt) from an episode's lines + shot timings.
// usage (from stickman/): node scripts/make_srt.js <ep> <out.srt>
const fs = require("fs");
const [ep, outPath] = process.argv.slice(2);
const lines = require(`../out/${ep}/lines.json`);
const tm = require(`../src/episodes/${ep}.timings.json`);

const MAX = 84; // ~2 lines of 42 chars, YouTube's comfortable caption width
function chunks(text) {
  const words = text.replace(/\s+/g, " ").trim().split(" ");
  const out = [];
  let cur = "";
  for (const w of words) {
    if (cur && (cur + " " + w).length > MAX) { out.push(cur); cur = w; }
    else cur = cur ? cur + " " + w : w;
    if (/[.!?]$/.test(w) && cur.length > 40) { out.push(cur); cur = ""; } // prefer breaking at sentence ends
  }
  if (cur) out.push(cur);
  return out;
}
const wrap = (c) => {
  if (c.length <= 42) return c;
  const mid = c.lastIndexOf(" ", Math.ceil(c.length / 2) + 4);
  return c.slice(0, mid) + "\n" + c.slice(mid + 1);
};
const ts = (s) => {
  const ms = Math.round(s * 1000);
  const p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};

let n = 0;
const out = [];
lines.forEach((text, i) => {
  const sc = tm.scenes[i];
  if (!sc || !text.trim()) return;
  const s = sc.s, e = Math.max(sc.e ?? sc.s + 2, s + 0.8);
  const cs = chunks(text);
  const total = cs.reduce((a, c) => a + c.length, 0);
  let t = s;
  cs.forEach((c) => {
    const d = ((e - s) * c.length) / total;
    out.push(`${++n}\n${ts(t)} --> ${ts(Math.min(t + d, e))}\n${wrap(c)}\n`);
    t += d;
  });
});
fs.writeFileSync(outPath, out.join("\n"), "utf8");
console.log(`${n} captions -> ${outPath}`);
