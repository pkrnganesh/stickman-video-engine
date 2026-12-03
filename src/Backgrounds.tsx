import React from "react";
import { C, SW, FLOOR, FONT_MARKER } from "./style";
import { Background2, Bg2 } from "./Sets2";

export type BgName =
  | "office" | "officeNight" | "boardroom" | "workshop" | "village" | "factory" | "warehouse" | "shop"
  | "living" | "cinema" | "chalk" | "sky" | "street" | "stage" | "black" | "paper" | Bg2;

const sk = { stroke: C.ink, strokeWidth: SW, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const Wall: React.FC<{ wall: string; floor: string; floorLine?: string; base?: string }> = ({ wall, floor, floorLine, base = "#5c3b22" }) => (
  <g>
    <rect x={0} y={0} width={1920} height={FLOOR} fill={wall} />
    <rect x={0} y={FLOOR} width={1920} height={1080 - FLOOR} fill={floor} />
    {floorLine && [0, 1, 2, 3].map((i) => <line key={i} x1={0} y1={FLOOR + 30 + i * 45} x2={1920} y2={FLOOR + 30 + i * 45} stroke={floorLine} strokeWidth={3} />)}
    <rect x={0} y={FLOOR - 22} width={1920} height={22} fill={base} />
    <line x1={0} y1={FLOOR} x2={1920} y2={FLOOR} {...sk} />
  </g>
);

const Window: React.FC<{ x: number; y: number; w: number; h: number; night?: boolean; city?: boolean; warm?: boolean }> = ({ x, y, w, h, night, city = true, warm }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-12} y={-12} width={w + 24} height={h + 24} fill="#e8e1d2" {...sk} />
    <rect x={0} y={0} width={w} height={h} fill={night ? "#1d2a4a" : warm ? "#ffd9a0" : "#bfe3f5"} {...sk} strokeWidth={3} />
    {city && (
      <g>
        {Array.from({ length: Math.floor(w / 46) }).map((_, i) => {
          const bh = 60 + ((i * 37) % 90);
          return (
            <g key={i}>
              <rect x={6 + i * 46} y={h - bh} width={40} height={bh} fill={night ? "#2f3d63" : "#8fb3c9"} />
              {night && Array.from({ length: Math.floor(bh / 24) }).map((__, j) => (
                <rect key={j} x={14 + i * 46 + (j % 2) * 14} y={h - bh + 10 + j * 22} width={8} height={10} fill={(i + j) % 3 ? "#ffd86b" : "#3c4b73"} />
              ))}
            </g>
          );
        })}
      </g>
    )}
    <line x1={w / 2} y1={0} x2={w / 2} y2={h} {...sk} strokeWidth={6} stroke="#e8e1d2" />
    <line x1={0} y1={h / 2} x2={w} y2={h / 2} {...sk} strokeWidth={6} stroke="#e8e1d2" />
    <rect x={0} y={0} width={w} height={h} fill="none" {...sk} strokeWidth={3} />
  </g>
);

const Clock: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={38} fill={C.white} {...sk} />
    <line x1={0} y1={0} x2={0} y2={-24} {...sk} strokeWidth={3} />
    <line x1={0} y1={0} x2={Math.cos(t) * 18} y2={Math.sin(t) * 18} {...sk} strokeWidth={3} />
  </g>
);

const Picture: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 120, h = 90 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={w} height={h} fill={C.white} {...sk} />
    <circle cx={w * 0.35} cy={h * 0.4} r={h * 0.16} fill={C.yellow} />
    <path d={`M 8 ${h - 8} L ${w * 0.45} ${h * 0.45} L ${w - 8} ${h - 8} Z`} fill="#7fb38a" />
  </g>
);

const Lamp: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <line x1={0} y1={0} x2={0} y2={70} {...sk} strokeWidth={3} />
    <path d="M -40 110 L -24 70 L 24 70 L 40 110 Z" fill="#f2d675" {...sk} strokeWidth={3} />
    <path d="M -40 110 L -160 520 L 160 520 L 40 110 Z" fill="#fff3c4" opacity={0.18} />
  </g>
);

export const Background: React.FC<{ name: BgName; t: number }> = ({ name, t }) => {
  switch (name) {
    case "office":
    case "officeNight": {
      const night = name === "officeNight";
      return (
        <g>
          <Wall wall={night ? "#3f4a5c" : "#e4ebe6"} floor={night ? "#4b3a2e" : "#b98c5e"} floorLine={night ? "#3e3026" : "#a67b50"} />
          <rect x={0} y={0} width={1920} height={70} fill={night ? "#36404f" : "#d6dfd9"} />
          <Window x={1180} y={170} w={560} h={380} night={night} />
          <Clock x={260} y={210} t={t * 0.3} />
          <Picture x={520} y={240} />
          <Picture x={700} y={260} w={90} h={120} />
          <g transform="translate(120 880)">
            {[-50, -25, 0, 25, 50].map((a, i) => <path key={i} d={`M 0 -90 Q ${a * 1.2} -170 ${a * 2} -${190 + (i % 2) * 40}`} fill="none" stroke="#3f8a4a" strokeWidth={14} strokeLinecap="round" />)}
            <path d="M -50 -100 L 50 -100 L 38 0 L -38 0 Z" fill="#b8643a" {...sk} />
          </g>
          {night && <rect x={0} y={0} width={1920} height={1080} fill="#0b1630" opacity={0.25} />}
        </g>
      );
    }
    case "boardroom":
      return (
        <g>
          <Wall wall="#8a5a3a" floor="#7a2630" base="#4a2c1c" />
          {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 160 + 10} y={120} width={140} height={680} fill="#7c5034" stroke="#5e3b25" strokeWidth={4} />)}
          <rect x={620} y={160} width={680} height={340} fill={C.white} {...sk} />
          <rect x={620} y={500} width={680} height={14} fill={C.gray} {...sk} strokeWidth={3} />
          <Clock x={1560} y={230} t={t * 0.3} />
          <Lamp x={380} />
          <Lamp x={1540} />
        </g>
      );
    case "workshop":
      return (
        <g>
          <Wall wall="#b07a4f" floor="#8a5a32" floorLine="#7a4e2a" base="#6a4224" />
          {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={i * 124} y1={0} x2={i * 124} y2={FLOOR - 22} stroke="#99673f" strokeWidth={6} />)}
          <Window x={1240} y={170} w={420} h={300} warm city={false} />
          <rect x={160} y={300} width={520} height={16} fill="#6a4224" {...sk} strokeWidth={3} />
          <rect x={160} y={470} width={520} height={16} fill="#6a4224" {...sk} strokeWidth={3} />
          {/* wooden toys on the shelves */}
          {[220, 330, 450, 570].map((x, i) => (
            <g key={x} transform={`translate(${x} 300) scale(0.32)`}>
              {i % 2 ? <rect x={-60} y={-90} width={120} height={90} rx={8} fill="#c79358" stroke={C.ink} strokeWidth={8} /> : <path d="M -60 -30 Q -60 -78 -10 -76 L 30 -76 Q 34 -118 58 -118 Q 84 -118 82 -94 L 100 -88 L 80 -80 Q 76 -60 60 -52 Q 64 -26 30 -22 L -40 -22 Q -60 -22 -60 -30 Z" fill={C.yellow} stroke={C.ink} strokeWidth={8} />}
            </g>
          ))}
          {[240, 380, 520, 640].map((x, i) => (
            <g key={x} transform={`translate(${x} 470)`}>
              <circle cx={0} cy={-26} r={22} fill={[C.red, C.blue, C.green, C.yellow][i]} stroke={C.ink} strokeWidth={3} />
              <circle cx={0} cy={-26} r={7} fill="#9a6a3e" />
            </g>
          ))}
          <line x1={960} y1={0} x2={960} y2={110} stroke={C.ink} strokeWidth={3} />
          <path d="M 920 150 L 935 110 L 985 110 L 1000 150 Z" fill="#6b5a3a" stroke={C.ink} strokeWidth={3} />
          <path d="M 920 150 L 760 640 L 1160 640 L 1000 150 Z" fill="#fff3c4" opacity={0.13} />
          {/* saws & tools on wall */}
          <path d="M 820 220 L 960 220 L 960 260 L 840 270 Z" fill="#c9cdd2" {...sk} strokeWidth={3} />
          <rect x={940} y={210} width={50} height={60} rx={10} fill="#8a5a32" {...sk} strokeWidth={3} />
          <rect x={0} y={0} width={1920} height={1080} fill="#ffb347" opacity={0.08} />
        </g>
      );
    case "village":
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#f5dcaa" />
          <circle cx={1540} cy={220} r={90} fill="#fff1c9" />
          {[[-40, 420, "#c94f3d"], [380, 380, "#b5452f"], [820, 430, "#c94f3d"], [1260, 400, "#a63f2c"], [1640, 440, "#c94f3d"]].map(([x, w, roof], i) => {
            const X = x as number, Wd = w as number;
            const top = 470 - (i % 2) * 30;
            return (
              <g key={i}>
                <rect x={X} y={top} width={Wd - 40} height={FLOOR - top} fill={i % 2 ? "#f2e6d0" : "#efe1c4"} {...sk} />
                <path d={`M ${X - 20} ${top} L ${X + (Wd - 40) / 2} ${top - 170} L ${X + Wd - 20} ${top} Z`} fill={roof as string} {...sk} />
                {[0, 1].map((k) => <rect key={k} x={X + 50 + k * ((Wd - 140) / 1.4)} y={top + 70} width={70} height={80} fill="#9cc9df" {...sk} strokeWidth={3} />)}
                <rect x={X + (Wd - 40) / 2 - 40} y={FLOOR - 140} width={80} height={140} fill="#7a4e32" {...sk} strokeWidth={3} />
                <line x1={X} y1={top + 40} x2={X + Wd - 40} y2={top + 40} stroke="#6b4a33" strokeWidth={8} />
              </g>
            );
          })}
          <rect x={0} y={FLOOR} width={1920} height={180} fill="#c6b8a0" />
          {Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={(i * 71) % 1920} cy={FLOOR + 40 + (i % 3) * 45} rx={26} ry={10} fill="#b5a68c" />)}
          <line x1={0} y1={FLOOR} x2={1920} y2={FLOOR} {...sk} />
          <rect x={0} y={0} width={1920} height={1080} fill="#d4a15a" opacity={0.12} />
        </g>
      );
    case "factory":
      return (
        <g>
          <Wall wall="#9fb0a6" floor="#7d8580" base="#4f5a54" />
          {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={80 + i * 310} y={90} width={220} height={150} fill="#d5e6ee" {...sk} strokeWidth={3} />)}
          <path d="M 0 300 L 1920 300" stroke="#7d8f86" strokeWidth={22} />
          <path d="M 0 340 L 1920 340" stroke="#6f8178" strokeWidth={12} />
          <g>{Array.from({ length: 24 }).map((_, i) => <path key={i} d={`M ${i * 80} ${FLOOR + 6} l 40 0 l 30 40 l -40 0 Z`} fill={i % 2 ? C.yellow : C.ink} opacity={0.85} />)}</g>
        </g>
      );
    case "warehouse":
      return (
        <g>
          <Wall wall="#c2b8a4" floor="#9a9488" base="#6e665a" />
          {[150, 700, 1250].map((x) => (
            <g key={x} transform={`translate(${x} 0)`}>
              {[0, 1, 2, 3].map((r) => (
                <g key={r}>
                  <rect x={0} y={220 + r * 170} width={520} height={14} fill="#c0572e" {...sk} strokeWidth={3} />
                  {Array.from({ length: 7 }).map((_, i) => (
                    <rect key={i} x={10 + i * 72} y={220 + r * 170 - 90 - ((i + r) % 3) * 20} width={64} height={90 + ((i + r) % 3) * 20} fill={["#c99a62", "#b88a52", "#d6aa72"][(i + r) % 3]} {...sk} strokeWidth={3} />
                  ))}
                </g>
              ))}
              <rect x={-10} y={120} width={16} height={FLOOR - 120} fill="#2f5d8a" {...sk} strokeWidth={3} />
              <rect x={514} y={120} width={16} height={FLOOR - 120} fill="#2f5d8a" {...sk} strokeWidth={3} />
            </g>
          ))}
        </g>
      );
    case "shop":
      return (
        <g>
          <Wall wall="#f3d9e0" floor="#d8c3a5" floorLine="#c8b190" />
          <rect x={660} y={60} width={600} height={110} rx={14} fill={C.red} {...sk} />
          <text x={960} y={140} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={72} fill={C.white}>TOY SHOP</text>
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect x={120} y={300 + r * 170} width={1680} height={14} fill="#8a5a3a" {...sk} strokeWidth={3} />
              {Array.from({ length: 18 }).map((_, i) => (
                <rect key={i} x={140 + i * 92} y={300 + r * 170 - 110 + ((i + r) % 3) * 12} width={80} height={110 - ((i + r) % 3) * 12} rx={4} fill={[C.brick.red, C.brick.blue, C.brick.yellow, C.brick.green, "#e58bb0"][(i + r * 2) % 5]} {...sk} strokeWidth={3} />
              ))}
            </g>
          ))}
        </g>
      );
    case "living":
      return (
        <g>
          <Wall wall="#5f8f8a" floor="#a0704a" floorLine="#8e6240" />
          <Window x={760} y={140} w={400} h={300} night city={false} />
          <rect x={720} y={120} width={40} height={420} fill={C.red} {...sk} strokeWidth={3} />
          <rect x={1160} y={120} width={40} height={420} fill={C.red} {...sk} strokeWidth={3} />
          <Picture x={300} y={250} />
          <ellipse cx={960} cy={980} rx={620} ry={70} fill="#b84a3a" opacity={0.85} />
        </g>
      );
    case "cinema":
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#2a1416" />
          {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M ${i * 140} 0 Q ${i * 140 + 70} 500 ${i * 140} 1080`} stroke="#5a1c22" strokeWidth={60} fill="none" />)}
          <rect x={360} y={110} width={1200} height={560} fill="#f4f1ea" {...sk} />
          {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M ${i * 155 - 20} 1080 Q ${i * 155 + 58} 900 ${i * 155 + 136} 1080`} fill="#1a0c0d" />)}
        </g>
      );
    case "chalk":
      return (
        <g>
          <Wall wall="#e6dcc7" floor="#8e6240" base="#5c3b22" />
          <rect x={200} y={90} width={1520} height={700} rx={10} fill="#8a5a3a" {...sk} />
          <rect x={230} y={120} width={1460} height={640} fill="#2f4a3a" stroke="#1d2e24" strokeWidth={4} />
          <rect x={700} y={790} width={520} height={16} fill="#8a5a3a" {...sk} strokeWidth={3} />
        </g>
      );
    case "sky":
      return (
        <g>
          <defs>
            <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8fc9ef" />
              <stop offset="1" stopColor="#e3f3fb" />
            </linearGradient>
          </defs>
          <rect x={0} y={0} width={1920} height={1080} fill="url(#skyG)" />
          {[[300, 200], [900, 140], [1500, 240]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x + ((t * 12 + i * 200) % 300)} ${y})`} fill={C.white} opacity={0.95}>
              <ellipse cx={0} cy={0} rx={90} ry={40} />
              <ellipse cx={60} cy={-20} rx={60} ry={40} />
              <ellipse cx={-60} cy={-10} rx={50} ry={30} />
            </g>
          ))}
          <path d={`M 0 ${FLOOR} Q 480 ${FLOOR - 60} 960 ${FLOOR} T 1920 ${FLOOR} L 1920 1080 L 0 1080 Z`} fill="#7cc06d" {...sk} />
        </g>
      );
    case "street":
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#cfe9f5" />
          {[
            { x: 0, w: 420, h: 560, c: "#e9b97a", sign: "CAFE" },
            { x: 420, w: 540, h: 660, c: "#d8d3c8", sign: "BANK" },
            { x: 960, w: 480, h: 600, c: "#e47c6a", sign: "TOYS" },
            { x: 1440, w: 480, h: 520, c: "#9fc49a", sign: "DELI" },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={FLOOR - b.h} width={b.w} height={b.h} fill={b.c} {...sk} />
              {Array.from({ length: 3 }).map((_, r) => Array.from({ length: Math.floor(b.w / 130) }).map((__, k) => (
                <rect key={`${r}${k}`} x={b.x + 40 + k * 130} y={FLOOR - b.h + 40 + r * 110} width={70} height={70} fill="#d6eef5" {...sk} strokeWidth={3} />
              )))}
              <rect x={b.x + 30} y={FLOOR - 230} width={b.w - 60} height={60} fill={C.white} {...sk} strokeWidth={3} />
              <text x={b.x + b.w / 2} y={FLOOR - 185} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={40} fill={C.ink}>{b.sign}</text>
              <rect x={b.x + b.w / 2 - 50} y={FLOOR - 150} width={100} height={150} fill="#5c3b22" {...sk} strokeWidth={3} />
            </g>
          ))}
          <rect x={0} y={FLOOR} width={1920} height={180} fill="#b7b2a7" />
          <line x1={0} y1={FLOOR} x2={1920} y2={FLOOR} {...sk} />
        </g>
      );
    case "stage":
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#1e2740" />
          {[480, 1440].map((x) => <path key={x} d={`M ${x} -20 L ${x - 260} ${FLOOR} L ${x + 260} ${FLOOR} Z`} fill="#fff6c8" opacity={0.12} />)}
          <rect x={0} y={FLOOR} width={1920} height={180} fill="#2c3655" />
          <line x1={0} y1={FLOOR} x2={1920} y2={FLOOR} stroke="#11182b" strokeWidth={6} />
        </g>
      );
    case "diner": case "washroom": case "taiwan": case "keynote": case "datacenter": case "stockboard":
      return <Background2 name={name} t={t} />;
    case "paper":
      return <rect x={0} y={0} width={1920} height={1080} fill={C.paper} />;
    case "black":
    default:
      return <rect x={0} y={0} width={1920} height={1080} fill="#0c0c0c" />;
  }
};
