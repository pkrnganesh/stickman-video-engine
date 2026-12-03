import React from "react";
import { AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { SceneView } from "./Scene";
import { buildSfx } from "./Episode";
import type { Episode, Timings } from "./types";
import { FPS } from "./style";

const { fontFamily: ANTON } = loadAnton("normal", { weights: ["400"], subsets: ["latin"] });

export type Word = { w: string; s: number; e: number };

// 1080x1920: hook title (top) · centre 1080x1080 crop of the 16:9 scene · word-by-word captions (bottom)
const TOP = 320; // bottom ~300 px stay free for the YouTube Shorts UI (title, channel, buttons)

function chunks(words: Word[]) {
  const out: { words: Word[]; s: number; e: number }[] = [];
  let cur: Word[] = [];
  words.forEach((w, i) => {
    cur.push(w);
    if (cur.length >= 3 || /[.,?!:;]$/.test(w.w) || i === words.length - 1) {
      out.push({ words: cur, s: cur[0].s, e: cur[cur.length - 1].e });
      cur = [];
    }
  });
  out.forEach((c, i) => (c.e = out[i + 1] ? out[i + 1].s : c.e + 0.6));
  return out;
}

const Captions: React.FC<{ words: Word[] }> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cs = React.useMemo(() => chunks(words), [words]);
  const c = cs.find((c) => t >= c.s && t < c.e);
  if (!c) return null;
  const pop = spring({ frame: frame - Math.round(c.s * fps), fps, config: { damping: 12, stiffness: 220 } });
  return (
    <div style={{ position: "absolute", top: TOP + 1080 + 16, left: 30, right: 30, height: 230, display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: "0 26px", transform: `scale(${0.85 + 0.15 * pop})` }}>
      {c.words.map((w, i) => {
        const on = t >= w.s;
        const active = on && (i === c.words.length - 1 || t < c.words[i + 1].s);
        return (
          <span key={i} style={{
            fontFamily: ANTON, fontSize: 104, lineHeight: 1.1, textTransform: "uppercase",
            color: active ? "#ffd54a" : "#ffffff", opacity: on ? 1 : 0.35,
            WebkitTextStroke: "14px #000", paintOrder: "stroke fill", textShadow: "0 8px 0 rgba(0,0,0,0.5)",
          }}>{w.w.replace(/[,.;:]$/, "")}</span>
        );
      })}
    </div>
  );
};

const Hook: React.FC<{ lines: [string, string]; color: string }> = ({ lines, color }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 9) * 0.012;
  const st = (size: number, fill: string): React.CSSProperties => ({
    fontFamily: ANTON, fontSize: size, lineHeight: 1.05, color: fill, WebkitTextStroke: `${size * 0.14}px #000`, paintOrder: "stroke fill",
    textShadow: "0 8px 0 rgba(0,0,0,0.45)", whiteSpace: "nowrap",
  });
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: TOP, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${pulse})` }}>
      <div style={st(100, "#ffffff")}>{lines[0]}</div>
      <div style={st(112, color)}>{lines[1]}</div>
    </div>
  );
};

export const ShortView: React.FC<{ ep: Episode; tm: Timings; words: Word[]; hook: [string, string]; hookColor: string }> = ({ ep, tm, words, hook, hookColor }) => {
  const frame = useCurrentFrame();
  const total = tm.total * FPS;
  const sfx = buildSfx(ep, tm);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #1d2a12 0%, #0a0d08 70%)" }}>
      <div style={{ position: "absolute", top: TOP, left: -420, width: 1920, height: 1080, overflow: "hidden" }}>
        {ep.scenes.map((sc, i) => {
          const from = Math.round(tm.scenes[i].s * FPS);
          const to = Math.round((tm.scenes[i + 1]?.s ?? tm.total) * FPS);
          return (
            <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)} layout="none">
              <div style={{ position: "absolute", inset: 0 }}>
                <SceneView scene={sc} dur={(to - from) / FPS} cast={ep.cast} />
              </div>
            </Sequence>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: TOP - 6, left: 0, right: 0, height: 6, background: "#76b900" }} />
      <div style={{ position: "absolute", top: TOP + 1080, left: 0, right: 0, height: 6, background: "#76b900" }} />
      <Hook lines={hook} color={hookColor} />
      <Captions words={words} />
      <div style={{ position: "absolute", top: TOP + 1080, left: 0, height: 10, zIndex: 2, width: `${(frame / total) * 100}%`, background: "#76b900" }} />
      {tm.audio && <Audio src={staticFile(tm.audio)} />}
      {sfx.map((e, i) => (
        <Sequence key={`sfx${i}`} from={Math.round(e.at * FPS)} durationInFrames={FPS * 3}>
          <Audio src={staticFile(e.src)} volume={e.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
