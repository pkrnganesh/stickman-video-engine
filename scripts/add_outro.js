// Extend an episode's last shot so the video runs on after the voice ends (room for YouTube end-screen cards).
// usage (from stickman/): node scripts/add_outro.js <ep> [seconds=12.6]
const fs = require("fs");
const [ep, secs = "12.6"] = process.argv.slice(2);
const p = `src/episodes/${ep}.timings.json`;
const tm = JSON.parse(fs.readFileSync(p, "utf8"));
const lastEnd = Math.max(...tm.scenes.map((s) => s.e ?? s.s));
tm.total = +(Math.max(tm.total, lastEnd) + Number(secs)).toFixed(3);
fs.writeFileSync(p, JSON.stringify(tm, null, 1));
console.log(`${ep}: total -> ${tm.total}s (${Math.floor(tm.total / 60)}:${String(Math.round(tm.total % 60)).padStart(2, "0")})`);
