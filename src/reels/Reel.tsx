// Documentary-style Instagram reel engine (9:16). Separate from src/painting (not imported, not changed).
// Look: colour rooms, object/specimen shots, top-left word-by-word titles, Sanskrit verse cards,
// and one paper overlay on every frame (fold crease, 7 punch holes, grain, warm vignette).
import React from "react";
import {
  AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame,
} from "remotion";
import { loadFont as loadRama } from "@remotion/google-fonts/Ramabhadra";
import { loadFont as loadTeSans } from "@remotion/google-fonts/NotoSansTelugu";
import { loadFont as loadDeva } from "@remotion/google-fonts/TiroDevanagariSanskrit";
import { loadFont as loadHiSans } from "@remotion/google-fonts/NotoSansDevanagari";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";

const { fontFamily: RAMA } = loadRama();
const { fontFamily: TE_SANS } = loadTeSans();
const { fontFamily: DEVA } = loadDeva();
const { fontFamily: HI_SANS } = loadHiSans();
const { fontFamily: CINZEL } = loadCinzel();

export const W = 1080, H = 1920, FPS = 30;

export type Room = "M" | "T" | "B" | "X" | "G";
export type Tone = "R" | "G" | "O";
export type Shot =
  | { kind: "full"; img: string; room: Room; zoom?: [number, number]; pan?: [number, number]; fx?: "smoke" | "fog" | "petals" }
  | { kind: "spec"; img: string; room: Room; label?: string; tilt?: number }
  | { kind: "verse"; lines: string[]; lit: number[]; ref: string; gloss: string }
  | { kind: "leaf"; room: Room; leaves: string[] };
export type Beat = { shot: Shot; small: string; big: string; tone: Tone; boom?: boolean };
export type ReelDef = {
  dir: string; voice: string; lang: "te" | "hi";
  beats: Beat[];
  timing: { lines: { s: number; e: number }[]; total: number };
  tail: number; music?: string;
};

const ROOM: Record<Room, { wall: string; wall2: string; grade: string; tint: string }> = {
  M: { wall: "#c99a3a", wall2: "#6e4a14", grade: "sepia(0.25) saturate(1.05) contrast(1.05)", tint: "rgba(201,140,40,0.10)" },
  T: { wall: "#2f6a63", wall2: "#0c2523", grade: "saturate(0.9) sepia(0.25) hue-rotate(115deg) brightness(0.72) contrast(1.25)", tint: "rgba(20,90,85,0.22)" },
  B: { wall: "#1d2d57", wall2: "#060b1c", grade: "brightness(0.62) saturate(0.6) hue-rotate(185deg) sepia(0.15)", tint: "rgba(15,30,80,0.30)" },
  X: { wall: "#6b1a22", wall2: "#1e0507", grade: "saturate(1.1) contrast(1.1) sepia(0.2)", tint: "rgba(110,10,20,0.22)" },
  G: { wall: "#d9a441", wall2: "#5a3608", grade: "saturate(1.15) brightness(1.05) sepia(0.15)", tint: "rgba(255,190,80,0.12)" },
};
const TONE: Record<Tone, { c: string; glow: string }> = {
  R: { c: "#ff5a48", glow: "rgba(255,60,40,0.85)" },
  G: { c: "#ffd36a", glow: "rgba(255,190,60,0.9)" },
  O: { c: "#ffa24a", glow: "rgba(255,130,40,0.85)" },
};
const XF = 0.32; // crossfade seconds

// --------------------------------------------------------------- pieces
const Wall: React.FC<{ room: Room }> = ({ room }) => {
  const r = ROOM[room];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 45% at 50% 48%, ${r.wall} 0%, ${r.wall2} 100%)` }}>
      {/* dark polished table across the lower quarter */}
      <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.76, bottom: 0,
        background: "linear-gradient(#2a1608 0%, #160b04 40%, #0b0602 100%)", boxShadow: "0 -6px 30px rgba(0,0,0,0.5)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: H * 0.76, height: 4, background: "rgba(255,210,150,0.25)" }} />
    </AbsoluteFill>
  );
};

const Full: React.FC<{ s: Extract<Shot, { kind: "full" }>; p: number }> = ({ s, p }) => {
  const r = ROOM[s.room];
  const [z0, z1] = s.zoom ?? [1.0, 1.12];
  const [px0, px1] = s.pan ?? [0, 0];
  const z = interpolate(p, [0, 1], [z0, z1]);
  const px = interpolate(p, [0, 1], [px0, px1]);
  const src = staticFile(s.img);
  return (
    <AbsoluteFill style={{ background: r.wall2 }}>
      <Img src={src} style={{ position: "absolute", inset: -80, width: W + 160, height: H + 160, objectFit: "cover",
        filter: `blur(38px) ${r.grade} brightness(0.7)`, transform: `scale(${1.05 + 0.05 * p})` }} />
      <div style={{ position: "absolute", left: 0, top: H * 0.22, width: W, height: H * 0.62, overflow: "hidden",
        WebkitMaskImage: "linear-gradient(transparent 0%, #000 14%, #000 84%, transparent 100%)",
        maskImage: "linear-gradient(transparent 0%, #000 14%, #000 84%, transparent 100%)" }}>
        <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", filter: r.grade,
          transform: `scale(${z * 1.25}) translateX(${px}px)` }} />
      </div>
      <AbsoluteFill style={{ background: r.tint, mixBlendMode: "multiply" }} />
      {s.room === "T" && <AbsoluteFill style={{ background: "rgba(10,52,50,0.42)" }} />}
      <AbsoluteFill style={{ background: "linear-gradient(rgba(0,0,0,0.45), transparent 30%, transparent 70%, rgba(0,0,0,0.5))" }} />
      {s.fx === "smoke" && <Img src={staticFile("reels/ahalya/smoke.jpg")} style={{ position: "absolute", left: 0, top: H * 0.25, width: W, height: H * 0.6,
        objectFit: "cover", mixBlendMode: "screen", opacity: 0.55, transform: `translateY(${-60 * p}px) scale(1.3)` }} />}
      {s.fx === "fog" && <Fog p={p} />}
      {s.fx === "petals" && <Petals p={p} />}
    </AbsoluteFill>
  );
};

const Spec: React.FC<{ s: Extract<Shot, { kind: "spec" }>; p: number }> = ({ s, p }) => {
  const r = ROOM[s.room];
  const z = interpolate(p, [0, 1], [1.0, 1.07]);
  return (
    <AbsoluteFill>
      <Wall room={s.room} />
      {/* spotlight */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 45% 30% at 50% 52%, rgba(255,235,190,0.35), transparent 70%)" }} />
      <div style={{ position: "absolute", left: W / 2, top: H * 0.53, transform: `translate(-50%,-50%) scale(${z}) rotate(${s.tilt ?? -1.2}deg)` }}>
        <div style={{ background: "#efe4cc", padding: 22, paddingBottom: s.label ? 70 : 22, boxShadow: "0 30px 60px rgba(0,0,0,0.6), 0 6px 14px rgba(0,0,0,0.4)" }}>
          <Img src={staticFile(s.img)} style={{ display: "block", maxWidth: 880, maxHeight: 820, minWidth: 680, objectFit: "contain",
            filter: `${r.grade.includes("brightness(0.6") ? "brightness(0.85)" : ""} contrast(1.04)` }} />
          {s.label && <div style={{ position: "absolute", left: 22, right: 22, bottom: 18, fontFamily: CINZEL, fontSize: 26,
            color: "#5a4630", letterSpacing: 1, textAlign: "center" }}>{s.label}</div>}
        </div>
      </div>
      {/* contact shadow on the table */}
      <div style={{ position: "absolute", left: W * 0.18, width: W * 0.64, top: H * 0.765, height: 40,
        background: "radial-gradient(ellipse at center, rgba(0,0,0,0.55), transparent 70%)" }} />
    </AbsoluteFill>
  );
};

const Verse: React.FC<{ s: Extract<Shot, { kind: "verse" }>; t: number; dur: number; lang: "te" | "hi" }> = ({ s, t, dur, lang }) => {
  // the lit words light up one by one over the spoken part
  const words = s.lines.map((l) => l.split(" "));
  let idx = 0;
  const total = s.lit.length;
  const speakEnd = dur * 0.85;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, #3a1f0c, #120804)" }}>
      <div style={{ position: "absolute", left: 56, right: 56, top: H * 0.3, padding: "70px 40px 60px",
        background: "linear-gradient(160deg,#f3e6c8,#e3cfa3 60%,#d8bf8c)", boxShadow: "0 40px 90px rgba(0,0,0,0.7)",
        borderRadius: 6, transform: `rotate(-0.8deg) scale(${interpolate(t, [0, dur], [1, 1.04])})` }}>
        <div style={{ position: "absolute", inset: 16, border: "2px solid rgba(140,40,20,0.55)", borderRadius: 4 }} />
        {words.map((ws, li) => (
          <div key={li} style={{ fontFamily: DEVA, fontSize: 50, whiteSpace: "nowrap", lineHeight: 1.5, textAlign: "center", color: "#6b4a2e" }}>
            {ws.map((w, wi) => {
              const k = idx++;
              const order = s.lit.indexOf(k);
              const on = order >= 0 && t > 0.2 + (order / total) * speakEnd;
              return <span key={wi} style={{ color: on ? "#a3170c" : order >= 0 ? "#8a6a4a" : "#9c8468",
                textShadow: on ? "0 0 18px rgba(255,170,60,0.9)" : "none", fontWeight: on ? 700 : 400 }}>{w} </span>;
            })}
          </div>
        ))}
        <div style={{ marginTop: 26, textAlign: "center", fontFamily: CINZEL, fontSize: 30, color: "#5a3a1e", letterSpacing: 2 }}>{s.ref}</div>
        <div style={{ marginTop: 14, textAlign: "center", fontFamily: lang === "te" ? TE_SANS : HI_SANS, fontSize: 36, color: "#3d2a18",
          opacity: interpolate(t, [dur * 0.45, dur * 0.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>{s.gloss}</div>
      </div>
    </AbsoluteFill>
  );
};

// A palm-leaf manuscript drawn in code, carrying the real verse text (no misattributed stock manuscripts).
const Leaf: React.FC<{ s: Extract<Shot, { kind: "leaf" }>; p: number }> = ({ s, p }) => (
  <AbsoluteFill>
    <Wall room={s.room} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 45% 30% at 50% 52%, rgba(255,235,190,0.35), transparent 70%)" }} />
    <div style={{ position: "absolute", left: W / 2, top: H * 0.55, transform: `translate(-50%,-50%) scale(${interpolate(p, [0, 1], [1, 1.08])}) rotate(-2deg)` }}>
      {s.leaves.map((t, i) => (
        <div key={i} style={{ position: "relative", width: 900, height: 118, marginTop: i ? 14 : 0, borderRadius: "46px / 59px",
          background: "linear-gradient(180deg,#e9cf94 0%,#d8b56f 45%,#c79c55 100%)",
          boxShadow: "0 14px 26px rgba(0,0,0,0.45), inset 0 2px 3px rgba(255,255,255,0.4), inset 0 -3px 6px rgba(90,50,10,0.35)",
          transform: `translateX(${(i % 2 ? 1 : -1) * 10}px)` }}>
          <div style={{ position: "absolute", inset: "0 130px", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: DEVA, fontSize: 36, color: "#3b220e", whiteSpace: "nowrap", opacity: 0.88 }}>{t}</div>
          {[84, 816].map((x) => <div key={x} style={{ position: "absolute", left: x - 9, top: 50, width: 18, height: 18, borderRadius: "50%",
            background: "#4a2c12", boxShadow: "inset 1px 2px 3px #000" }} />)}
        </div>
      ))}
      <div style={{ position: "absolute", left: 80, top: -40, width: 4, height: 132 * s.leaves.length + 80, background: "#9b1d14", borderRadius: 2 }} />
      <div style={{ position: "absolute", left: 812, top: -40, width: 4, height: 132 * s.leaves.length + 80, background: "#9b1d14", borderRadius: 2 }} />
    </div>
    <div style={{ position: "absolute", left: W * 0.14, width: W * 0.72, top: H * 0.765, height: 40,
      background: "radial-gradient(ellipse at center, rgba(0,0,0,0.55), transparent 70%)" }} />
  </AbsoluteFill>
);

const Fog: React.FC<{ p: number }> = ({ p }) => (
  <AbsoluteFill style={{ background: "linear-gradient(transparent 55%, rgba(170,190,230,0.22) 75%, transparent 95%)",
    transform: `translateX(${interpolate(p, [0, 1], [-40, 40])}px)` }} />
);

const Petals: React.FC<{ p: number }> = ({ p }) => {
  const cols = ["#ff9f1c", "#ffbf3c", "#ff5d8f", "#ffd76a", "#ff7a1a"];
  return (
    <AbsoluteFill>
      {Array.from({ length: 34 }).map((_, i) => {
        const x = (i * 137.5) % W, sp = 0.6 + ((i * 7) % 10) / 10;
        const y = ((i * 211) % H) - 200 + p * H * 0.55 * sp;
        return <div key={i} style={{ position: "absolute", left: x + Math.sin(p * 6 + i) * 30, top: y % (H + 200) - 100,
          width: 22, height: 14, borderRadius: "60% 40% 60% 40%", background: cols[i % 5], opacity: 0.85,
          transform: `rotate(${i * 40 + p * 300}deg)` }} />;
      })}
    </AbsoluteFill>
  );
};

const Title: React.FC<{ b: Beat; t: number; dur: number; lang: "te" | "hi" }> = ({ b, t, dur, lang }) => {
  if (b.shot.kind === "verse") return null;
  const tone = TONE[b.tone];
  const words = b.big.split(" ");
  const span = Math.min(dur * 0.55, 0.45 * words.length + 0.3);
  const fade = interpolate(t, [0, 0.25], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 96, top: 230, right: 70 }}>
      <div style={{ fontFamily: lang === "te" ? TE_SANS : HI_SANS, fontSize: 44, color: "#fff", opacity: 0.92 * fade,
        textShadow: "0 2px 10px rgba(0,0,0,0.8)", marginBottom: 6 }}>{b.small}</div>
      <div style={{ fontFamily: lang === "te" ? RAMA : HI_SANS, fontWeight: 800, fontSize: words.join(" ").length > 14 ? 84 : 104,
        lineHeight: 1.15, color: tone.c }}>
        {words.map((w, i) => {
          const at = 0.15 + (i / Math.max(1, words.length)) * span;
          const o = interpolate(t, [at, at + 0.18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const y = interpolate(t, [at, at + 0.25], [24, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
          return <span key={i} style={{ display: "inline-block", opacity: o, transform: `translateY(${y}px)`, marginRight: 22,
            textShadow: `0 0 28px ${tone.glow}, 0 0 8px ${tone.glow}, 0 4px 12px rgba(0,0,0,0.9)` }}>{w}</span>;
        })}
      </div>
    </div>
  );
};

// One paper texture over every frame: fold crease 2/3 across, 7 binder holes, grain, warm vignette.
const Paper: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <Img src={staticFile("grain.png")} style={{ position: "absolute", width: H, height: W, left: (W - H) / 2, top: (H - W) / 2,
      transform: "rotate(90deg)", mixBlendMode: "overlay", opacity: 0.5 }} />
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(255,240,210,0.06), rgba(120,80,30,0.08))", mixBlendMode: "multiply" }} />
    <div style={{ position: "absolute", top: 0, bottom: 0, left: W * 0.66 - 30, width: 30,
      background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.10))" }} />
    <div style={{ position: "absolute", top: 0, bottom: 0, left: W * 0.66, width: 2, background: "rgba(255,245,225,0.16)" }} />
    <div style={{ position: "absolute", top: 0, bottom: 0, left: W * 0.66 + 2, width: 26,
      background: "linear-gradient(90deg, rgba(255,250,235,0.06), transparent)" }} />
    {Array.from({ length: 7 }).map((_, i) => (
      <div key={i} style={{ position: "absolute", left: 30, top: 230 + i * ((H - 460) / 6) - 17, width: 34, height: 34, borderRadius: "50%",
        background: "radial-gradient(circle at 40% 35%, #0c0805 55%, #2b2118 100%)",
        boxShadow: "inset 2px 3px 5px rgba(0,0,0,0.9), 0 1px 0 rgba(255,240,210,0.35)" }} />
    ))}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 85% 75% at 50% 50%, transparent 55%, rgba(40,18,4,0.55) 100%)" }} />
  </AbsoluteFill>
);

// --------------------------------------------------------------- timeline
function spans(def: ReelDef) {
  const L = def.timing.lines;
  return def.beats.map((_, i) => {
    const a = i === 0 ? 0 : L[i].s - 0.15;
    const b = i + 1 < L.length ? L[i + 1].s - 0.15 : def.timing.total + def.tail;
    return [a, b] as [number, number];
  });
}
export const reelFrames = (def: ReelDef) => Math.ceil((def.timing.total + def.tail) * FPS);

export const Reel: React.FC<{ def: ReelDef }> = ({ def }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const sp = spans(def);
  const L = def.timing.lines;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {def.beats.map((b, i) => {
        const [a, e] = sp[i];
        if (t < a - 0.01 || t > e + XF) return null;
        const p = (t - a) / (e - a + XF);
        const op = i === 0 ? 1 : interpolate(t, [a, a + XF], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const lt = t - L[i].s, ld = L[i].e - L[i].s;
        return (
          <AbsoluteFill key={i} style={{ opacity: op }}>
            {b.shot.kind === "full" && <Full s={b.shot} p={p} />}
            {b.shot.kind === "spec" && <Spec s={b.shot} p={p} />}
            {b.shot.kind === "leaf" && <Leaf s={b.shot} p={p} />}
            {b.shot.kind === "verse" && <Verse s={b.shot} t={lt} dur={ld} lang={def.lang} />}
            <Title b={b} t={t - a} dur={e - a} lang={def.lang} />
          </AbsoluteFill>
        );
      })}
      <Paper />
      <Audio src={staticFile(def.voice)} />
      {def.music && <Audio src={staticFile(def.music)} loop volume={(fr) => {
        const tt = fr / FPS;
        const speaking = L.some((l) => tt > l.s - 0.06 && tt < l.e + 0.1);
        const end = interpolate(tt, [def.timing.total, def.timing.total + def.tail], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (speaking ? 0.16 : 0.34) * end * interpolate(tt, [0, 1.2], [0, 1], { extrapolateRight: "clamp" });
      }} />}
      {sp.map(([a], i) => i > 0 && (
        <Sequence key={"w" + i} from={Math.max(0, Math.round((a - 0.12) * FPS))} durationInFrames={30}>
          <Audio src={staticFile("sfx/whoosh.wav")} volume={0.18} />
        </Sequence>
      ))}
      {def.beats.map((b, i) => b.boom && (
        <Sequence key={"b" + i} from={Math.round(Math.max(0, L[i].s - 0.05) * FPS)} durationInFrames={75}>
          <Audio src={staticFile(def.dir + "/boom.wav")} volume={0.55} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
