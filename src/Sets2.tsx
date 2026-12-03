import React from "react";
import { C, SW, FLOOR, FONT_MARKER } from "./style";

// Second set pack (tech-biography look): diner, washroom, Taiwan street, keynote, data centre, stock board.
const sk = { stroke: C.ink, strokeWidth: SW, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
export const NV_GREEN = "#76b900";

export type Bg2 = "diner" | "washroom" | "taiwan" | "keynote" | "datacenter" | "stockboard";

const Booth: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-150} y={FLOOR - 300} width={60} height={300} rx={18} fill="#b8322a" {...sk} />
    <rect x={90} y={FLOOR - 300} width={60} height={300} rx={18} fill="#b8322a" {...sk} />
    {[-130, 110].map((cx) => [0, 1, 2].map((k) => <line key={`${cx}${k}`} x1={cx} y1={FLOOR - 270 + k * 80} x2={cx + 20} y2={FLOOR - 270 + k * 80} stroke="#8e231d" strokeWidth={4} />))}
  </g>
);

export const Background2: React.FC<{ name: Bg2; t: number }> = ({ name, t }) => {
  switch (name) {
    case "diner":
      return (
        <g>
          <rect x={0} y={0} width={1920} height={FLOOR} fill="#f1e2c4" />
          <rect x={0} y={FLOOR - 260} width={1920} height={260} fill="#c9a77a" />
          {Array.from({ length: 24 }).map((_, i) => <rect key={i} x={i * 80} y={FLOOR - 260} width={40} height={260} fill="#bb9a6d" />)}
          {/* windows with night street */}
          {[160, 760, 1360].map((x) => (
            <g key={x}>
              <rect x={x} y={150} width={420} height={330} rx={10} fill="#22304d" {...sk} />
              <rect x={x + 20} y={380} width={380} height={80} fill="#2f3f63" />
              <circle cx={x + 320} cy={230} r={26} fill="#f6e7a1" opacity={0.85} />
              <line x1={x + 210} y1={150} x2={x + 210} y2={480} {...sk} strokeWidth={6} stroke="#e9dcc0" />
            </g>
          ))}
          {/* neon sign */}
          <g transform="translate(960 125)">
            <rect x={-130} y={-40} width={260} height={80} rx={40} fill="#2a1b17" {...sk} />
            <text x={0} y={18} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={52} fill="#ffd54a" style={{ filter: "drop-shadow(0 0 8px #ffb300)" }}>DINER</text>
          </g>
          <rect x={0} y={FLOOR} width={1920} height={180} fill="#d9d2c3" />
          {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={i * 64} y={FLOOR + (i % 2) * 45} width={64} height={45} fill="#2b2b2b" opacity={0.85} />)}
          {Array.from({ length: 30 }).map((_, i) => <rect key={`b${i}`} x={i * 64} y={FLOOR + 90 + ((i + 1) % 2) * 45} width={64} height={45} fill="#2b2b2b" opacity={0.85} />)}
          <line x1={0} y1={FLOOR} x2={1920} y2={FLOOR} {...sk} />
          <Booth x={190} />
          <Booth x={1730} />
        </g>
      );
    case "washroom":
      return (
        <g>
          <rect x={0} y={0} width={1920} height={FLOOR} fill="#dfe8e6" />
          {Array.from({ length: 40 }).map((_, i) => <line key={`v${i}`} x1={i * 48} y1={420} x2={i * 48} y2={FLOOR} stroke="#c3cfcc" strokeWidth={3} />)}
          {Array.from({ length: 10 }).map((_, i) => <line key={`h${i}`} x1={0} y1={420 + i * 48} x2={1920} y2={420 + i * 48} stroke="#c3cfcc" strokeWidth={3} />)}
          <rect x={0} y={410} width={1920} height={12} fill="#9fb0ad" />
          {[1100, 1360, 1620].map((x) => (
            <g key={x}>
              <rect x={x} y={260} width={220} height={FLOOR - 300} fill="#9db7c9" {...sk} />
              <circle cx={x + 190} cy={560} r={8} fill={C.ink} />
            </g>
          ))}
          <rect x={200} y={150} width={260} height={180} rx={10} fill="#cfe6f0" {...sk} />
          <rect x={0} y={FLOOR} width={1920} height={180} fill="#b9c6c4" />
          <line x1={0} y1={FLOOR} x2={1920} y2={FLOOR} {...sk} />
          <rect x={0} y={0} width={1920} height={1080} fill="#4a6a7a" opacity={0.08} />
        </g>
      );
    case "taiwan":
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#ffe2b8" />
          <circle cx={1650} cy={170} r={80} fill="#fff4d6" />
          {[0, 330, 640, 980, 1300, 1620].map((x, i) => {
            const h = 520 + (i % 3) * 70;
            return (
              <g key={x}>
                <rect x={x} y={FLOOR - h} width={300} height={h} fill={["#e9c9a4", "#d8b28a", "#f0d8b6"][i % 3]} {...sk} />
                {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={x + 30 + c * 90} y={FLOOR - h + 40 + r * 110} width={60} height={60} fill="#9cc6d9" {...sk} strokeWidth={3} />))}
                <rect x={x + 250} y={FLOOR - h + 60} width={42} height={240} rx={6} fill={["#d9483b", "#3fa35b", "#3c6fb6"][i % 3]} {...sk} strokeWidth={3} />
                <rect x={x} y={FLOOR - 120} width={300} height={22} fill="#b5452f" {...sk} strokeWidth={3} />
              </g>
            );
          })}
          <rect x={0} y={FLOOR} width={1920} height={180} fill="#bdb3a3" />
          <line x1={0} y1={FLOOR} x2={1920} y2={FLOOR} {...sk} />
          {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${120 + i * 320} 90 q 40 30 80 0`} fill="none" stroke="#d9483b" strokeWidth={6} />)}
        </g>
      );
    case "keynote": {
      const pulse = 0.85 + Math.sin(t * 2) * 0.1;
      return (
        <g>
          <defs>
            <radialGradient id="kg" cx="0.5" cy="0.45" r="0.6">
              <stop offset="0" stopColor={NV_GREEN} stopOpacity={0.9 * pulse} />
              <stop offset="0.55" stopColor="#1f3a10" />
              <stop offset="1" stopColor="#05080a" />
            </radialGradient>
          </defs>
          <rect x={0} y={0} width={1920} height={1080} fill="#05070a" />
          <rect x={180} y={60} width={1560} height={640} rx={14} fill="url(#kg)" stroke="#2b3036" strokeWidth={10} />
          {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={180 + i * 120} y1={60} x2={180 + i * 120} y2={700} stroke="#000" strokeOpacity={0.12} strokeWidth={2} />)}
          <path d={`M 0 ${FLOOR} L 1920 ${FLOOR} L 1920 1080 L 0 1080 Z`} fill="#11151b" />
          <line x1={0} y1={FLOOR} x2={1920} y2={FLOOR} stroke={NV_GREEN} strokeOpacity={0.6} strokeWidth={4} />
          {/* audience heads */}
          {Array.from({ length: 34 }).map((_, i) => <circle key={i} cx={(i * 59 + (i % 2) * 25) % 1960} cy={1040 + (i % 3) * 18} r={34} fill="#000" />)}
          {[300, 1620].map((x) => <path key={x} d={`M ${x} -20 L ${x - 220} ${FLOOR} L ${x + 220} ${FLOOR} Z`} fill="#ffffff" opacity={0.06} />)}
        </g>
      );
    }
    case "datacenter":
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#0d1218" />
          {/* perspective aisle */}
          <path d="M 0 0 L 760 380 L 760 640 L 0 1080 Z" fill="#141b24" />
          <path d="M 1920 0 L 1160 380 L 1160 640 L 1920 1080 Z" fill="#141b24" />
          <rect x={760} y={380} width={400} height={260} fill="#0a0f14" />
          {Array.from({ length: 7 }).map((_, k) => {
            const f = 1 - k * 0.13;
            const xL = 760 * (1 - f), xR = 1920 - 760 * (1 - f);
            const top = 380 * (1 - f), bot = 1080 - 440 * (1 - f);
            const w = 90 * f;
            return (
              <g key={k}>
                {[xL, xR - w].map((x, s) => (
                  <g key={s}>
                    <rect x={x} y={top} width={w} height={bot - top} fill="#1d2630" stroke="#05080a" strokeWidth={3} />
                    {Array.from({ length: 10 }).map((__, r) => (
                      <circle key={r} cx={x + w * 0.3 + (r % 2) * w * 0.3} cy={top + 30 * f + r * (bot - top) / 11} r={4 * f}
                        fill={(Math.floor(t * 4) + r + k) % 3 ? NV_GREEN : "#2b3a1a"} />
                    ))}
                  </g>
                ))}
              </g>
            );
          })}
          <rect x={0} y={FLOOR} width={1920} height={180} fill="#0f151c" opacity={0.6} />
          <rect x={0} y={0} width={1920} height={1080} fill={NV_GREEN} opacity={0.05} />
        </g>
      );
    case "stockboard":
      return (
        <g>
          <rect x={0} y={0} width={1920} height={1080} fill="#0b1015" />
          <rect x={120} y={80} width={1680} height={600} rx={12} fill="#05080b" stroke="#2a323b" strokeWidth={8} />
          {Array.from({ length: 7 }).map((_, r) => (
            <g key={r}>
              <text x={170} y={160 + r * 78} fontFamily="Consolas, monospace" fontSize={44} fill="#9aa4ad">{["NVDA", "AAPL", "MSFT", "AMZN", "GOOG", "META", "TSLA"][r]}</text>
              <text x={620} y={160 + r * 78} fontFamily="Consolas, monospace" fontSize={44} fill={r === 0 ? NV_GREEN : "#c9d1d9"}>{r === 0 ? "▲" : (r % 2 ? "▼" : "▲")}</text>
            </g>
          ))}
          <rect x={0} y={700 + ((t * 60) % 40)} width={1920} height={2} fill="#ffffff" opacity={0.04} />
          <rect x={0} y={FLOOR} width={1920} height={180} fill="#151b22" />
          <line x1={0} y1={FLOOR} x2={1920} y2={FLOOR} stroke="#2a323b" strokeWidth={4} />
        </g>
      );
  }
};
