import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Character, Expr, PoseName, Look } from "./Character";
const J: Look = { hair: "swept", hairColor: "#d3d6db", outfit: "leather", color: "#1b1c1f", skin: 1, grin: true };
const looks: [Look, Expr, PoseName, string][] = [
  [{ hair: "bowl", hairColor: "#1f1a17", outfit: "tee", color: "#d9483b", kid: true, skin: 1 }, "worried", "stand", "kid, 1973"],
  [{ hair: "bowl", hairColor: "#1f1a17", outfit: "apron", color: "#c0392b", skin: 1 }, "neutral", "hold", "teen, Denny's"],
  [{ hair: "side", hairColor: "#1f1a17", outfit: "shirt", color: "#cfe0f2", glasses: true, skin: 1 }, "happy", "point", "founder, 1993"],
  [J, "happy", "present", "Jensen now"],
  [J, "think", "think", ""],
  [J, "shock", "up", ""],
  [J, "sad", "sad", ""],
];
export const Test: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#e8e1d2" }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <rect x={0} y={880} width={1920} height={200} fill="#cbbfa8" />
        {looks.map(([l, e, p, n], i) => (
          <g key={i} transform={`translate(${170 + i * 260} 900)`}>
            <ellipse cx={0} cy={4} rx={78} ry={14} fill="#000" opacity={0.16} />
            <g transform="scale(1.55)"><Character look={l} expr={e} pose={p} t={f / 30} seed={i} /></g>
            <text x={0} y={60} textAnchor="middle" fontSize={26} fontFamily="sans-serif">{n}</text>
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
