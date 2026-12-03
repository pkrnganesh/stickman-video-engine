import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SceneView, itemStart, WHIP } from "./Scene";
import type { Episode as EpisodeT, Timings } from "./types";
import { FPS } from "./style";

type Sfx = { at: number; src: string; vol: number };

// Auto sound design: whoosh on cards, pop when things appear, cash for money, click for counters.
export function buildSfx(ep: EpisodeT, tm: Timings): Sfx[] {
  const out: Sfx[] = [];
  ep.scenes.forEach((sc, i) => {
    const s = tm.scenes[i].s;
    const dur = (tm.scenes[i + 1]?.s ?? tm.total) - s;
    if (sc.card || sc.title) out.push({ at: s, src: "sfx/whoosh.wav", vol: 0.28 });
    if (sc.chapter) out.push({ at: Math.max(0, s - 0.6), src: "sfx/riser.wav", vol: 0.22 });
    let last = -9;
    for (const it of sc.items ?? []) {
      const at = itemStart(it) * dur;
      if (at <= 0.01 || at - last < 0.3) continue;
      last = at;
      const p = (it as any).p as string | undefined;
      const src = p === "money" || p === "moneyFly" ? "sfx/money.wav" : it.k === "counter" ? "sfx/click.wav" : "sfx/pop.wav";
      out.push({ at: s + at, src, vol: src === "sfx/pop.wav" ? 0.32 : 0.3 });
    }
  });
  return out;
}

const isArt = (sc?: EpisodeT["scenes"][number]) => !!sc && !sc.card && !sc.chapter && !sc.title;
// whip-pan when we jump between two different places (both drawn scenes, different set)
export const whipBetween = (ep: EpisodeT, i: number) => {
  const a = ep.scenes[i], b = ep.scenes[i + 1];
  return isArt(a) && isArt(b) && (a.bg ?? "paper") !== (b.bg ?? "paper");
};

export const EpisodeView: React.FC<{ ep: EpisodeT; tm: Timings; sfx?: boolean }> = ({ ep, tm, sfx = true }) => {
  const effects = sfx ? buildSfx(ep, tm) : [];
  if (sfx) ep.scenes.forEach((_, i) => {
    if (whipBetween(ep, i) && tm.scenes[i + 1]) effects.push({ at: Math.max(0, tm.scenes[i + 1].s - 0.2), src: "sfx/whoosh.wav", vol: 0.16 });
  });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {ep.scenes.map((sc, i) => {
        const from = Math.round(tm.scenes[i].s * FPS);
        const to = Math.round((tm.scenes[i + 1]?.s ?? tm.total) * FPS);
        const dur = (to - from) / FPS;
        const whipIn = i > 0 && whipBetween(ep, i - 1);
        const whipOut = whipBetween(ep, i);
        const lead = whipIn ? WHIP : 0;
        const frames = Math.max(1, to - from) + lead;
        return (
          <Sequence key={i} from={from - lead} durationInFrames={frames} name={`${i + 1}. ${sc.t.slice(0, 40)}`}>
            <SceneView scene={sc} dur={dur} cast={ep.cast} whipIn={whipIn} whipOut={whipOut} frames={frames} />
          </Sequence>
        );
      })}
      {tm.audio && <Audio src={staticFile(tm.audio)} />}
      {effects.map((e, i) => (
        <Sequence key={`sfx${i}`} from={Math.round(e.at * FPS)} durationInFrames={FPS * 3}>
          <Audio src={staticFile(e.src)} volume={e.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
