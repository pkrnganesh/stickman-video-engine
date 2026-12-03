import React from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { Background } from "./Backgrounds";
import { Character, Look } from "./Character";
import * as P from "./Props";
import * as P2 from "./Props2";
import { C, FONT_HAND, FONT_MARKER, FONT_TE, isTelugu, W, H } from "./style";
import type { Item, PropSpec, Scene as SceneT, Cam } from "./types";
import { planShots, charX, Shot } from "./Coverage";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export function renderProp(spec: PropSpec, t: number, dur: number, cast: Record<string, Look>): React.ReactNode {
  const a = spec.a ?? {};
  switch (spec.p) {
    case "brick": return <P.Brick color={a.color} studs={a.studs} w={a.w} worn={a.worn} />;
    case "brickPile": return <P.BrickPile n={a.n} seed={a.seed} />;
    case "brickTower": return <P.BrickTower rows={a.rows} t={t} grow={a.grow} dur={dur} />;
    case "clone": return <P.CloneBrick />;
    case "duck": return <P.Duck painted={a.painted ?? true} />;
    case "yoyo": return <P.Yoyo />;
    case "truck": return <P.Truck />;
    case "ladder": return <P.Ladder />;
    case "hammer": return <P.Hammer />;
    case "bench": return <P.Workbench w={a.w} />;
    case "fire": return <P.Fire t={t} />;
    case "machine": return <P.Machine t={t} label={a.label} />;
    case "bill": return <P.Bill w={a.w} />;
    case "money": return <P.MoneyStack rows={a.rows} cols={a.cols} />;
    case "moneyFly": return <P.MoneyFly t={t} dir={a.dir} n={a.n} />;
    case "gameTV": return <P.GameTV t={t} />;
    case "controller": return <P.Controller />;
    case "tvShow": return <P.TVShow text={a.text} />;
    case "shirt": return <P.Shirt color={a.color} />;
    case "watch": return <P.Watch />;
    case "ferris": return <P.FerrisWheel t={t} />;
    case "actionFig": return <P.ActionFigure />;
    case "minifig": return <P.Minifig color={a.color} />;
    case "castle": return <P.Castle />;
    case "rocket": return <P.Rocket t={t} />;
    case "spaceship": return <P.Spaceship />;
    case "wizardHat": return <P.WizardHat />;
    case "desk": return <P.Desk w={a.w} nameplate={a.nameplate} />;
    case "chair": return <P.Chair color={a.color} />;
    case "table": return <P.LongTable w={a.w} />;
    case "box": return <P.Box text={a.text} w={a.w} h={a.h} open={a.open} />;
    case "clipboard": return <P.Clipboard />;
    case "paper": return <P.Paper text={a.text} />;
    case "bulb": return <P.Lightbulb t={t} />;
    case "trophy": return <P.Trophy text={a.text} />;
    case "newspaper": return <P.Newspaper head={a.head} sub={a.sub} />;
    case "podium": return <P.Podium place={a.place} h={a.h} color={a.color} />;
    case "popcorn": return <P.Popcorn />;
    case "key": return <P.Key />;
    case "door": return <P.Door open={a.open} />;
    case "calendar": return <P.Calendar text={a.text} sub={a.sub} />;
    case "frame":
      return <Portrait look={a.who ? cast[a.who] : undefined} ex={a.ex} />;
    case "plant": return <P.Plant />;
    case "shelf": return <P.Shelf w={a.w} items={a.items} />;
    case "arrow": return <P.Arrow len={a.len} color={a.color} />;
    case "crown": return <P.Crown />;
    case "magnifier": return <P.Magnifier />;
    case "couch": return <P.Couch />;
    case "checklist": return <P.Checklist items={a.items} t={t} dur={dur} />;
    case "screen": return <P.Screen w={a.w} h={a.h} dark={a.dark} />;
    case "chip": return <P2.Chip label={a.label} glow={a.glow} />;
    case "gpu": return <P2.GpuCard t={t} label={a.label} />;
    case "rack": return <P2.Rack t={t} />;
    case "dgx": return <P2.Dgx />;
    case "mop": return <P2.Mop />;
    case "bucket": return <P2.Bucket />;
    case "toilet": return <P2.Toilet />;
    case "pingpong": return <P2.PingPong t={t} />;
    case "paddle": return <P2.Paddle />;
    case "dishes": return <P2.Dishes />;
    case "coffee": return <P2.Coffee />;
    case "plane": return <P2.Plane />;
    case "triangles": return <P2.Triangles t={t} />;
    case "curves": return <P2.Curves />;
    case "phone": return <P2.Phone text={a.text} sub={a.sub} />;
    case "jacket": return <P2.JacketHanger />;
  }
  return null;
}

const Portrait: React.FC<{ look?: Look; ex?: any }> = ({ look, ex }) => {
  const id = React.useId().replace(/:/g, "");
  return (
    <P.Frame>
      <defs>
        <clipPath id={id}><rect x={-74} y={-190} width={148} height={188} /></clipPath>
      </defs>
      {look && (
        <g clipPath={`url(#${id})`}>
          <rect x={-74} y={-190} width={148} height={188} fill="#d9c7a3" />
          <g transform="translate(0 70) scale(0.8)">
            <Character look={look} t={0} expr={ex ?? "neutral"} />
          </g>
        </g>
      )}
    </P.Frame>
  );
};

const TONES = {
  yellow: { bg: C.yellow, fg: C.ink },
  red: { bg: C.red, fg: C.white },
  green: { bg: C.green, fg: C.white },
  white: { bg: C.white, fg: C.ink },
  chalk: { bg: "none", fg: "#f4f1e6" },
};

const Label: React.FC<{ text: string; size: number; tone: keyof typeof TONES; rot: number }> = ({ text, size, tone, rot }) => {
  const lines = text.split("\n");
  const w = Math.max(...lines.map((l) => l.length)) * size * 0.62 + size * 0.9;
  const h = lines.length * size * 1.1 + size * 0.5;
  const tn = TONES[tone];
  return (
    <g transform={`rotate(${rot})`}>
      {tn.bg !== "none" && (
        <>
          <rect x={-w / 2 + 6} y={-h / 2 + 8} width={w} height={h} rx={6} fill="#000" opacity={0.18} />
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={tn.bg} stroke={C.ink} strokeWidth={4} />
        </>
      )}
      {lines.map((l, i) => (
        <text key={i} x={0} y={-h / 2 + size * 0.25 + (i + 0.85) * size * 1.1} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={size} fill={tn.fg}>
          {l}
        </text>
      ))}
    </g>
  );
};

const Sign: React.FC<{ text: string; sub?: string; size: number; dark?: boolean }> = ({ text, sub, size, dark }) => {
  const lines = text.split("\n");
  const w = Math.max(...lines.map((l) => l.length), (sub?.length ?? 0) * 0.6) * size * 0.6 + size * 1.6;
  const h = lines.length * size * 1.15 + size * (sub ? 1.6 : 1.0);
  return (
    <g>
      <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={8} fill={dark ? "#1b1d24" : "#8a5a3a"} stroke={C.ink} strokeWidth={4} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill={dark ? "#262a33" : C.white} stroke={C.ink} strokeWidth={3} />
      {lines.map((l, i) => (
        <text key={i} x={0} y={-h / 2 + size * 0.5 + (i + 0.82) * size * 1.15} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={size} fill={dark ? C.yellow : C.ink}>
          {l}
        </text>
      ))}
      {sub && (
        <text x={0} y={h / 2 - size * 0.45} textAnchor="middle" fontFamily={FONT_HAND} fontWeight={700} fontSize={size * 0.55} fill={dark ? "#ddd" : C.inkSoft}>
          {sub}
        </text>
      )}
    </g>
  );
};

const fmt = (v: number, dec: number) => {
  const s = v.toFixed(dec);
  const [i, d] = s.split(".");
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (d ? "." + d : "");
};

const Chart: React.FC<{ pts: number[]; w: number; h: number; k: number; color?: string; chalk?: boolean; caption?: string }> = ({ pts, w, h, k, color, chalk, caption }) => {
  const col = color ?? (pts[pts.length - 1] >= pts[0] ? C.green : C.red);
  const ink = chalk ? "#f4f1e6" : C.ink;
  const xy = pts.map((v, i) => [(i / (pts.length - 1)) * w, -v * h] as const);
  const segs = xy.slice(1).map((p, i) => Math.hypot(p[0] - xy[i][0], p[1] - xy[i][1]));
  const total = segs.reduce((a, b) => a + b, 0);
  let left = total * k;
  const shown: (readonly [number, number])[] = [xy[0]];
  for (let i = 0; i < segs.length && left > 0; i++) {
    const f = Math.min(1, left / segs[i]);
    shown.push([xy[i][0] + (xy[i + 1][0] - xy[i][0]) * f, xy[i][1] + (xy[i + 1][1] - xy[i][1]) * f]);
    left -= segs[i];
  }
  const end = shown[shown.length - 1];
  const prev = shown[shown.length - 2] ?? xy[0];
  const ang = (Math.atan2(end[1] - prev[1], end[0] - prev[0]) * 180) / Math.PI;
  return (
    <g>
      <line x1={0} y1={0} x2={w + 20} y2={0} stroke={ink} strokeWidth={5} strokeLinecap="round" />
      <line x1={0} y1={0} x2={0} y2={-h - 30} stroke={ink} strokeWidth={5} strokeLinecap="round" />
      {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={0} y1={-g * h} x2={w} y2={-g * h} stroke={ink} strokeOpacity={0.18} strokeWidth={3} strokeDasharray="10 12" />)}
      <polyline points={shown.map((p) => p.join(",")).join(" ")} fill="none" stroke={col} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
      {k > 0.02 && <path d="M -30 -22 L 6 0 L -30 22 Z" fill={col} transform={`translate(${end[0]} ${end[1]}) rotate(${ang})`} />}
      {caption && <text x={w / 2} y={60} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={36} fill={ink}>{caption}</text>}
    </g>
  );
};

function camTransform(cam: Cam | undefined, k: number) {
  let z = 1, cx = W / 2, cy = H / 2;
  const e = Easing.inOut(Easing.sin)(k);
  if (!cam || cam === "in") z = 1 + 0.06 * e;
  else if (cam === "out") z = 1.08 - 0.08 * e;
  else if (cam === "left") { z = 1.1; cx = W / 2 + 70 - 140 * e; }
  else if (cam === "right") { z = 1.1; cx = W / 2 - 70 + 140 * e; }
  else if (cam === "still") z = 1;
  else {
    const z0 = cam.z0 ?? 1;
    const ee = Easing.inOut(Easing.cubic)(clamp01(k * 1.6));
    z = z0 + (cam.z - z0) * ee;
    cx = W / 2 + (cam.x - W / 2) * ee;
    cy = H / 2 + (cam.y - H / 2) * ee;
  }
  cx = Math.max(W / 2 / z, Math.min(W - W / 2 / z, cx));
  cy = Math.max(H / 2 / z, Math.min(H - H / 2 / z, cy));
  return `translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`;
}

export const itemStart = (it: Item) => it.at ?? 0;

const ItemView: React.FC<{ it: Item; t: number; dur: number; cast: Record<string, Look>; idx: number }> = ({ it, t, dur, cast, idx }) => {
  const { fps } = useVideoConfig();
  const start = itemStart(it) * dur;
  if (t < start) return null;
  const lt = t - start;
  const enter = (it as any).enter ?? (start > 0 ? (it.k === "char" ? "hop" : "pop") : "none");
  const spr = enter === "none" ? 1 : spring({ frame: lt * fps, fps, config: { damping: 13, stiffness: 170, mass: 0.8 } });
  let dx = 0, dy = 0, sc = 1, op = 1, sy = 1, rotX = 0;
  if (enter === "pop") {
    sc = spr;
    // squash & stretch as it lands
    sy = 1 + Math.sin(Math.min(1, lt / 0.45) * Math.PI) * 0.1 * Math.exp(-lt * 3);
  }
  if (enter === "hop") { dy = (1 - spr) * 90; op = clamp01(lt / 0.15); }
  // signs and labels swing in like they hang from a nail: a damped pendulum
  if ((it.k === "label" || it.k === "sign" || it.k === "counter") && start > 0) rotX = 14 * Math.exp(-lt * 4.5) * Math.cos(lt * 11);
  if (enter === "drop") dy = -(1 - spr) * 600;
  if (enter === "up") dy = (1 - spr) * 500;
  if (enter === "left") dx = -(1 - spr) * 1300;
  if (enter === "right") dx = (1 - spr) * 1300;
  if (enter === "fade") op = clamp01(lt / 0.4);

  let x = (it as any).x as number;
  let y = (it as any).y as number | undefined;
  let body: React.ReactNode = null;

  if (it.k === "char") {
    const look = cast[it.who];
    if (!look) throw new Error(`Unknown cast member ${it.who}`);
    let walking = false;
    if (it.walk) {
      const [x0, x1, endFrac = 0.55] = it.walk;
      const wEnd = endFrac * dur;
      const kk = clamp01((t - start) / Math.max(0.1, wEnd - start));
      x = x0 + (x1 - x0) * kk;
      walking = kk > 0 && kk < 1;
    }
    const ex = it.exAt && t >= it.exAt[0] * dur ? it.exAt[1] : it.ex;
    const poseKeys = typeof it.pose === "object" ? it.pose.map((p) => ({ ...p, at: p.at * dur })) : it.pose;
    const cs = it.s ?? 1.55;
    body = (
      <g>
      {(y ?? 900) >= 860 && <ellipse cx={0} cy={4} rx={50 * cs} ry={9 * cs} fill="#000" opacity={0.16} />}
      <g transform={`scale(${cs * (it.flip ? -1 : 1)} ${cs})`}>
        <Character look={look} t={t} expr={ex} pose={poseKeys} talk={it.talk} walking={walking} seed={idx * 1.7}
          held={it.hold ? <g transform={`scale(${it.hold.s ?? 0.4}) rotate(${it.hold.rot ?? 0})`}>{renderProp(it.hold, t, dur, cast)}</g> : undefined} />
      </g>
      </g>
    );
    y = y ?? 900;
  } else if (it.k === "prop") {
    const rot = (it.rot ?? 0) + (it.spin ? Math.sin(t * 2) * 6 : 0);
    body = <g transform={`rotate(${rot}) scale(${it.s ?? 1})`}>{renderProp(it, lt, dur - start, cast)}</g>;
    y = y ?? 900;
  } else if (it.k === "label") {
    body = <Label text={it.text} size={it.size ?? 44} tone={it.tone ?? "yellow"} rot={it.rot ?? -4} />;
  } else if (it.k === "sign") {
    body = <Sign text={it.text} sub={it.sub} size={it.size ?? 48} dark={it.dark} />;
  } else if (it.k === "counter") {
    const kk = Easing.out(Easing.cubic)(clamp01(lt / Math.max(0.6, (dur - start) * 0.5)));
    const v = it.from + (it.to - it.from) * kk;
    const text = `${it.prefix ?? ""}${fmt(v, it.dec ?? 0)}${it.suffix ?? ""}`;
    body = <Label text={text} size={it.size ?? 90} tone={it.tone ?? "white"} rot={0} />;
  } else if (it.k === "chart") {
    const kk = clamp01(lt / Math.max(0.8, (dur - start) * 0.6));
    body = <Chart pts={it.pts} w={it.w} h={it.h} k={Easing.inOut(Easing.quad)(kk)} color={it.color} chalk={it.chalk} caption={it.caption} />;
    if (enter === "pop") sc = 1;
  } else if (it.k === "text") {
    body = (
      <text x={0} y={0} textAnchor="middle" fontFamily={it.font === "marker" ? FONT_MARKER : FONT_HAND} fontWeight={700} fontSize={it.size ?? 64} fill={it.color ?? C.ink}>
        {it.text}
      </text>
    );
  }
  return (
    <g transform={`translate(${x + dx} ${(y ?? 0) + dy}) rotate(${rotX}) scale(${sc * sy} ${sc * (2 - sy)})`} opacity={op}>
      {body}
    </g>
  );
};

export const CardView: React.FC<{ scene: SceneT; t: number; dur: number }> = ({ scene, t, dur }) => {
  const reveal = Math.min(1.4, dur * 0.45);
  if (scene.chapter) {
    const [tag, title] = scene.chapter.split("|");
    const o1 = clamp01(t / 0.3);
    const o2 = clamp01((t - 0.25) / 0.5);
    return (
      <AbsoluteFill style={{ background: "#0c0c0c", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <div style={{ fontFamily: isTelugu(tag) ? FONT_TE : FONT_MARKER, color: C.yellow, fontSize: 46, letterSpacing: isTelugu(tag) ? 0 : 4, opacity: o1, transform: `translateY(${(1 - o1) * 20}px)` }}>{tag}</div>
        <div style={{ fontFamily: isTelugu(title) ? FONT_TE : FONT_HAND, fontWeight: 700, color: "#fff", fontSize: isTelugu(title) ? 96 : 110, marginTop: 10, opacity: o2, transform: `translateY(${(1 - o2) * 24}px)` }}>{title}</div>
      </AbsoluteFill>
    );
  }
  const text = scene.title ?? scene.card ?? "";
  const words = text.split(" ");
  const big = !!scene.title;
  return (
    <AbsoluteFill style={{ background: "#0c0c0c", alignItems: "center", justifyContent: "center", padding: "0 180px" }}>
      <div style={{ fontFamily: isTelugu(text) ? FONT_TE : big ? FONT_MARKER : FONT_HAND, fontWeight: 700, color: "#fff", fontSize: isTelugu(text) ? (big ? 96 : 66) : big ? 120 : 78, textAlign: "center", lineHeight: isTelugu(text) ? 1.5 : 1.2 }}>
        {words.map((w, i) => {
          const o = clamp01((t - (i / words.length) * reveal) / 0.18);
          return (
            <span key={i} style={{ opacity: o, display: "inline-block", marginRight: "0.28em", transform: `translateY(${(1 - o) * 12}px)`, color: big && /[0-9$€]/.test(w) ? C.yellow : undefined }}>
              {w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Camera for the current auto-coverage shot.
function shotTransform(scene: SceneT, shots: Shot[], t: number, dur: number) {
  const sh = shots.find((s) => t >= s.s && t < s.e) ?? shots[shots.length - 1];
  if (sh.kind === "wide") return camTransform(scene.cam, clamp01(t / dur));
  const ks = clamp01((t - sh.s) / Math.max(0.1, sh.e - sh.s));
  const push = 1 + 0.045 * Easing.out(Easing.quad)(ks); // slow push-in inside every shot
  let z: number, cx: number, cy: number;
  if (sh.kind === "box") { z = sh.z; cx = sh.cx; cy = sh.cy; }
  else {
    const it = (scene.items ?? [])[sh.idx] as Extract<Item, { k: "char" }>;
    const s = it.s ?? 1.55;
    z = Math.max(1.25, Math.min(1.75, (sh.z * 1.55) / s));
    cx = charX(it, t, dur) + (ks - 0.5) * 30; // tiny lateral drift
    cy = (it.y ?? 900) - 185 * s;
    // don't slice another character's face at the frame edge: nudge the frame so they're out
    const hw = W / 2 / (z * push);
    let shift = 0;
    (scene.items ?? []).forEach((o, j) => {
      if (o.k !== "char" || j === sh.idx || (o.at ?? 0) * dur > t) return;
      const os = o.s ?? 1.55, ox = charX(o, t, dur);
      const h0 = ox - 66 * os, h1 = ox + 66 * os;
      if (h0 < cx - hw && h1 > cx - hw) shift = Math.max(shift, h1 - (cx - hw) + 12);
      if (h0 < cx + hw && h1 > cx + hw) shift = Math.min(shift, h0 - (cx + hw) - 12);
    });
    if (Math.abs(shift) < 320) cx += shift;
  }
  z *= push;
  cx = Math.max(W / 2 / z, Math.min(W - W / 2 / z, cx));
  cy = Math.max(H / 2 / z, Math.min(H - H / 2 / z, cy));
  return `translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`;
}

// Moments that deserve a small camera jolt: a shocked/angry reaction or a red label slamming in.
function shakeTimes(scene: SceneT, dur: number) {
  const out: number[] = [];
  for (const it of scene.items ?? []) {
    const a = it as any;
    if (it.k === "char" && it.exAt && (it.exAt[1] === "shock" || it.exAt[1] === "angry")) out.push(it.exAt[0] * dur);
    else if (it.k === "char" && (it.at ?? 0) > 0 && it.ex === "shock") out.push((it.at ?? 0) * dur);
    else if (it.k === "label" && a.tone === "red" && (it.at ?? 0) > 0) out.push((it.at ?? 0) * dur);
  }
  return out;
}

export const WHIP = 7; // frames of a whip-pan between two different places

export const SceneView: React.FC<{ scene: SceneT; dur: number; cast: Record<string, Look>; whipIn?: boolean; whipOut?: boolean; frames?: number }> = ({
  scene, dur, cast, whipIn, whipOut, frames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const id = React.useId().replace(/:/g, "");
  const lead = whipIn ? WHIP : 0;
  const t = Math.max(0, (frame - lead) / fps);
  const shots = React.useMemo(() => planShots(scene, dur), [scene, dur]);
  const shakes = React.useMemo(() => shakeTimes(scene, dur), [scene, dur]);
  if (scene.card || scene.chapter || scene.title) return <CardView scene={scene} t={t} dur={dur} />;

  // whip-pan: incoming slides in from the right, outgoing slides off to the left, both smeared
  let wx = 0, blur = 0;
  if (whipIn && frame < lead) {
    const p = Easing.out(Easing.cubic)((frame + 1) / (lead + 1));
    wx = (1 - p) * W; blur = (1 - p) * 70;
  }
  const total = frames ?? Math.round((dur * fps)) + lead;
  if (whipOut && frame >= total - WHIP) {
    const p = Easing.in(Easing.cubic)((frame - (total - WHIP) + 1) / (WHIP + 1));
    wx = -p * W; blur = p * 70;
  }

  let shx = 0, shy = 0;
  for (const s of shakes) {
    const d = t - s;
    if (d >= 0 && d < 0.4) {
      const a = 14 * (1 - d / 0.4);
      shx += Math.sin(d * 90) * a; shy += Math.cos(d * 77) * a * 0.6;
    }
  }

  return (
    <AbsoluteFill style={{ background: wx !== 0 ? "transparent" : "#000", transform: wx ? `translateX(${wx}px)` : undefined, filter: blur > 0.5 ? `url(#wb${id})` : undefined }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id={`wb${id}`} x="-20%" y="0" width="140%" height="100%"><feGaussianBlur stdDeviation={`${blur} 0`} /></filter>
      </svg>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <g transform={`translate(${shx} ${shy}) ${shotTransform(scene, shots, t, dur)}`}>
          <Background name={scene.bg ?? "paper"} t={t} />
          {(scene.items ?? []).map((it, i) => <ItemView key={i} it={it} t={t} dur={dur} cast={cast} idx={i} />)}
        </g>
      </svg>
      <Img src={staticFile("grain.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", mixBlendMode: "multiply", opacity: 0.5 }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(20,10,0,0.28) 100%)" }} />
      {!whipIn && <AbsoluteFill style={{ background: "#000", opacity: interpolate(frame, [0, 3], [0.35, 0], { extrapolateRight: "clamp" }) }} />}
    </AbsoluteFill>
  );
};
