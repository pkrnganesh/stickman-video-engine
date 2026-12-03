import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { SceneView } from "./Scene";
import type { Episode, Timings } from "./types";
import { FPS } from "./style";

// Contact sheet: frame N shows scenes N*12 .. N*12+11, each at 65% through its length.
export const Sheet: React.FC<{ ep: Episode; tm: Timings; at?: number }> = ({ ep, tm, at = 0.65 }) => {
  const page = useCurrentFrame();
  const cells = Array.from({ length: 12 }).map((_, k) => page * 12 + k).filter((i) => i < ep.scenes.length);
  return (
    <AbsoluteFill style={{ background: "#222" }}>
      {cells.map((i, k) => {
        const s = tm.scenes[i].s, e = tm.scenes[i + 1]?.s ?? tm.total;
        const dur = e - s;
        const f = Math.round(dur * at * FPS);
        return (
          <div key={i} style={{ position: "absolute", left: (k % 4) * 480, top: Math.floor(k / 4) * 360, width: 480, height: 270, overflow: "hidden" }}>
            <div style={{ width: 1920, height: 1080, transform: "scale(0.25)", transformOrigin: "0 0", position: "relative" }}>
              <Sequence from={page - f} layout="absolute-fill">
                <SceneView scene={ep.scenes[i]} dur={dur} cast={ep.cast} />
              </Sequence>
            </div>
            <div style={{ position: "absolute", left: 0, top: 270, width: 480, height: 90, color: "#ddd", fontSize: 15, fontFamily: "sans-serif", padding: 6, boxSizing: "border-box" }}>
              <b>{i + 1}.</b> {ep.scenes[i].t}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
