// Auto-coverage: turns one long authored scene into several camera shots with hard cuts,
// the way edited stickman channels cut every ~2s (wide -> insert on what just appeared -> speaker -> ...).
// Pure function of the scene data, so every episode gets it for free.
import type { Item, Scene } from "./types";
import { W, H } from "./style";

export type Shot =
  | { s: number; e: number; kind: "wide" }
  | { s: number; e: number; kind: "box"; cx: number; cy: number; z: number }
  | { s: number; e: number; kind: "char"; idx: number; z: number };

type Box = { x0: number; y0: number; x1: number; y1: number };

const MIN_SCENE = 3.4; // shorter scenes stay a single shot
const MAX_SHOT = 3.0; // split anything longer than this
const MERGE = 1.1; // item entries closer than this share a shot

export function charX(it: Extract<Item, { k: "char" }>, t: number, dur: number) {
  if (!it.walk) return it.x;
  const start = (it.at ?? 0) * dur;
  const [x0, x1, endFrac = 0.55] = it.walk;
  const kk = Math.max(0, Math.min(1, (t - start) / Math.max(0.1, endFrac * dur - start)));
  return x0 + (x1 - x0) * kk;
}

export function itemBox(it: Item, t: number, dur: number): Box | null {
  const a: any = it;
  if (it.k === "char") {
    const s = it.s ?? 1.55;
    const y = it.y ?? 900;
    const x = charX(it, t, dur);
    const h = 300 * s;
    return { x0: x - 70 * s, y0: y - h, x1: x + 70 * s, y1: y };
  }
  if (it.k === "prop") {
    const s = it.s ?? 1;
    const y = it.y ?? 900;
    return { x0: it.x - 130 * s, y0: y - 240 * s, x1: it.x + 130 * s, y1: y + 10 };
  }
  if (it.k === "label" || it.k === "sign" || it.k === "counter" || it.k === "text") {
    const size = a.size ?? (it.k === "counter" ? 90 : it.k === "sign" ? 48 : it.k === "text" ? 64 : 44);
    const text: string = it.k === "counter" ? `${it.prefix ?? ""}${Math.round(it.to)}${it.suffix ?? ""}` : a.text;
    const lines = text.split("\n");
    const w = Math.max(...lines.map((l) => l.length)) * size * 0.62 + size * 1.6;
    const h = lines.length * size * 1.2 + size;
    return { x0: it.x - w / 2, y0: it.y - h / 2, x1: it.x + w / 2, y1: it.y + h / 2 };
  }
  if (it.k === "chart") return { x0: it.x - 20, y0: it.y - it.h - 40, x1: it.x + it.w + 40, y1: it.y + 70 };
  return null;
}

const union = (bs: Box[]): Box => ({
  x0: Math.min(...bs.map((b) => b.x0)), y0: Math.min(...bs.map((b) => b.y0)),
  x1: Math.max(...bs.map((b) => b.x1)), y1: Math.max(...bs.map((b) => b.y1)),
});

function boxShot(b: Box, s: number, e: number): Shot {
  const bw = b.x1 - b.x0, bh = b.y1 - b.y0;
  const z = Math.min(W / (bw * 1.45), H / (bh * 1.45), 1.7);
  if (z < 1.18) return { s, e, kind: "wide" };
  return { s, e, kind: "box", cx: (b.x0 + b.x1) / 2, cy: (b.y0 + b.y1) / 2, z };
}

export function planShots(scene: Scene, dur: number): Shot[] {
  const items = scene.items ?? [];
  if (dur < MIN_SCENE || (scene.cam && typeof scene.cam === "object") || (scene as any).cover === false) {
    return [{ s: 0, e: dur, kind: "wide" }];
  }
  const chars = items.map((it, i) => ({ it, i })).filter((c) => c.it.k === "char");
  if (!chars.length) return [{ s: 0, e: dur, kind: "wide" }]; // graphics-only shots read best as one designed frame
  // entry events
  const ev: { t: number; idx: number[] }[] = [];
  items.forEach((it, i) => {
    const t = (it.at ?? 0) * dur;
    if (t < 0.6 || t > dur - 1.0) return;
    const last = ev[ev.length - 1];
    if (last && t - last.t < MERGE) last.idx.push(i);
    else ev.push({ t, idx: [i] });
  });
  ev.sort((a, b) => a.t - b.t);

  // raw segments: [0 -> first event], [event -> next event] ...
  const bounds = [0, ...ev.map((e) => e.t), dur];
  const shots: Shot[] = [];
  let charTurn = 0;
  let lastKind = "";
  for (let i = 0; i < bounds.length - 1; i++) {
    const s0 = bounds[i], e0 = bounds[i + 1];
    const n = Math.max(1, Math.ceil((e0 - s0) / MAX_SHOT));
    for (let j = 0; j < n; j++) {
      const s = s0 + ((e0 - s0) * j) / n, e = s0 + ((e0 - s0) * (j + 1)) / n;
      let shot: Shot;
      if (i === 0 && j === 0) shot = { s, e, kind: "wide" };
      else if (j === 0 && i > 0) {
        // insert on what just appeared (plus the nearest character for context if it is close by)
        const boxes = ev[i - 1].idx.map((k) => itemBox(items[k], e, dur)).filter(Boolean) as Box[];
        if (boxes.length) {
          // frame the new thing together with the closest character, so nobody is cut in half at the edge
          const u = union(boxes);
          const mid = (u.x0 + u.x1) / 2;
          const near = chars
            .filter((c) => (c.it.at ?? 0) * dur <= s + 0.05 && !ev[i - 1].idx.includes(c.i))
            .map((c) => itemBox(c.it, e, dur)!)
            .sort((a, b) => Math.abs((a.x0 + a.x1) / 2 - mid) - Math.abs((b.x0 + b.x1) / 2 - mid))[0];
          let fr = near && Math.abs((near.x0 + near.x1) / 2 - mid) < 650 ? union([u, near]) : u;
          shot = boxShot(fr, s, e);
          // any other character that would be sliced by the frame edge? then fall back to wide
          if (shot.kind === "box") {
            const b = shot as Extract<Shot, { kind: "box" }>;
            const hw = W / 2 / b.z, hh = H / 2 / b.z;
            const fx0 = b.cx - hw, fx1 = b.cx + hw, fy0 = b.cy - hh, fy1 = b.cy + hh;
            const sliced = chars.some((c) => {
              if ((c.it.at ?? 0) * dur > e) return false;
              const cb = itemBox(c.it, e, dur)!;
              const hx0 = cb.x0, hx1 = cb.x1, hy0 = cb.y0, hy1 = cb.y0 + (cb.y1 - cb.y0) * 0.35; // head zone
              const overlap = hx1 > fx0 && hx0 < fx1 && hy1 > fy0 && hy0 < fy1;
              const inside = hx0 >= fx0 && hx1 <= fx1 && hy0 >= fy0 && hy1 <= fy1;
              return overlap && !inside;
            });
            if (sliced) {
              fr = union([fr, ...chars.filter((c) => (c.it.at ?? 0) * dur <= e).map((c) => itemBox(c.it, e, dur)!)]);
              shot = boxShot(fr, s, e);
            }
          }
        } else shot = { s, e, kind: "wide" };
      } else {
        const visible = chars.filter((c) => (c.it.at ?? 0) * dur <= s + 0.05);
        if (lastKind !== "wide" && lastKind !== "") shot = { s, e, kind: "wide" };
        else if (visible.length) {
          const talkers = visible.filter((c) => (c.it as any).talk);
          const pool = talkers.length ? talkers : visible;
          const c = pool[charTurn++ % pool.length];
          shot = { s, e, kind: "char", idx: c.i, z: 1.5 };
        } else shot = { s, e, kind: "wide" };
      }
      if (shot.kind === lastKind && shot.kind === "wide" && shots.length) {
        shots[shots.length - 1].e = e; // merge consecutive wides
        continue;
      }
      shots.push(shot);
      lastKind = shot.kind;
    }
  }
  return shots;
}
