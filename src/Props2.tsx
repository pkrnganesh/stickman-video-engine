import React from "react";
import { C, SW, FONT_MARKER } from "./style";
import { NV_GREEN } from "./Sets2";

// Tech-story props. Base centre at (0,0) like Props.tsx.
const sk = { stroke: C.ink, strokeWidth: SW, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const Chip: React.FC<{ label?: string; glow?: number }> = ({ label = "GPU", glow = 0 }) => (
  <g>
    {glow > 0 && <rect x={-150} y={-300} width={300} height={300} rx={30} fill={NV_GREEN} opacity={0.25 * glow} style={{ filter: "blur(18px)" }} />}
    {Array.from({ length: 8 }).map((_, i) => (
      <g key={i} fill="#c9a85a" stroke={C.ink} strokeWidth={2}>
        <rect x={-108 + i * 28} y={-262} width={12} height={22} />
        <rect x={-108 + i * 28} y={-40} width={12} height={22} />
        <rect x={-142} y={-226 + i * 24} width={22} height={12} />
        <rect x={120} y={-226 + i * 24} width={22} height={12} />
      </g>
    ))}
    <rect x={-120} y={-240} width={240} height={220} rx={14} fill="#1f2a1a" {...sk} />
    <rect x={-80} y={-200} width={160} height={140} rx={8} fill="#2f3a2a" stroke={NV_GREEN} strokeWidth={4} />
    <text x={0} y={-118} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={42} fill={NV_GREEN}>{label}</text>
  </g>
);

export const GpuCard: React.FC<{ t: number; label?: string }> = ({ t, label = "GPU" }) => (
  <g>
    <rect x={-260} y={-150} width={520} height={130} rx={18} fill="#2a2d33" {...sk} />
    <rect x={-260} y={-30} width={520} height={18} fill="#1b5e20" {...sk} strokeWidth={3} />
    {[-130, 110].map((cx) => (
      <g key={cx} transform={`translate(${cx} -85)`}>
        <circle r={52} fill="#15171b" {...sk} strokeWidth={3} />
        <g transform={`rotate(${t * 720})`}>
          {[0, 72, 144, 216, 288].map((a) => <path key={a} d="M 0 0 Q 18 -20 6 -46 Q -8 -24 0 0 Z" fill="#3a3e46" transform={`rotate(${a})`} />)}
        </g>
        <circle r={10} fill={NV_GREEN} />
      </g>
    ))}
    <rect x={-20} y={-120} width={6} height={70} fill={NV_GREEN} />
    <text x={0} y={-160} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={34} fill={C.ink}>{label}</text>
  </g>
);

export const Rack: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-90} y={-420} width={180} height={420} rx={8} fill="#1d2630" {...sk} />
    {Array.from({ length: 12 }).map((_, i) => (
      <g key={i}>
        <rect x={-74} y={-404 + i * 33} width={148} height={26} rx={3} fill="#2a3644" />
        <circle cx={50} cy={-391 + i * 33} r={5} fill={(Math.floor(t * 5) + i) % 3 ? NV_GREEN : "#2b3a1a"} />
      </g>
    ))}
  </g>
);

export const Dgx: React.FC = () => (
  <g>
    <rect x={-170} y={-170} width={340} height={170} rx={10} fill="#c9a24a" {...sk} />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-150 + i * 34} y={-150} width={22} height={130} rx={4} fill="#a5832f" />)}
    <text x={0} y={-188} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={34} fill={C.ink}>DGX-1</text>
  </g>
);

export const Mop: React.FC = () => (
  <g>
    <line x1={0} y1={-300} x2={30} y2={-40} stroke="#8a5a32" strokeWidth={10} strokeLinecap="round" />
    <path d="M 0 -40 L 70 -40 L 90 0 L -20 0 Z" fill="#e9e3d6" {...sk} strokeWidth={3} />
    {[-6, 14, 34, 54, 74].map((x) => <line key={x} x1={x} y1={-30} x2={x + 4} y2={-2} stroke={C.ink} strokeWidth={2} />)}
  </g>
);

export const Bucket: React.FC = () => (
  <g>
    <path d="M -70 -140 L 70 -140 L 56 0 L -56 0 Z" fill="#3c6fb6" {...sk} />
    <ellipse cx={0} cy={-140} rx={70} ry={14} fill="#8fd0ff" {...sk} strokeWidth={3} />
    <path d="M -70 -140 Q 0 -230 70 -140" fill="none" {...sk} strokeWidth={3} />
  </g>
);

export const Toilet: React.FC = () => (
  <g>
    <rect x={-50} y={-260} width={100} height={110} rx={10} fill={C.white} {...sk} />
    <path d="M -80 -150 L 80 -150 Q 80 -60 20 -40 L 30 0 L -30 0 L -20 -40 Q -80 -60 -80 -150 Z" fill={C.white} {...sk} />
    <ellipse cx={0} cy={-150} rx={80} ry={16} fill="#e6eef2" {...sk} strokeWidth={3} />
  </g>
);

export const PingPong: React.FC<{ t: number }> = ({ t }) => {
  const bx = Math.sin(t * 4) * 260;
  const by = -280 - Math.abs(Math.cos(t * 4)) * 110;
  return (
    <g>
      <rect x={-340} y={-200} width={680} height={24} fill="#2e6b3f" {...sk} />
      <line x1={0} y1={-200} x2={0} y2={-250} stroke={C.ink} strokeWidth={4} />
      <rect x={-6} y={-250} width={12} height={50} fill="#ffffff" opacity={0.6} />
      {[-300, 300].map((x) => <line key={x} x1={x} y1={-176} x2={x} y2={0} {...sk} strokeWidth={8} />)}
      <circle cx={bx} cy={by} r={12} fill="#ff8c1a" {...sk} strokeWidth={2} />
    </g>
  );
};

export const Paddle: React.FC = () => (
  <g>
    <ellipse cx={0} cy={-60} rx={42} ry={48} fill={C.red} {...sk} />
    <rect x={-10} y={-16} width={20} height={50} rx={6} fill="#8a5a32" {...sk} strokeWidth={3} />
  </g>
);

export const Dishes: React.FC = () => (
  <g>
    {Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={(i % 2) * 6} cy={-14 - i * 16} rx={80} ry={14} fill="#f4f1ea" {...sk} strokeWidth={3} />)}
    <circle cx={60} cy={-150} r={9} fill="#cfe8f3" stroke={C.ink} strokeWidth={2} />
    <circle cx={-50} cy={-170} r={6} fill="#cfe8f3" stroke={C.ink} strokeWidth={2} />
  </g>
);

export const Coffee: React.FC = () => (
  <g>
    <path d="M -36 -80 L 36 -80 L 28 0 L -28 0 Z" fill={C.white} {...sk} strokeWidth={3} />
    <path d="M 34 -64 Q 60 -60 52 -34 Q 46 -22 30 -24" fill="none" {...sk} strokeWidth={3} />
    {[-14, 6].map((x) => <path key={x} d={`M ${x} -96 q -10 -16 0 -32 q 10 -16 0 -30`} fill="none" stroke="#9aa" strokeWidth={3} />)}
  </g>
);

export const Plane: React.FC = () => (
  <g>
    <path d="M -220 -40 Q -200 -70 -120 -70 L 200 -70 Q 240 -60 240 -40 Q 240 -20 200 -12 L -120 -12 Q -200 -12 -220 -40 Z" fill={C.white} {...sk} />
    <path d="M -10 -60 L -90 -170 L -40 -170 L 70 -60 Z" fill="#c9d4de" {...sk} />
    <path d="M -10 -22 L -70 60 L -30 60 L 60 -22 Z" fill="#c9d4de" {...sk} />
    <path d="M 160 -70 L 200 -140 L 230 -140 L 220 -70 Z" fill={C.red} {...sk} />
    {[-80, -40, 0, 40, 80, 120].map((x) => <circle key={x} cx={x} cy={-48} r={9} fill="#8fd0ff" {...sk} strokeWidth={2} />)}
  </g>
);

export const Triangles: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`rotate(${Math.sin(t) * 6} 0 -150)`}>
    {[[-120, -60, 0, -260, 120, -60], [0, -260, 120, -60, 200, -240], [-120, -60, -200, -240, 0, -260]].map((p, i) => (
      <polygon key={i} points={`${p[0]},${p[1]} ${p[2]},${p[3]} ${p[4]},${p[5]}`} fill={NV_GREEN} fillOpacity={0.35 + i * 0.2} {...sk} strokeWidth={3} />
    ))}
  </g>
);

export const Curves: React.FC = () => (
  <g>
    <path d="M -200 -60 Q -100 -300 0 -160 Q 100 -20 200 -260" fill="none" stroke="#e58b3a" strokeWidth={14} strokeLinecap="round" />
    <path d="M -200 -20 Q -80 -240 20 -110 Q 120 20 210 -200" fill="none" stroke="#e58b3a" strokeOpacity={0.5} strokeWidth={8} strokeLinecap="round" />
  </g>
);

export const Phone: React.FC<{ text?: string; sub?: string }> = ({ text = "", sub = "" }) => (
  <g>
    <rect x={-90} y={-330} width={180} height={330} rx={26} fill="#1b1c1f" {...sk} />
    <rect x={-76} y={-300} width={152} height={270} rx={10} fill="#f4f6f8" />
    <text x={0} y={-230} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={22} fill={C.ink}>{text}</text>
    <text x={0} y={-160} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={34} fill={NV_GREEN}>{sub}</text>
    <rect x={-50} y={-100} width={100} height={36} rx={18} fill={NV_GREEN} />
  </g>
);

export const JacketHanger: React.FC = () => (
  <g>
    <path d="M 0 -380 q 0 -24 18 -24 q 18 0 18 18" fill="none" {...sk} strokeWidth={4} />
    <path d="M -110 -330 L 0 -380 L 110 -330" fill="none" {...sk} strokeWidth={5} />
    <path d="M -110 -330 L -150 -100 L -70 -100 L -60 -60 L 60 -60 L 70 -100 L 150 -100 L 110 -330 Q 0 -300 -110 -330 Z" fill="#1b1c1f" {...sk} />
    <path d="M -30 -330 L 0 -200 L 30 -330" fill="none" stroke="#6b6e75" strokeWidth={4} />
    <path d="M -100 -300 Q -120 -200 -110 -110" fill="none" stroke="#7a7d84" strokeOpacity={0.6} strokeWidth={5} />
  </g>
);
