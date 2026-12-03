import React from "react";
import { C, SW } from "./style";

export type Expr = "neutral" | "happy" | "sad" | "shock" | "angry" | "worried" | "smug" | "think";
export type PoseName =
  | "stand" | "point" | "up" | "shrug" | "hold" | "think" | "wave" | "hips" | "present" | "sad" | "cheer" | "pointUp";
export type Hair = "short" | "side" | "bald" | "gray" | "long" | "bun" | "curly" | "kid" | "slick" | "bob" | "swept" | "bowl";
export type Outfit = "suit" | "sweater" | "apron" | "dress" | "tee" | "lab" | "leather" | "shirt";

export type Look = {
  skin?: number;
  hair?: Hair;
  hairColor?: string;
  glasses?: boolean;
  mustache?: boolean;
  outfit?: Outfit;
  color?: string; // jacket / top colour
  tie?: string;
  kid?: boolean;
  sleeves?: boolean; // draw arms as solid sleeves in the top colour (jackets)
  grin?: boolean; // signature wide smile when happy
};

export type PoseKey = { at: number; p: PoseName }; // at = seconds into the scene

type Arm = { sh: number; el: number };
const POSES: Record<PoseName, { l: Arm; r: Arm }> = {
  stand: { l: { sh: 12, el: -6 }, r: { sh: 12, el: -6 } },
  point: { l: { sh: 12, el: -6 }, r: { sh: 98, el: -8 } },
  pointUp: { l: { sh: 12, el: -6 }, r: { sh: 135, el: -5 } },
  up: { l: { sh: 132, el: 20 }, r: { sh: 132, el: 20 } },
  cheer: { l: { sh: 125, el: 35 }, r: { sh: 125, el: 35 } },
  shrug: { l: { sh: 38, el: 82 }, r: { sh: 38, el: 82 } },
  hold: { l: { sh: 22, el: -100 }, r: { sh: 22, el: -100 } },
  think: { l: { sh: 22, el: -100 }, r: { sh: 45, el: -178 } },
  wave: { l: { sh: 12, el: -6 }, r: { sh: 118, el: 45 } },
  hips: { l: { sh: 42, el: -84 }, r: { sh: 42, el: -84 } },
  present: { l: { sh: 12, el: -6 }, r: { sh: 72, el: 22 } },
  sad: { l: { sh: 4, el: -2 }, r: { sh: 4, el: -2 } },
};

const UP = 42; // upper arm
const FORE = 40; // forearm
const rad = (d: number) => (d * Math.PI) / 180;

function armPoints(side: 1 | -1, a: Arm) {
  const sx = 27 * side;
  const sy = -156;
  const ex = sx + Math.sin(rad(a.sh)) * UP * side;
  const ey = sy + Math.cos(rad(a.sh)) * UP;
  const fa = a.sh + a.el;
  const hx = ex + Math.sin(rad(fa)) * FORE * side;
  const hy = ey + Math.cos(rad(fa)) * FORE;
  return { sx, sy, ex, ey, hx, hy };
}

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ease = (k: number) => (k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k));
// back-out: overshoots the target a little then settles (snappier, more "alive" than smoothstep)
const backOut = (k: number) => {
  if (k <= 0) return 0;
  if (k >= 1) return 1;
  const c = 1.7, x = k - 1;
  return 1 + (c + 1) * x * x * x + c * x * x;
};
// deterministic pseudo-random 0..1
const hash = (n: number) => { const v = Math.sin(n * 12.9898 + 4.1414) * 43758.5453; return v - Math.floor(v); };

// Eye glances: every ~1.9s the eyes may dart left / right / back to centre (fast 4-frame saccade).
function glance(t: number, seed: number) {
  const P = 1.9, u = (t + seed * 3.1) / P, i = Math.floor(u), f = (u - i) * P;
  const tgt = (n: number) => { const r = hash(n * 1.37 + seed); return r < 0.45 ? 0 : r < 0.72 ? -1 : 1; };
  const a = tgt(i - 1), b = tgt(i), k = ease(f / 0.13);
  return a + (b - a) * k;
}
const look2 = (t: number, seed: number) => glance(t, seed) * 4.5;

function poseAt(poses: PoseKey[], t: number) {
  let cur = POSES[poses[0].p];
  for (let i = 0; i < poses.length; i++) {
    const nxt = poses[i];
    if (t < nxt.at) break;
    const prev = i === 0 ? POSES[nxt.p] : POSES[poses[i - 1].p];
    // shoulder leads, elbow follows 2 frames later (overlapping action); both overshoot slightly
    const k = i === 0 ? 1 : backOut((t - nxt.at) / 0.42);
    const ke = i === 0 ? 1 : backOut((t - nxt.at - 0.07) / 0.42);
    const target = POSES[nxt.p];
    cur = {
      l: { sh: lerp(prev.l.sh, target.l.sh, k), el: lerp(prev.l.el, target.l.el, ke) },
      r: { sh: lerp(prev.r.sh, target.r.sh, k), el: lerp(prev.r.el, target.r.el, ke) },
    };
  }
  return { pose: cur, name: [...poses].reverse().find((p) => t >= p.at)?.p ?? poses[0].p };
}

export type CharProps = {
  look: Look;
  t: number; // seconds since scene start
  expr?: Expr;
  pose?: PoseName | PoseKey[];
  talk?: boolean;
  walking?: boolean;
  seed?: number;
  held?: React.ReactNode; // drawn between the hands
};

export const Character: React.FC<CharProps> = ({ look, t, expr = "neutral", pose = "stand", talk, walking, seed = 0, held }) => {
  const keys: PoseKey[] = typeof pose === "string" ? [{ at: 0, p: pose }] : pose;
  const { pose: P, name } = poseAt(keys, t);
  const skin = C.skin[look.skin ?? 0];
  const top = look.color ?? C.navy;
  const kid = look.kid;

  // idle life
  const bob = Math.sin((t + seed) * Math.PI * 1.1) * 1.6;
  let r = { ...P.r };
  let l = { ...P.l };
  if (name === "wave") r = { ...r, el: r.el + Math.sin(t * 9) * 22 };
  if (talk && (name === "stand" || name === "present" || name === "sad")) {
    // beat gestures: a forearm lifts on a phrase, holds, drops; alternates hands
    const B = 2.3, u = (t + seed) / B, bi = Math.floor(u), bf = (u - bi) * B;
    const amp = ease(bf / 0.25) * (1 - ease((bf - 1.3) / 0.35));
    const g = { sh: 26 * amp, el: -70 * amp };
    if (hash(bi + seed * 7) < 0.6) r = { sh: r.sh + g.sh + Math.sin(t * 6.2) * 3 * amp, el: r.el + g.el };
    else l = { sh: l.sh + g.sh, el: l.el + g.el };
    r = { ...r, sh: r.sh + Math.sin(t * 3.1 + seed) * 3 };
  } else if (talk && name === "hold") {
    r = { ...r, sh: r.sh + Math.sin(t * 3.1 + seed) * 4 };
  } else {
    // idle breathing in the arms
    const br = Math.sin((t + seed) * 2.1) * 2;
    r = { ...r, sh: r.sh + br };
    l = { ...l, sh: l.sh + br };
  }
  if (walking) {
    l = { sh: l.sh + Math.sin(t * 8) * 14, el: l.el };
    r = { sh: r.sh - Math.sin(t * 8) * 14, el: r.el };
  }
  const ra = armPoints(1, r);
  const la = armPoints(-1, l);
  const legSwing = walking ? Math.sin(t * 8) * 22 : 0;
  const walkBob = walking ? -Math.abs(Math.sin(t * 8)) * 7 : 0;
  const kneeL = walking ? Math.max(0, Math.cos(t * 8)) * 38 : 0;
  const kneeR = walking ? Math.max(0, -Math.cos(t * 8)) * 38 : 0;
  // weight shift (degrees around the feet), head tilt and nods while talking
  const sway = walking ? 0 : Math.sin((t + seed) * 0.85) * 0.9;
  const headTilt = talk ? Math.sin((t + seed) * 2.2) * 3.2 + Math.sin(t * 5.3) * 1.2 : Math.sin((t + seed) * 0.7) * 1.6;
  const nod = talk ? Math.max(0, Math.sin(t * 4.6 + seed)) * 2.2 : 0;

  // blink every ~3.4s, sometimes a double blink
  const bt = (t + seed * 0.7) % 3.4;
  const dbl = hash(Math.floor((t + seed * 0.7) / 3.4) + seed) < 0.3;
  const blink = bt < 0.1 || (dbl && bt > 0.2 && bt < 0.28) ? 0.12 : bt < 0.13 ? 0.6 : 1;

  const sk = { stroke: C.ink, strokeWidth: SW, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const legLen = kid ? 58 : 82;
  const bodyTop = kid ? -138 : -168;
  const hipY = -legLen;
  const headY = kid ? -196 : -226;
  const headR = kid ? 56 : 60;
  const yShift = kid ? 30 : 0; // arms anchor shift for kids

  const leg = (side: 1 | -1, swing: number, bend: number) => {
    const hx = 12 * side;
    const half = legLen / 2;
    const kx = hx + Math.sin(rad(swing)) * half;
    const ky = hipY + Math.cos(rad(swing)) * half;
    const fx = kx + Math.sin(rad(swing - bend)) * half + 3 * side;
    const fy = ky + Math.cos(rad(swing - bend)) * half;
    return (
      <g>
        <polyline points={`${hx},${hipY} ${kx},${ky} ${fx},${fy}`} fill="none" {...sk} strokeWidth={5} />
        <ellipse cx={fx + 7 * side} cy={fy - 3} rx={13} ry={7} fill={C.ink} transform={`rotate(${-bend * 0.4} ${fx} ${fy})`} />
      </g>
    );
  };

  const sleeves = look.sleeves ?? look.outfit === "leather";
  const arm = (a: ReturnType<typeof armPoints>) => (
    <g transform={`translate(0 ${yShift})`}>
      {sleeves ? (
        <>
          <polyline points={`${a.sx},${a.sy} ${a.ex},${a.ey} ${a.hx},${a.hy}`} fill="none" {...sk} strokeWidth={19} />
          <polyline points={`${a.sx},${a.sy} ${a.ex},${a.ey} ${a.hx},${a.hy}`} fill="none" stroke={top} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
          {look.outfit === "leather" && <polyline points={`${a.sx - 2},${a.sy + 4} ${a.ex - 2},${a.ey}`} fill="none" stroke="#6b6e75" strokeOpacity={0.55} strokeWidth={3} strokeLinecap="round" />}
        </>
      ) : (
        <polyline points={`${a.sx},${a.sy} ${a.ex},${a.ey} ${a.hx},${a.hy}`} fill="none" {...sk} strokeWidth={5} />
      )}
      <circle cx={a.hx} cy={a.hy} r={7} fill={skin} {...sk} strokeWidth={3} />
    </g>
  );

  const bodyBottom = hipY + 4;
  const bodyPath =
    look.outfit === "dress"
      ? `M -26 ${bodyTop} Q 0 ${bodyTop - 8} 26 ${bodyTop} L 48 ${bodyBottom + 10} Q 0 ${bodyBottom + 22} -48 ${bodyBottom + 10} Z`
      : `M -28 ${bodyTop} Q 0 ${bodyTop - 8} 28 ${bodyTop} Q 38 ${(bodyTop + bodyBottom) / 2} 38 ${bodyBottom} Q 0 ${bodyBottom + 10} -38 ${bodyBottom} Q -38 ${(bodyTop + bodyBottom) / 2} -28 ${bodyTop} Z`;

  return (
    <g transform={`rotate(${sway}) translate(0 ${bob + walkBob})`}>
      <defs>
        <linearGradient id="smShadeR" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity={0.14} />
          <stop offset="0.35" stopColor="#fff" stopOpacity={0} />
          <stop offset="0.62" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.26} />
        </linearGradient>
        <radialGradient id="smHeadShade" cx="0.36" cy="0.32" r="0.75">
          <stop offset="0.55" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#7a3b1c" stopOpacity={0.22} />
        </radialGradient>
      </defs>
      {/* long hair sits behind the body */}
      {(look.hair === "long" || look.hair === "bun") && (
        <path
          d={`M ${-headR - 4} ${headY} Q ${-headR - 10} ${headY + 95} -40 ${headY + 110} L 40 ${headY + 110} Q ${headR + 10} ${headY + 95} ${headR + 4} ${headY} Z`}
          fill={look.hairColor ?? "#3b2a1e"}
          {...sk}
        />
      )}
      {leg(-1, legSwing, kneeL)}
      {leg(1, -legSwing, kneeR)}
      {arm(la)}
      <path d={bodyPath} fill={look.outfit === "apron" ? "#e9e3d6" : top} {...sk} />
      <path d={bodyPath} fill="url(#smShadeR)" stroke="none" />
      {look.outfit === "suit" && (
        <g>
          <path d={`M -14 ${bodyTop - 2} L 0 ${bodyTop + 40} L 14 ${bodyTop - 2} Z`} fill={C.white} {...sk} strokeWidth={3} />
          <path d={`M -4 ${bodyTop + 6} L 4 ${bodyTop + 6} L 6 ${bodyTop + 36} L 0 ${bodyTop + 44} L -6 ${bodyTop + 36} Z`} fill={look.tie ?? C.red} stroke={C.ink} strokeWidth={2} />
        </g>
      )}
      {look.outfit === "leather" && (
        <g>
          {/* black tee */}
          <path d={`M -15 ${bodyTop - 2} L 0 ${bodyTop + 44} L 15 ${bodyTop - 2} Z`} fill="#26272b" {...sk} strokeWidth={3} />
          {/* lapels */}
          <path d={`M -15 ${bodyTop - 2} L -24 ${bodyTop + 20} L -6 ${bodyTop + 30}`} fill="none" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
          <path d={`M 15 ${bodyTop - 2} L 24 ${bodyTop + 20} L 6 ${bodyTop + 30}`} fill="none" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
          {/* zip + leather sheen */}
          <line x1={4} y1={bodyTop + 44} x2={6} y2={bodyBottom + 4} stroke="#8d9097" strokeWidth={2.5} />
          <path d={`M -26 ${bodyTop + 10} Q -32 ${(bodyTop + bodyBottom) / 2} -28 ${bodyBottom - 6}`} fill="none" stroke="#7a7d84" strokeOpacity={0.6} strokeWidth={4} strokeLinecap="round" />
          <path d={`M 22 ${bodyTop + 36} Q 27 ${(bodyTop + bodyBottom) / 2 + 10} 25 ${bodyBottom - 4}`} fill="none" stroke="#7a7d84" strokeOpacity={0.35} strokeWidth={3} strokeLinecap="round" />
          <rect x={-30} y={bodyBottom - 18} width={14} height={4} rx={2} fill="#4a4c52" />
        </g>
      )}
      {look.outfit === "shirt" && (
        <g>
          <path d={`M -12 ${bodyTop - 2} L 0 ${bodyTop + 14} L 12 ${bodyTop - 2}`} fill="none" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
          {[18, 34, 50].map((y) => <circle key={y} cx={0} cy={bodyTop + y} r={2.4} fill={C.ink} />)}
          <path d={`M -22 ${bodyTop + 24} l 12 0 l 0 10 l -12 0 Z`} fill="none" stroke={C.ink} strokeWidth={2} />
        </g>
      )}
      {look.outfit === "lab" && <line x1={0} y1={bodyTop + 2} x2={0} y2={bodyBottom + 4} {...sk} strokeWidth={3} />}
      {look.outfit === "apron" && (
        <path d={`M -22 ${bodyTop + 22} L 22 ${bodyTop + 22} L 30 ${bodyBottom + 2} L -30 ${bodyBottom + 2} Z`} fill={top} {...sk} strokeWidth={3} />
      )}
      {look.outfit === "sweater" && (
        <path d={`M -14 ${bodyTop - 2} Q 0 ${bodyTop + 14} 14 ${bodyTop - 2}`} fill="none" {...sk} strokeWidth={3} />
      )}
      {held && <g transform={`translate(0 ${-118 + yShift})`}>{held}</g>}
      {arm(ra)}
      <g transform={`translate(0 ${nod}) rotate(${headTilt} 0 ${headY + headR})`}>
        <Head look={look} expr={expr} talk={!!talk} t={t} blink={blink} cy={headY} r={headR} skin={skin} seed={seed} />
      </g>
    </g>
  );
};

const Head: React.FC<{ look: Look; expr: Expr; talk: boolean; t: number; blink: number; cy: number; r: number; skin: string; seed: number }> = ({
  look, expr, talk, t, blink, cy, r, skin, seed,
}) => {
  const sk = { stroke: C.ink, strokeWidth: SW, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const hc = look.hairColor ?? (look.hair === "gray" ? "#c9c9c9" : "#3b2a1e");
  const eyeY = cy - 2;
  const ex = 20;
  const eyeR = expr === "shock" ? 6.5 : 5.5;

  // brows: [left inner y, left outer y]
  const browBase = cy - 22;
  const brow: Record<Expr, [number, number, number, number]> = {
    neutral: [0, 0, 0, 0],
    happy: [-4, -2, -4, -2],
    sad: [-6, 3, -6, 3],
    shock: [-10, -9, -10, -9],
    angry: [6, -4, 6, -4],
    worried: [-7, 2, -7, 2],
    smug: [0, 0, -8, -6],
    think: [0, 0, -7, -3],
  };
  const [li, lo, ri, ro] = brow[expr];

  // mouth
  const my = cy + 26;
  const open = talk ? Math.abs(Math.sin(t * 13 + seed)) * 0.7 + Math.abs(Math.sin(t * 7.3)) * 0.3 : 0;
  let mouth: React.ReactNode;
  if (talk && open > 0.12) {
    const h = 3 + open * 13;
    mouth = expr === "happy"
      ? <path d={`M -14 ${my - 3} Q 0 ${my - 3} 14 ${my - 3} Q 10 ${my + h} 0 ${my + h} Q -10 ${my + h} -14 ${my - 3} Z`} fill="#6b2a22" {...sk} strokeWidth={3} />
      : <ellipse cx={0} cy={my + 2} rx={9 + open * 2} ry={h / 2 + 1} fill="#6b2a22" {...sk} strokeWidth={3} />;
  } else {
    const m: Record<Expr, string> = {
      neutral: `M -10 ${my} Q 0 ${my + 4} 10 ${my}`,
      happy: look.grin ? `M -24 ${my - 8} Q 0 ${my + 18} 24 ${my - 8} Q 0 ${my + 4} -24 ${my - 8} Z` : `M -16 ${my - 4} Q 0 ${my + 14} 16 ${my - 4}`,
      sad: `M -13 ${my + 6} Q 0 ${my - 6} 13 ${my + 6}`,
      shock: "",
      angry: `M -12 ${my + 4} Q 0 ${my - 3} 12 ${my + 4}`,
      worried: `M -13 ${my + 2} Q -6 ${my - 3} 0 ${my + 2} Q 6 ${my + 6} 13 ${my}`,
      smug: `M -10 ${my + 2} Q 4 ${my + 6} 14 ${my - 5}`,
      think: `M -4 ${my + 2} L 12 ${my - 1}`,
    };
    mouth = expr === "shock"
      ? <ellipse cx={0} cy={my + 3} rx={9} ry={12} fill="#6b2a22" {...sk} strokeWidth={3} />
      : <path d={m[expr]} fill={look.grin && expr === "happy" ? "#ffffff" : "none"} {...sk} strokeWidth={3.5} />;
  }

  const hairTop = (() => {
    switch (look.hair) {
      case "short":
        return <path d={`M ${-r + 2} ${cy - 6} Q ${-r} ${cy - r - 14} 0 ${cy - r - 8} Q ${r} ${cy - r - 14} ${r - 2} ${cy - 6} Q ${r - 10} ${cy - 34} 18 ${cy - 40} Q -8 ${cy - 30} ${-r + 2} ${cy - 6} Z`} fill={hc} {...sk} />;
      case "side":
        return <path d={`M ${-r + 1} ${cy - 2} Q ${-r - 4} ${cy - r - 12} 6 ${cy - r - 8} Q ${r + 2} ${cy - r} ${r - 1} ${cy - 8} Q ${r - 18} ${cy - 44} -6 ${cy - 44} L -10 ${cy - 54} Q -30 ${cy - 30} ${-r + 1} ${cy - 2} Z`} fill={hc} {...sk} />;
      case "swept": {
        // Combed-back silver hair: high hairline, volume lifted at the front, short at the sides
        const dark = "#8e9298";
        return (
          <g>
            <path d={`M ${-r + 3} ${cy - 6} Q ${-r - 6} ${cy - 40} ${-r + 6} ${cy - r + 2} Q -36 ${cy - r - 30} 6 ${cy - r - 28} Q ${r - 6} ${cy - r - 24} ${r + 2} ${cy - 40} Q ${r + 2} ${cy - 22} ${r - 3} ${cy - 6} Q ${r - 8} ${cy - 30} ${r - 20} ${cy - 38} Q 0 ${cy - 52} ${-r + 18} ${cy - 38} Q ${-r + 8} ${cy - 30} ${-r + 3} ${cy - 6} Z`} fill={hc} {...sk} />
            <path d={`M -26 ${cy - 44} Q -24 ${cy - r - 16} -2 ${cy - r - 22}`} fill="none" stroke={dark} strokeWidth={3} strokeLinecap="round" />
            <path d={`M -2 ${cy - 49} Q 6 ${cy - r - 12} 26 ${cy - r - 18}`} fill="none" stroke={dark} strokeWidth={3} strokeLinecap="round" />
            <path d={`M 22 ${cy - 44} Q 34 ${cy - r - 6} 48 ${cy - r - 2}`} fill="none" stroke={dark} strokeWidth={3} strokeLinecap="round" />
            <path d={`M -40 ${cy - r - 6} Q -20 ${cy - r - 24} 10 ${cy - r - 24}`} fill="none" stroke="#ffffff" strokeOpacity={0.6} strokeWidth={4} strokeLinecap="round" />
          </g>
        );
      }
      case "bowl":
        return <path d={`M ${-r - 2} ${cy - 2} Q ${-r - 4} ${cy - r - 18} 0 ${cy - r - 10} Q ${r + 4} ${cy - r - 18} ${r + 2} ${cy - 2} L ${r - 6} ${cy - 18} Q 0 ${cy - 30} ${-r + 6} ${cy - 18} Z`} fill={hc} {...sk} />;
      case "slick":
        return <path d={`M ${-r + 2} ${cy - 10} Q ${-r + 6} ${cy - r - 14} 6 ${cy - r - 10} Q ${r + 4} ${cy - r - 4} ${r - 2} ${cy - 10} Q ${r - 30} ${cy - 46} ${-r + 2} ${cy - 10} Z`} fill={hc} {...sk} />;
      case "gray":
        return (
          <g fill={hc} {...sk} strokeWidth={3}>
            <path d={`M ${-r - 2} ${cy + 4} Q ${-r - 8} ${cy - 28} ${-r + 14} ${cy - 44} Q ${-r + 10} ${cy - 18} ${-r + 8} ${cy + 4} Z`} />
            <path d={`M ${r + 2} ${cy + 4} Q ${r + 8} ${cy - 28} ${r - 14} ${cy - 44} Q ${r - 10} ${cy - 18} ${r - 8} ${cy + 4} Z`} />
            <path d={`M -26 ${cy - r + 4} Q 0 ${cy - r - 10} 26 ${cy - r + 4}`} fill="none" />
          </g>
        );
      case "bald":
        return (
          <g fill={hc} {...sk} strokeWidth={3}>
            <path d={`M ${-r - 1} ${cy + 6} Q ${-r - 6} ${cy - 18} ${-r + 10} ${cy - 30} L ${-r + 8} ${cy + 6} Z`} />
            <path d={`M ${r + 1} ${cy + 6} Q ${r + 6} ${cy - 18} ${r - 10} ${cy - 30} L ${r - 8} ${cy + 6} Z`} />
          </g>
        );
      case "long":
      case "bun":
        return (
          <g fill={hc} {...sk}>
            {look.hair === "bun" && <circle cx={0} cy={cy - r - 14} r={22} />}
            <path d={`M ${-r - 2} ${cy + 10} Q ${-r - 6} ${cy - r - 16} 0 ${cy - r - 8} Q ${r + 6} ${cy - r - 16} ${r + 2} ${cy + 10} Q ${r - 10} ${cy - 30} 4 ${cy - 38} Q -30 ${cy - 34} ${-r - 2} ${cy + 10} Z`} />
          </g>
        );
      case "bob":
        return <path d={`M ${-r - 6} ${cy + 22} Q ${-r - 10} ${cy - r - 18} 0 ${cy - r - 10} Q ${r + 10} ${cy - r - 18} ${r + 6} ${cy + 22} L ${r - 6} ${cy + 22} Q ${r - 8} ${cy - 30} 0 ${cy - 36} Q ${-r + 8} ${cy - 30} ${-r + 6} ${cy + 22} Z`} fill={hc} {...sk} />;
      case "curly":
        return (
          <g fill={hc} {...sk} strokeWidth={3}>
            {[-48, -28, -8, 12, 32, 50].map((x, i) => (
              <circle key={i} cx={x} cy={cy - r + 8 + (i % 2) * 6 - (Math.abs(x) < 30 ? 10 : 0)} r={20} />
            ))}
          </g>
        );
      case "kid":
        return <path d={`M ${-r + 2} ${cy - 8} L ${-r + 6} ${cy - r - 4} L -20 ${cy - r + 4} L -8 ${cy - r - 14} L 6 ${cy - r + 2} L 22 ${cy - r - 12} L 30 ${cy - r + 2} L ${r - 4} ${cy - r - 2} L ${r - 2} ${cy - 8} Q 0 ${cy - 40} ${-r + 2} ${cy - 8} Z`} fill={hc} {...sk} />;
      default:
        return null;
    }
  })();

  return (
    <g>
      <circle cx={0} cy={cy} r={r} fill={skin} {...sk} />
      <circle cx={0} cy={cy} r={r - SW / 2} fill="url(#smHeadShade)" />
      {hairTop}
      {/* eyes, with glances and a catch-light */}
      <g transform={`translate(${look2(t, seed)} ${eyeY}) scale(1 ${blink}) translate(0 ${-eyeY})`}>
        <circle cx={-ex} cy={eyeY} r={eyeR} fill={C.ink} />
        <circle cx={ex} cy={eyeY} r={eyeR} fill={C.ink} />
        {expr !== "shock" && <><circle cx={-ex + 2} cy={eyeY - 2} r={1.6} fill="#fff" /><circle cx={ex + 2} cy={eyeY - 2} r={1.6} fill="#fff" /></>}
      </g>
      <line x1={-ex - 9} y1={browBase + lo} x2={-ex + 8} y2={browBase + li} {...sk} strokeWidth={3.5} />
      <line x1={ex + 9} y1={browBase + ro} x2={ex - 8} y2={browBase + ri} {...sk} strokeWidth={3.5} />
      {look.glasses && (
        <g fill="none" {...sk} strokeWidth={3.2}>
          <circle cx={-ex} cy={eyeY} r={15} />
          <circle cx={ex} cy={eyeY} r={15} />
          <line x1={-ex + 15} y1={eyeY} x2={ex - 15} y2={eyeY} />
          <line x1={-ex - 15} y1={eyeY - 2} x2={-r + 2} y2={eyeY - 6} />
          <line x1={ex + 15} y1={eyeY - 2} x2={r - 2} y2={eyeY - 6} />
        </g>
      )}
      {(expr === "happy" || expr === "smug") && (
        <g fill="#f0a08a" opacity={0.55}>
          <ellipse cx={-34} cy={cy + 14} rx={9} ry={5} />
          <ellipse cx={34} cy={cy + 14} rx={9} ry={5} />
        </g>
      )}
      {look.mustache && <path d={`M -18 ${mouthY(cy) - 8} Q -8 ${mouthY(cy) - 16} 0 ${mouthY(cy) - 9} Q 8 ${mouthY(cy) - 16} 18 ${mouthY(cy) - 8} Q 8 ${mouthY(cy) - 2} 0 ${mouthY(cy) - 6} Q -8 ${mouthY(cy) - 2} -18 ${mouthY(cy) - 8} Z`} fill={hc === "#c9c9c9" ? "#b8b8b8" : hc} {...sk} strokeWidth={2.5} />}
      {mouth}
      {expr === "worried" && <path d={`M ${r - 8} ${cy - 30} Q ${r} ${cy - 14} ${r - 8} ${cy - 10} Q ${r - 16} ${cy - 14} ${r - 8} ${cy - 30} Z`} fill="#8fd0ff" stroke={C.ink} strokeWidth={2} />}
    </g>
  );
};
const mouthY = (cy: number) => cy + 26;
