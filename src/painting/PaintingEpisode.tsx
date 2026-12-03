// "Living paintings" episode engine: public-domain paintings animated with 2.5D camera moves, grades and effects,
// timed to the narration (timings.json from tts/narrate_te_maya.py). One shot list per episode (src/painting/<id>.ts).
// Separate from the stickman engine; nothing in src/*.tsx is used or changed.
import React from "react";
import {
  AbsoluteFill, Audio, Easing, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import { loadFont as loadTelugu } from "@remotion/google-fonts/NotoSerifTelugu";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";

const { fontFamily: TELUGU } = loadTelugu();
const { fontFamily: CINZEL } = loadCinzel();
const W = 1920, H = 1080;
export const FPS = 30;

export type Cam = { x: number; y: number; s: number };
export type Grade = "warm" | "memory" | "sorrow" | "night" | "fire" | "divine" | "storm" | "dim";
export type Fx = "flash" | "glow" | "embers" | "rain" | "shake" | "rays" | "petals";
export type Shot = {
  img: string;                 // file in public/<dir>/ without .jpg
  from: Cam; to: Cam;
  frame?: boolean;             // contain the painting in a gold frame over a blurred copy (small or portrait images)
  grade?: Grade; fx?: Fx[];
  at?: number;                 // split point inside the line (0..1) when a line has two shots; the second shot starts here
};
export type Overlay = { line: number; at?: number; kind: "verse" | "big" | "list"; text: string | string[]; sub?: string };
export type LineKind = "line" | "card" | "title" | "chapter";
export type EpisodeDef = {
  dir: string; audio: string;
  lines: string[]; kinds: LineKind[];
  shots: Shot[][];             // shots[i] = the shots for narration line i (one or two)
  overlays?: Overlay[];
  imgSize: Record<string, [number, number]>;
  scenes: { s: number; e: number }[]; total: number;
  titleSub?: string; tail: number; credits: string;
  music?: string; musicVolume?: number;
};

// ------------------------------------------------------------------ timeline
type Placed = Shot & { t0: number; t1: number; line: number };
function place(ep: EpisodeDef): Placed[] {
  const sc = ep.scenes;
  const start = (i: number) => (i === 0 ? 0 : sc[i].s - 0.19);
  const end = (i: number) => (i + 1 < sc.length ? sc[i + 1].s - 0.19 : ep.total + ep.tail);
  const out: Placed[] = [];
  ep.shots.forEach((list, i) => {
    list.forEach((sh, k) => {
      const a = sh.at !== undefined ? sc[i].s + (sc[i].e - sc[i].s) * sh.at : start(i);
      const nx = list[k + 1];
      const b = nx && nx.at !== undefined ? sc[i].s + (sc[i].e - sc[i].s) * nx.at : end(i);
      out.push({ ...sh, t0: a, t1: b, line: i });
    });
  });
  // merge consecutive shots of the same image so a held painting does not crossfade into itself
  return out;
}

const XF = 0.6;

function camRect(ep: EpisodeDef, img: string, c: Cam, frame: boolean) {
  const [iw, ih] = ep.imgSize[img];
  if (frame) {
    const base = Math.min((W * 0.86) / iw, (H * 0.84) / ih);
    const k = base * c.s, w = iw * k, h = ih * k;
    return { left: W / 2 - c.x * w + (0.5 * w - w / 2), top: H / 2 - c.y * h + (0.5 * h - h / 2), width: w, height: h, k };
  }
  const base = Math.max(W / iw, H / ih) * 1.02;
  const k = base * c.s, w = iw * k, h = ih * k;
  let left = W / 2 - c.x * w, top = H / 2 - c.y * h;
  left = Math.min(0, Math.max(W - w, left));
  top = Math.min(0, Math.max(H - h, top));
  return { left, top, width: w, height: h, k };
}

const GRADE: Record<Grade, string> = {
  warm: "sepia(0.16) saturate(1.08) contrast(1.04)",
  memory: "sepia(0.7) saturate(0.7) brightness(0.92) contrast(0.95)",
  sorrow: "saturate(0.45) brightness(0.7) contrast(1.05) hue-rotate(-8deg)",
  night: "brightness(0.34) saturate(0.6) hue-rotate(195deg) sepia(0.2)",
  fire: "sepia(0.25) saturate(1.25) contrast(1.08)",
  divine: "sepia(0.2) saturate(1.15) brightness(1.08) contrast(1.02)",
  storm: "saturate(0.5) brightness(0.55) contrast(1.2) hue-rotate(-15deg)",
  dim: "blur(7px) brightness(0.35) saturate(0.8)",
};

const ShotLayer: React.FC<{ ep: EpisodeDef; sh: Placed; t: number }> = ({ ep, sh, t }) => {
  if (t < sh.t0 - XF || t > sh.t1 + XF) return null;
  const p = interpolate(t, [sh.t0 - XF / 2, sh.t1 + XF / 2], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.sin),
  });
  const cam: Cam = {
    x: sh.from.x + (sh.to.x - sh.from.x) * p, y: sh.from.y + (sh.to.y - sh.from.y) * p, s: sh.from.s + (sh.to.s - sh.from.s) * p,
  };
  const opacity = interpolate(t, [sh.t0 - XF / 2, sh.t0 + XF / 2, sh.t1 - XF / 2, sh.t1 + XF / 2], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const fx = sh.fx ?? [];
  let filter = GRADE[sh.grade ?? "warm"];
  if (sh.grade === "fire") {
    const b = interpolate(t, [sh.t0, sh.t0 + 2.2], [0.4, 1.02], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    filter = `sepia(0.25) saturate(1.25) contrast(1.08) brightness(${b})`;
  }
  let dx = 0, dy = 0;
  if (fx.includes("shake")) {
    const a = interpolate(t, [sh.t0, sh.t0 + 0.4, sh.t1], [0, 9, 2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    dx = Math.sin(t * 47) * a; dy = Math.cos(t * 39) * a * 0.7;
  }
  const src = staticFile(`${ep.dir}/${sh.img}.jpg`);
  const r = camRect(ep, sh.img, cam, !!sh.frame);
  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden", transform: `translate(${dx}px, ${dy}px)` }}>
      {sh.frame && (
        <Img src={src} style={{ position: "absolute", ...coverRect(ep, sh.img, 1.15 + 0.05 * p), filter: `blur(28px) brightness(0.42) saturate(0.9)` }} />
      )}
      <Img src={src} style={{
        position: "absolute", left: r.left, top: r.top, width: r.width, height: r.height, filter,
        boxShadow: sh.frame ? "0 0 0 3px #b8893c, 0 0 0 9px rgba(20,12,4,0.85), 0 0 0 11px #8a6428, 0 20px 60px rgba(0,0,0,0.8)" : undefined,
      }} />
      {fx.includes("flash") && <Flash t={t - sh.t0} />}
      {fx.includes("glow") && <FireGlow t={t} strength={interpolate(t, [sh.t0, sh.t1], [0.15, 0.6], { extrapolateRight: "clamp" })} />}
      {fx.includes("embers") && <><FireGlow t={t} strength={0.55} /><Embers t={t - sh.t0} /></>}
      {fx.includes("rain") && <Rain t={t} />}
      {fx.includes("rays") && <Rays t={t} />}
      {fx.includes("petals") && <Petals t={t - sh.t0} />}
    </AbsoluteFill>
  );
};

function coverRect(ep: EpisodeDef, img: string, s: number) {
  const [iw, ih] = ep.imgSize[img];
  const k = Math.max(W / iw, H / ih) * s, w = iw * k, h = ih * k;
  return { left: (W - w) / 2, top: (H - h) / 2, width: w, height: h };
}

// ------------------------------------------------------------------ effects
const Flash: React.FC<{ t: number }> = ({ t }) => {
  const o = interpolate(t, [-0.3, 0, 1.4], [0, 0.8, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, rgba(255,226,150,1) 0%, rgba(255,190,90,0.5) 35%, rgba(0,0,0,0) 70%)", opacity: o, mixBlendMode: "screen" }} />;
};
const FireGlow: React.FC<{ t: number; strength: number }> = ({ t, strength }) => {
  const f = 0.82 + 0.1 * Math.sin(t * 13.1) + 0.06 * Math.sin(t * 7.3 + 1.7) + 0.04 * Math.sin(t * 23.9);
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse 55% 60% at 50% 72%, rgba(255,140,40,0.9) 0%, rgba(255,90,20,0.35) 40%, rgba(0,0,0,0) 75%)", opacity: strength * f, mixBlendMode: "screen" }} />;
};
const Embers: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>{Array.from({ length: 110 }).map((_, i) => {
    const life = 3 + random(`l${i}`) * 3, ph = ((t + random(`p${i}`) * life) % life) / life;
    const x = W * (0.3 + 0.4 * random(`x${i}`)) + Math.sin(t * 1.6 + i) * 30 * ph, y = H * 0.88 - ph * H * (0.75 + 0.3 * random(`h${i}`));
    const r = 3 + random(`r${i}`) * 5;
    return <div key={i} style={{ position: "absolute", left: x, top: y, width: r, height: r, borderRadius: "50%", background: "rgb(255,190,90)", boxShadow: "0 0 10px 3px rgba(255,120,30,0.8)", opacity: Math.sin(ph * Math.PI) * 0.9 }} />;
  })}</AbsoluteFill>
);
const Rain: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ background: "rgba(40,60,80,0.18)" }}>{Array.from({ length: 160 }).map((_, i) => {
    const sp = 1.2 + random(`rs${i}`) * 0.8, ph = ((t * sp + random(`rp${i}`)) % 1);
    return <div key={i} style={{ position: "absolute", left: random(`rx${i}`) * (W + 200) - 100 + ph * 60, top: ph * (H + 120) - 120, width: 1.6, height: 38 + random(`rl${i}`) * 30,
      background: "linear-gradient(180deg, rgba(220,235,255,0), rgba(220,235,255,0.55))", transform: "rotate(9deg)" }} />;
  })}</AbsoluteFill>
);
const Rays: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ mixBlendMode: "screen", opacity: 0.55 + 0.1 * Math.sin(t * 1.3) }}>
    <div style={{ position: "absolute", left: W / 2 - 1400, top: -900, width: 2800, height: 2800, transform: `rotate(${t * 4}deg)`,
      background: "repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,225,150,0.20) 0deg 4deg, rgba(0,0,0,0) 4deg 15deg)",
      maskImage: "radial-gradient(circle, black 0%, transparent 55%)", WebkitMaskImage: "radial-gradient(circle, black 0%, transparent 55%)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 35%, rgba(255,235,180,0.55) 0%, rgba(0,0,0,0) 45%)" }} />
  </AbsoluteFill>
);
const Petals: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>{Array.from({ length: 60 }).map((_, i) => {
    const life = 5 + random(`pl${i}`) * 4, ph = ((t + random(`pp${i}`) * life) % life) / life;
    const x = random(`px${i}`) * W + Math.sin(t * 1.1 + i) * 60, y = -40 + ph * (H + 80);
    const c = ["#ff8a3d", "#ffcf4a", "#e8455a", "#ffffff"][i % 4];
    return <div key={i} style={{ position: "absolute", left: x, top: y, width: 14, height: 9, borderRadius: "50% 50% 50% 0", background: c,
      transform: `rotate(${t * 90 + i * 37}deg)`, opacity: 0.85 }} />;
  })}</AbsoluteFill>
);
const Dust: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>{Array.from({ length: 40 }).map((_, i) => {
    const x = ((random(`dx${i}`) * W + t * (8 + random(`dv${i}`) * 14)) % (W + 40)) - 20;
    const y = (random(`dy${i}`) * H + Math.sin(t * 0.4 + i) * 25 - t * 4) % H;
    const r = 1.5 + random(`dr${i}`) * 2.5;
    return <div key={i} style={{ position: "absolute", left: x, top: (y + H) % H, width: r, height: r, borderRadius: "50%", background: "rgba(255,228,170,0.9)",
      opacity: 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.3 + i * 2.1)) }} />;
  })}</AbsoluteFill>
);
const Grain: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ opacity: 0.05, mixBlendMode: "overlay" }}>
    <svg width={W} height={H}><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={3} /></filter>
      <rect width="100%" height="100%" filter="url(#g)" /></svg>
  </AbsoluteFill>
);

// ------------------------------------------------------------------ text
const fadeIn = (t: number, a: number, b: number, fi = 0.35, fo = 0.3) =>
  interpolate(t, [a - 0.05, a + fi, b - fo, b], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const Subtitle: React.FC<{ ep: EpisodeDef; t: number }> = ({ ep, t }) => {
  const sc = ep.scenes;
  const i = sc.findIndex((s, k) => t >= s.s - 0.1 && t < (k + 1 < sc.length ? sc[k + 1].s - 0.15 : s.e + 0.4));
  if (i < 0 || ep.kinds[i] !== "line") return null;
  const b = i + 1 < sc.length ? sc[i + 1].s - 0.15 : sc[i].e + 0.4;
  return (
    <div style={{ position: "absolute", left: 150, right: 150, bottom: 64, textAlign: "center", opacity: fadeIn(t, sc[i].s - 0.1, b, 0.25, 0.25),
      fontFamily: TELUGU, fontSize: 44, lineHeight: 1.5, color: "#fff7e6", fontWeight: 600,
      textShadow: "0 2px 6px rgba(0,0,0,0.95), 0 0 24px rgba(0,0,0,0.7)" }}>{ep.lines[i]}</div>
  );
};

const Cards: React.FC<{ ep: EpisodeDef; t: number }> = ({ ep, t }) => {
  const sc = ep.scenes;
  return <>{ep.kinds.map((k, i) => {
    if (k === "line") return null;
    const a = sc[i].s - 0.25, b = i + 1 < sc.length ? sc[i + 1].s - 0.1 : sc[i].e + 0.5;
    if (t < a - 0.1 || t > b + 0.1) return null;
    const o = fadeIn(t, a, b, 0.5, 0.4);
    const s = interpolate(t, [a, b], [0.96, 1.03]);
    const text = ep.lines[i];
    if (k === "card") return (
      <AbsoluteFill key={i} style={{ background: `rgba(6,4,2,${0.92 * o})`, alignItems: "center", justifyContent: "center" }}>
        <div style={{ opacity: o, transform: `scale(${s})`, maxWidth: 1400, textAlign: "center", fontFamily: TELUGU, fontSize: 58, lineHeight: 1.6, color: "#f3e2bf",
          textShadow: "0 0 30px rgba(255,170,70,0.25)" }}>{text}</div>
      </AbsoluteFill>
    );
    if (k === "title") {
      const [name, ...rest] = text.split(". ");
      return (
        <AbsoluteFill key={i} style={{ alignItems: "center", justifyContent: "center", opacity: o }}>
          <div style={{ transform: `scale(${s})`, textAlign: "center" }}>
            <div style={{ fontFamily: TELUGU, fontSize: 150, fontWeight: 700, color: "#f4c76b", textShadow: "0 0 40px rgba(255,170,60,0.55), 0 4px 10px rgba(0,0,0,0.9)" }}>{name}</div>
            <div style={{ width: 560, height: 2, margin: "8px auto 20px", background: "linear-gradient(90deg, transparent, #e7b65a, transparent)" }} />
            <div style={{ fontFamily: TELUGU, fontSize: 52, color: "#f1dcb0", textShadow: "0 2px 8px rgba(0,0,0,0.9)" }}>{rest.join(". ").replace(/\.$/, "")}</div>
            {ep.titleSub && <div style={{ fontFamily: CINZEL, fontSize: 28, letterSpacing: 10, color: "#d9c08e", marginTop: 26 }}>{ep.titleSub}</div>}
          </div>
        </AbsoluteFill>
      );
    }
    const [num, ...name] = text.split(". ");
    return (
      <AbsoluteFill key={i} style={{ alignItems: "center", justifyContent: "center", opacity: o }}>
        <div style={{ transform: `scale(${s})`, textAlign: "center", padding: "36px 90px", background: "radial-gradient(ellipse, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 70%)" }}>
          <div style={{ fontFamily: TELUGU, fontSize: 40, color: "#e2c48a", letterSpacing: 2 }}>{num}</div>
          <div style={{ width: 320, height: 2, margin: "14px auto", background: "linear-gradient(90deg, transparent, #e7b65a, transparent)" }} />
          <div style={{ fontFamily: TELUGU, fontSize: 92, fontWeight: 700, color: "#f6d48a", textShadow: "0 0 30px rgba(255,170,60,0.45), 0 3px 10px rgba(0,0,0,0.95)" }}>{name.join(". ").replace(/\.$/, "")}</div>
        </div>
      </AbsoluteFill>
    );
  })}</>;
};

const Overlays: React.FC<{ ep: EpisodeDef; t: number }> = ({ ep, t }) => {
  const sc = ep.scenes;
  return <>{(ep.overlays ?? []).map((ov, k) => {
    const i = ov.line;
    const a = sc[i].s + (sc[i].e - sc[i].s) * (ov.at ?? 0.1), b = i + 1 < sc.length ? sc[i + 1].s - 0.2 : sc[i].e;
    if (t < a - 0.1 || t > b + 0.1) return null;
    const o = fadeIn(t, a, b, 0.6, 0.4);
    if (ov.kind === "verse") return (
      <div key={k} style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center", opacity: o, fontFamily: TELUGU, fontSize: 40, lineHeight: 1.7,
        color: "#ffd98a", textShadow: "0 0 18px rgba(255,170,60,0.6), 0 2px 6px rgba(0,0,0,0.95)" }}>
        {(Array.isArray(ov.text) ? ov.text : [ov.text]).map((l, j) => <div key={j}>{l}</div>)}
        {ov.sub && <div style={{ fontFamily: CINZEL, fontSize: 20, letterSpacing: 6, color: "#e9d6ae", marginTop: 8 }}>{ov.sub}</div>}
      </div>
    );
    if (ov.kind === "big") {
      const n = ov.text as string;
      const m = n.match(/^(\d[\d,]*)(.*)$/);
      let shown = n;
      if (m) { const v = Math.round(parseInt(m[1].replace(/,/g, "")) * Math.min(1, (t - a) / 1.6)); shown = v.toLocaleString("en-IN") + m[2]; }
      return (
        <AbsoluteFill key={k} style={{ alignItems: "center", justifyContent: "center", opacity: o }}>
          <div style={{ fontFamily: CINZEL, fontSize: 130, fontWeight: 700, color: "#f4c76b", textShadow: "0 0 40px rgba(255,170,60,0.55), 0 4px 10px rgba(0,0,0,0.9)" }}>{shown}</div>
          {ov.sub && <div style={{ fontFamily: TELUGU, fontSize: 46, color: "#f1dcb0", textShadow: "0 2px 8px rgba(0,0,0,0.9)" }}>{ov.sub}</div>}
        </AbsoluteFill>
      );
    }
    const items = ov.text as string[];
    return (
      <AbsoluteFill key={k} style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", gap: 22, flexWrap: "wrap", justifyContent: "center", maxWidth: 1700 }}>
          {items.map((it, j) => {
            const oj = fadeIn(t, a + j * 0.45, b, 0.4, 0.4);
            return <div key={j} style={{ opacity: oj, transform: `translateY(${(1 - oj) * 20}px)`, padding: "18px 26px", minWidth: 190, textAlign: "center",
              background: "linear-gradient(180deg, #d9b26a, #a97c3a)", borderRadius: 10, boxShadow: "0 8px 24px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(255,240,200,0.5)",
              fontFamily: TELUGU, fontSize: 40, fontWeight: 700, color: "#3a2208" }}>{it}</div>;
          })}
        </div>
      </AbsoluteFill>
    );
  })}</>;
};

const Closing: React.FC<{ ep: EpisodeDef; t: number }> = ({ ep, t }) => {
  const o = interpolate(t, [ep.total + 0.3, ep.total + 1.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", bottom: 26, left: 0, right: 0, textAlign: "center", opacity: o * 0.85, fontFamily: "sans-serif", fontSize: 17, color: "rgba(255,240,215,0.9)",
      textShadow: "0 1px 4px rgba(0,0,0,0.9)" }}>{ep.credits}</div>
  );
};

export const PaintingEpisode: React.FC<{ ep: EpisodeDef }> = ({ ep }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const placed = React.useMemo(() => place(ep), [ep]);
  return (
    <AbsoluteFill style={{ background: "#0b0704" }}>
      {placed.map((s, i) => <ShotLayer key={i} ep={ep} sh={s} t={t} />)}
      <Dust t={t} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.62) 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 72%, rgba(0,0,0,0.55) 100%)" }} />
      <Grain frame={frame} />
      <Overlays ep={ep} t={t} />
      <Cards ep={ep} t={t} />
      <Subtitle ep={ep} t={t} />
      <Closing ep={ep} t={t} />
      <Audio src={staticFile(ep.audio)} />
      {ep.music && <Audio src={staticFile(ep.music)} volume={ep.musicVolume ?? 0.12} loop />}
    </AbsoluteFill>
  );
};
