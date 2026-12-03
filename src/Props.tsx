import React from "react";
import { C, SW, FONT_MARKER, FONT_HAND } from "./style";

// Every prop is drawn with its base centre at (0,0) unless noted, so it can sit on any floor line.
const sk = { stroke: C.ink, strokeWidth: SW, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const shade = (hex: string, amt: number) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v + amt * 255)));
  const r = f((n >> 16) & 255), g = f((n >> 8) & 255), b = f(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
};

export type PropArgs = { t: number; dur: number; a?: Record<string, any> };

// ---------- bricks ----------
export const Brick: React.FC<{ color?: string; studs?: number; w?: number; h?: number; worn?: boolean }> = ({ color = C.brick.red, studs = 4, w = 200, h = 90, worn }) => {
  const sw = w / studs;
  return (
    <g>
      <rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill={color} {...sk} />
      <rect x={-w / 2 + 6} y={-h + 6} width={w - 12} height={12} rx={4} fill={shade(color, 0.12)} />
      <rect x={-w / 2 + 6} y={-14} width={w - 12} height={8} rx={3} fill={shade(color, -0.12)} />
      {Array.from({ length: studs }).map((_, i) => {
        const cx = -w / 2 + sw * (i + 0.5);
        return (
          <g key={i}>
            <rect x={cx - sw * 0.32} y={-h - 18} width={sw * 0.64} height={20} fill={shade(color, -0.05)} {...sk} strokeWidth={3} />
            <ellipse cx={cx} cy={-h - 18} rx={sw * 0.32} ry={7} fill={shade(color, 0.15)} {...sk} strokeWidth={3} />
          </g>
        );
      })}
      {worn && <path d={`M ${-w / 4} ${-h + 20} l 14 18 l -8 14 l 16 18`} fill="none" {...sk} strokeWidth={3} />}
    </g>
  );
};

const BRICK_COLORS = [C.brick.red, C.brick.blue, C.brick.yellow, C.brick.green, C.brick.white];

export const BrickPile: React.FC<{ n?: number; seed?: number }> = ({ n = 14, seed = 3 }) => {
  const rnd = (i: number) => Math.abs(Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453) % 1;
  const items = Array.from({ length: n }).map((_, i) => {
    const row = Math.floor(Math.sqrt(i * 2));
    return { x: (rnd(i) - 0.5) * (280 - row * 40), y: -row * 34, r: (rnd(i + 9) - 0.5) * 50, c: BRICK_COLORS[i % 5] };
  });
  return (
    <g>
      {items.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.r}) scale(0.32)`}>
          <Brick color={b.c} studs={i % 3 === 0 ? 2 : 4} w={i % 3 === 0 ? 100 : 200} />
        </g>
      ))}
    </g>
  );
};

export const BrickTower: React.FC<{ rows?: number; t: number; grow?: boolean; dur?: number }> = ({ rows = 6, t, grow, dur = 3 }) => {
  const shown = grow ? Math.min(rows, Math.floor((t / Math.max(0.6, dur * 0.7)) * rows) + 1) : rows;
  return (
    <g>
      {Array.from({ length: shown }).map((_, i) => (
        <g key={i} transform={`translate(${i % 2 ? 22 : -22} ${-i * 62}) scale(0.62)`}>
          <Brick color={BRICK_COLORS[i % 5]} />
        </g>
      ))}
    </g>
  );
};

// a cheap knock-off brick with a price tag
export const CloneBrick: React.FC = () => (
  <g>
    <g transform="scale(0.9)"><Brick color="#c9a9a2" /></g>
    <g transform="translate(70 -150) rotate(12)">
      <rect x={-40} y={-24} width={80} height={44} rx={6} fill={C.white} {...sk} strokeWidth={3} />
      <text x={0} y={8} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={26} fill={C.red}>$1</text>
    </g>
  </g>
);

// ---------- 1930s wooden toys ----------
export const Duck: React.FC<{ painted?: boolean }> = ({ painted = true }) => (
  <g>
    <circle cx={-34} cy={-10} r={12} fill="#9a6a3e" {...sk} strokeWidth={3} />
    <circle cx={34} cy={-10} r={12} fill="#9a6a3e" {...sk} strokeWidth={3} />
    <path d="M -60 -30 Q -60 -78 -10 -76 L 30 -76 Q 34 -118 58 -118 Q 84 -118 82 -94 L 100 -88 L 80 -80 Q 76 -60 60 -52 Q 64 -26 30 -22 L -40 -22 Q -60 -22 -60 -30 Z" fill={painted ? C.yellow : "#d8a868"} {...sk} />
    <path d="M -30 -56 Q -6 -40 18 -58" fill="none" {...sk} strokeWidth={3} />
    <circle cx={62} cy={-100} r={4} fill={C.ink} />
    <path d="M -60 -30 L -100 -26" fill="none" {...sk} strokeWidth={2.5} />
  </g>
);

export const Yoyo: React.FC = () => (
  <g>
    <line x1={0} y1={-200} x2={0} y2={-60} {...sk} strokeWidth={2.5} />
    <circle cx={0} cy={-40} r={40} fill={C.red} {...sk} />
    <circle cx={0} cy={-40} r={14} fill="#9a6a3e" {...sk} strokeWidth={3} />
  </g>
);

export const Truck: React.FC = () => (
  <g>
    <rect x={-90} y={-90} width={110} height={56} rx={6} fill="#c79358" {...sk} />
    <path d="M 20 -34 L 20 -100 L 70 -100 L 90 -70 L 90 -34 Z" fill={C.blue} {...sk} />
    <rect x={34} y={-92} width={30} height={24} fill="#d7ecff" {...sk} strokeWidth={3} />
    {[-60, 60].map((x) => <circle key={x} cx={x} cy={-26} r={22} fill="#5c3b22" {...sk} />)}
  </g>
);

export const Ladder: React.FC = () => (
  <g fill="none" {...sk} strokeWidth={6} stroke="#8a5a32">
    <line x1={-40} y1={0} x2={-30} y2={-320} />
    <line x1={40} y1={0} x2={30} y2={-320} />
    {[40, 100, 160, 220, 280].map((y) => <line key={y} x1={-38 + y / 32} y1={-y} x2={38 - y / 32} y2={-y} />)}
  </g>
);

export const Hammer: React.FC = () => (
  <g transform="rotate(-30)">
    <rect x={-8} y={-120} width={16} height={120} rx={6} fill="#9a6a3e" {...sk} strokeWidth={3} />
    <rect x={-36} y={-150} width={72} height={34} rx={6} fill={C.gray} {...sk} strokeWidth={3} />
  </g>
);

export const Workbench: React.FC<{ w?: number }> = ({ w = 520 }) => (
  <g>
    <rect x={-w / 2} y={-170} width={w} height={34} fill="#a8733f" {...sk} />
    <line x1={-w / 2 + 30} y1={-136} x2={-w / 2 + 40} y2={0} {...sk} strokeWidth={8} stroke="#7a5134" />
    <line x1={w / 2 - 30} y1={-136} x2={w / 2 - 40} y2={0} {...sk} strokeWidth={8} stroke="#7a5134" />
    <line x1={-w / 2 + 36} y1={-50} x2={w / 2 - 36} y2={-50} {...sk} strokeWidth={6} stroke="#7a5134" />
  </g>
);

// ---------- fire ----------
export const Fire: React.FC<{ t: number; s?: number }> = ({ t }) => {
  const f = (k: number, ph: number) => Math.sin(t * k + ph);
  const flame = (h: number, w: number, col: string, ph: number) =>
    `M ${-w} 0 Q ${-w - 10} ${-h * 0.5} ${-w * 0.3 + f(9, ph) * 8} ${-h * 0.7} Q ${-w * 0.2} ${-h * 0.4} 0 ${-h + f(11, ph) * 14} Q ${w * 0.3} ${-h * 0.5} ${w * 0.5 + f(7, ph) * 8} ${-h * 0.75} Q ${w + 10} ${-h * 0.4} ${w} 0 Z`;
  return (
    <g>
      <path d={flame(260, 110, "#e8452f", 0)} fill="#e8452f" {...sk} />
      <path d={flame(190, 78, "#f59a2c", 1)} fill="#f59a2c" />
      <path d={flame(110, 44, "#ffd84a", 2)} fill="#ffd84a" />
    </g>
  );
};

// ---------- machines ----------
export const Machine: React.FC<{ t: number; label?: string }> = ({ t, label = "PLASTIC" }) => {
  const press = Math.max(0, Math.sin(t * 3)) * 22;
  return (
    <g>
      <rect x={-210} y={-300} width={420} height={300} rx={14} fill="#6f8f7e" {...sk} />
      <rect x={-180} y={-270} width={160} height={110} rx={8} fill="#2e3b36" {...sk} strokeWidth={3} />
      <circle cx={-140} cy={-215} r={18} fill={C.red} {...sk} strokeWidth={3} />
      <circle cx={-80} cy={-215} r={18} fill={C.yellow} {...sk} strokeWidth={3} />
      <rect x={20} y={-280 + press} width={150} height={60} fill="#9fb6a8" {...sk} strokeWidth={3} />
      <rect x={20} y={-150} width={150} height={60} fill="#55705f" {...sk} strokeWidth={3} />
      <rect x={-180} y={-130} width={160} height={40} rx={6} fill={C.white} {...sk} strokeWidth={3} />
      <text x={-100} y={-101} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={24} fill={C.ink}>{label}</text>
      <g transform="translate(95 -72) scale(0.22)"><Brick color={C.brick.red} /></g>
      <path d="M -150 -300 L -150 -360 L 150 -360 L 150 -300" fill="none" {...sk} strokeWidth={10} stroke="#55705f" />
    </g>
  );
};

// ---------- money ----------
export const Bill: React.FC<{ w?: number }> = ({ w = 120 }) => (
  <g>
    <rect x={-w / 2} y={-w * 0.25} width={w} height={w * 0.5} rx={4} fill="#8fcf86" {...sk} strokeWidth={3} />
    <circle cx={0} cy={0} r={w * 0.15} fill="#5fae5a" stroke={C.ink} strokeWidth={2} />
    <text x={0} y={w * 0.07} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={w * 0.18} fill={C.ink}>$</text>
  </g>
);

export const MoneyStack: React.FC<{ rows?: number; cols?: number }> = ({ rows = 4, cols = 3 }) => (
  <g>
    {Array.from({ length: rows }).map((_, r) =>
      Array.from({ length: cols - (r % 2 && cols > 1 ? 0 : 0) }).map((__, c) => (
        <g key={`${r}-${c}`} transform={`translate(${(c - (cols - 1) / 2) * 128 + (r % 2) * 10} ${-r * 46 - 30})`}>
          <rect x={-62} y={-22} width={124} height={44} rx={4} fill="#8fcf86" {...sk} strokeWidth={3} />
          <rect x={-14} y={-22} width={28} height={44} fill="#e8e1c8" stroke={C.ink} strokeWidth={2} />
        </g>
      ))
    )}
  </g>
);

// bills flying away (loss) or raining in (gain)
export const MoneyFly: React.FC<{ t: number; dir?: "away" | "in"; n?: number }> = ({ t, dir = "away", n = 9 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const ph = (t * 0.55 + i / n) % 1;
      const x = (i - n / 2) * 70 + Math.sin(t * 2 + i) * 30;
      const y = dir === "away" ? -ph * 520 : -520 + ph * 520;
      const op = dir === "away" ? 1 - ph : Math.min(1, ph * 3);
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 4 + i) * 25})`} opacity={op}>
          <Bill w={90} />
          {dir === "away" && (
            <g fill={C.white} {...sk} strokeWidth={2.5}>
              <path d={`M -10 -20 Q -40 ${-50 - Math.sin(t * 14 + i) * 16} -60 -30 Q -40 -26 -10 -20 Z`} />
              <path d={`M 10 -20 Q 40 ${-50 - Math.sin(t * 14 + i) * 16} 60 -30 Q 40 -26 10 -20 Z`} />
            </g>
          )}
        </g>
      );
    })}
  </g>
);

// ---------- screens & media ----------
export const GameTV: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-170} y={-260} width={340} height={210} rx={12} fill="#1c1f26" {...sk} />
    <rect x={-150} y={-242} width={300} height={170} rx={6} fill="#3a7bd5" />
    <rect x={-150} y={-112} width={300} height={40} fill="#4caf50" />
    <rect x={-110 + ((t * 140) % 220)} y={-150} width={34} height={38} fill={C.red} stroke={C.ink} strokeWidth={2} />
    <circle cx={60} cy={-200} r={16} fill={C.yellow} />
    <rect x={-40} y={-50} width={80} height={50} fill="#3a3a3a" {...sk} strokeWidth={3} />
  </g>
);

export const Controller: React.FC = () => (
  <g>
    <path d="M -50 -10 Q -60 -40 -30 -40 L 30 -40 Q 60 -40 50 -10 Q 44 10 26 0 L -26 0 Q -44 10 -50 -10 Z" fill="#3a3a3a" {...sk} strokeWidth={3} />
    <circle cx={22} cy={-24} r={5} fill={C.red} />
    <rect x={-32} y={-28} width={18} height={6} fill="#ddd" />
  </g>
);

export const TVShow: React.FC<{ text?: string }> = ({ text = "TV SHOW" }) => (
  <g>
    <rect x={-150} y={-230} width={300} height={190} rx={18} fill="#7a5134" {...sk} />
    <rect x={-128} y={-212} width={210} height={150} rx={12} fill="#d6eef5" {...sk} strokeWidth={3} />
    <text x={-23} y={-128} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={30} fill={C.ink}>{text}</text>
    <circle cx={115} cy={-180} r={10} fill={C.ink} />
    <circle cx={115} cy={-145} r={10} fill={C.ink} />
    <line x1={-40} y1={-230} x2={-80} y2={-290} {...sk} />
    <line x1={20} y1={-230} x2={60} y2={-290} {...sk} />
    <line x1={-100} y1={-40} x2={-110} y2={0} {...sk} strokeWidth={6} />
    <line x1={100} y1={-40} x2={110} y2={0} {...sk} strokeWidth={6} />
  </g>
);

export const Screen: React.FC<{ w?: number; h?: number; children?: React.ReactNode; dark?: boolean }> = ({ w = 700, h = 380, children, dark }) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill={dark ? "#1b1d24" : C.white} {...sk} />
    {children}
  </g>
);

// ---------- products LEGO tried ----------
export const Shirt: React.FC<{ color?: string }> = ({ color = C.brick.red }) => (
  <g>
    <path d="M -40 -160 L -90 -130 L -70 -90 L -50 -100 L -50 0 L 50 0 L 50 -100 L 70 -90 L 90 -130 L 40 -160 Q 0 -130 -40 -160 Z" fill={color} {...sk} />
    <g transform="translate(0 -70) scale(0.22)"><Brick color={C.brick.yellow} /></g>
  </g>
);

export const Watch: React.FC = () => (
  <g>
    <rect x={-22} y={-170} width={44} height={170} rx={10} fill={C.brick.blue} {...sk} />
    <circle cx={0} cy={-85} r={44} fill={C.brick.yellow} {...sk} />
    <circle cx={0} cy={-85} r={32} fill={C.white} {...sk} strokeWidth={3} />
    <line x1={0} y1={-85} x2={0} y2={-108} {...sk} strokeWidth={3} />
    <line x1={0} y1={-85} x2={16} y2={-78} {...sk} strokeWidth={3} />
  </g>
);

export const FerrisWheel: React.FC<{ t: number }> = ({ t }) => {
  const rot = t * 12;
  return (
    <g>
      <line x1={-90} y1={0} x2={0} y2={-200} {...sk} strokeWidth={7} />
      <line x1={90} y1={0} x2={0} y2={-200} {...sk} strokeWidth={7} />
      <g transform={`translate(0 -200) rotate(${rot})`}>
        <circle r={170} fill="none" {...sk} strokeWidth={6} />
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return <line key={i} x1={0} y1={0} x2={Math.cos(a) * 170} y2={Math.sin(a) * 170} {...sk} strokeWidth={3} />;
        })}
      </g>
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2 + (rot * Math.PI) / 180;
        return <rect key={i} x={Math.cos(a) * 170 - 16} y={-200 + Math.sin(a) * 170} width={32} height={26} rx={5} fill={BRICK_COLORS[i % 5]} {...sk} strokeWidth={3} />;
      })}
      <circle cx={0} cy={-200} r={14} fill={C.yellow} {...sk} strokeWidth={3} />
    </g>
  );
};

export const ActionFigure: React.FC = () => (
  <g>
    <rect x={-70} y={-260} width={140} height={260} rx={10} fill="#e14b3b" {...sk} />
    <rect x={-54} y={-220} width={108} height={180} rx={6} fill="#cfe8f3" {...sk} strokeWidth={3} />
    <circle cx={0} cy={-180} r={20} fill={C.gray} {...sk} strokeWidth={3} />
    <rect x={-22} y={-160} width={44} height={60} fill="#5d6d7e" {...sk} strokeWidth={3} />
    <line x1={-12} y1={-100} x2={-14} y2={-60} {...sk} />
    <line x1={12} y1={-100} x2={14} y2={-60} {...sk} />
    <text x={0} y={-232} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={22} fill={C.white}>HERO!</text>
  </g>
);

export const Minifig: React.FC<{ color?: string }> = ({ color = C.brick.red }) => (
  <g>
    <rect x={-40} y={-70} width={36} height={70} fill={C.brick.blue} {...sk} strokeWidth={3} />
    <rect x={4} y={-70} width={36} height={70} fill={C.brick.blue} {...sk} strokeWidth={3} />
    <path d="M -46 -160 L 46 -160 L 56 -70 L -56 -70 Z" fill={color} {...sk} />
    <rect x={-30} y={-232} width={60} height={68} rx={16} fill={C.brick.yellow} {...sk} />
    <rect x={-16} y={-252} width={32} height={20} rx={4} fill={C.brick.yellow} {...sk} strokeWidth={3} />
    <circle cx={-12} cy={-206} r={4} fill={C.ink} />
    <circle cx={12} cy={-206} r={4} fill={C.ink} />
    <path d="M -12 -190 Q 0 -180 12 -190" fill="none" {...sk} strokeWidth={3} />
  </g>
);

export const Castle: React.FC = () => (
  <g>
    <rect x={-160} y={-220} width={320} height={220} fill="#9aa3ad" {...sk} />
    {[-160, -100, -40, 20, 80, 140].map((x) => <rect key={x} x={x} y={-250} width={20} height={30} fill="#9aa3ad" {...sk} strokeWidth={3} />)}
    <rect x={-210} y={-320} width={80} height={320} fill="#8a939d" {...sk} />
    <rect x={130} y={-320} width={80} height={320} fill="#8a939d" {...sk} />
    <path d="M -40 0 L -40 -90 Q 0 -140 40 -90 L 40 0 Z" fill="#5c3b22" {...sk} />
    <line x1={170} y1={-320} x2={170} y2={-400} {...sk} />
    <path d="M 170 -400 L 230 -385 L 170 -370 Z" fill={C.red} {...sk} strokeWidth={3} />
  </g>
);

export const Rocket: React.FC<{ t?: number }> = ({ t = 0 }) => (
  <g transform={`translate(0 ${Math.sin(t * 6) * 4})`}>
    <path d="M 0 -300 Q 70 -220 60 -80 L -60 -80 Q -70 -220 0 -300 Z" fill={C.white} {...sk} />
    <circle cx={0} cy={-190} r={26} fill="#8fd0ff" {...sk} />
    <path d="M -60 -150 L -110 -60 L -60 -80 Z" fill={C.red} {...sk} />
    <path d="M 60 -150 L 110 -60 L 60 -80 Z" fill={C.red} {...sk} />
    <path d={`M -36 -80 Q 0 ${10 + Math.sin(t * 20) * 14} 36 -80 Z`} fill="#f59a2c" {...sk} strokeWidth={3} />
  </g>
);

export const Spaceship: React.FC = () => (
  <g>
    <path d="M -200 -60 L 160 -90 L 220 -60 L 160 -30 Z" fill="#d8dde3" {...sk} />
    <path d="M -120 -60 L -180 -150 L -60 -70 Z" fill="#b8c0c8" {...sk} />
    <path d="M -120 -60 L -180 30 L -60 -50 Z" fill="#b8c0c8" {...sk} />
    <ellipse cx={120} cy={-66} rx={30} ry={12} fill="#8fd0ff" {...sk} strokeWidth={3} />
    <rect x={-220} y={-72} width={24} height={24} fill="#f59a2c" />
  </g>
);

export const WizardHat: React.FC = () => (
  <g>
    <path d="M -110 0 Q 0 -30 110 0 Q 0 24 -110 0 Z" fill="#3b2a6b" {...sk} />
    <path d="M -64 -6 Q -20 -150 30 -230 Q 20 -150 64 -6 Z" fill="#4b3a8b" {...sk} />
    <path d="M -6 -100 l 8 -18 l 8 18 l 18 2 l -14 12 l 4 18 l -16 -10 l -16 10 l 4 -18 l -14 -12 Z" fill={C.yellow} stroke={C.ink} strokeWidth={2} />
  </g>
);

// ---------- office objects ----------
export const Desk: React.FC<{ w?: number; nameplate?: string }> = ({ w = 460, nameplate }) => (
  <g>
    <rect x={-w / 2} y={-160} width={w} height={26} fill="#8a5a3a" {...sk} />
    <rect x={-w / 2 + 16} y={-134} width={w - 32} height={134} fill="#7a4e32" {...sk} />
    <line x1={-w / 2 + 16} y1={-80} x2={w / 2 - 16} y2={-80} {...sk} strokeWidth={3} />
    <circle cx={-w / 4} cy={-107} r={5} fill={C.yellow} {...sk} strokeWidth={2} />
    <circle cx={w / 4} cy={-107} r={5} fill={C.yellow} {...sk} strokeWidth={2} />
    {nameplate && (
      <g transform="translate(60 -160)">
        <path d="M -70 0 L -60 -40 L 60 -40 L 70 0 Z" fill={C.yellow} {...sk} strokeWidth={3} />
        <text x={0} y={-11} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={24} fill={C.ink}>{nameplate}</text>
      </g>
    )}
  </g>
);

export const Chair: React.FC<{ color?: string }> = ({ color = "#7d1f2a" }) => (
  <g>
    <rect x={-60} y={-300} width={120} height={180} rx={24} fill={color} {...sk} />
    <rect x={-66} y={-130} width={132} height={30} rx={12} fill={shade(color, -0.05)} {...sk} />
    <line x1={0} y1={-100} x2={0} y2={-30} {...sk} strokeWidth={8} />
    <line x1={-50} y1={-10} x2={50} y2={-10} {...sk} strokeWidth={6} />
    <circle cx={-50} cy={-6} r={6} fill={C.ink} />
    <circle cx={50} cy={-6} r={6} fill={C.ink} />
  </g>
);

export const LongTable: React.FC<{ w?: number }> = ({ w = 1300 }) => (
  <g>
    <rect x={-w / 2} y={-150} width={w} height={34} rx={6} fill="#8a5a3a" {...sk} />
    <rect x={-w / 2 + 20} y={-116} width={w - 40} height={116} fill="#6e452c" {...sk} />
    {[-0.3, 0, 0.3].map((k) => (
      <g key={k} transform={`translate(${k * w} -150)`}>
        <rect x={-18} y={-30} width={36} height={30} rx={4} fill="#cfe8f3" opacity={0.85} stroke={C.ink} strokeWidth={2} />
      </g>
    ))}
  </g>
);

export const Box: React.FC<{ text?: string; w?: number; h?: number; open?: boolean }> = ({ text, w = 200, h = 150, open }) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} fill="#c99a62" {...sk} />
    <line x1={-w / 2} y1={-h + 26} x2={w / 2} y2={-h + 26} {...sk} strokeWidth={3} />
    {open && (
      <g fill="#b88a52" {...sk} strokeWidth={3}>
        <path d={`M ${-w / 2} ${-h} L ${-w / 2 - 30} ${-h - 50} L 0 ${-h - 30} L 0 ${-h} Z`} />
        <path d={`M ${w / 2} ${-h} L ${w / 2 + 30} ${-h - 50} L 0 ${-h - 30} L 0 ${-h} Z`} />
      </g>
    )}
    {text && <text x={0} y={-h / 2 + 18} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={Math.min(34, (w / text.length) * 1.6)} fill={C.ink}>{text}</text>}
  </g>
);

export const Clipboard: React.FC = () => (
  <g>
    <rect x={-40} y={-56} width={80} height={104} rx={6} fill="#a8733f" {...sk} strokeWidth={3} />
    <rect x={-30} y={-44} width={60} height={84} fill={C.white} stroke={C.ink} strokeWidth={2} />
    {[-28, -14, 0, 14].map((y) => <line key={y} x1={-22} y1={y} x2={22} y2={y} stroke={C.inkSoft} strokeWidth={2.5} />)}
    <rect x={-16} y={-64} width={32} height={16} rx={4} fill={C.gray} {...sk} strokeWidth={2.5} />
  </g>
);

export const Paper: React.FC<{ text?: string }> = ({ text }) => (
  <g>
    <rect x={-44} y={-60} width={88} height={116} rx={3} fill={C.white} {...sk} strokeWidth={3} />
    {text ? (
      <text x={0} y={6} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={20} fill={C.red}>{text}</text>
    ) : (
      [-36, -20, -4, 12, 28].map((y) => <line key={y} x1={-30} y1={y} x2={30} y2={y} stroke={C.inkSoft} strokeWidth={2.5} />)
    )}
  </g>
);

export const Lightbulb: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i / 8) * Math.PI * 2;
      const r1 = 80 + Math.sin(t * 6) * 6;
      return <line key={i} x1={Math.cos(a) * r1} y1={-100 + Math.sin(a) * r1} x2={Math.cos(a) * (r1 + 30)} y2={-100 + Math.sin(a) * (r1 + 30)} stroke={C.yellow} strokeWidth={8} strokeLinecap="round" />;
    })}
    <circle cx={0} cy={-110} r={58} fill="#ffe37a" {...sk} />
    <rect x={-26} y={-58} width={52} height={40} rx={6} fill={C.gray} {...sk} strokeWidth={3} />
    <path d="M -16 -110 Q 0 -80 16 -110" fill="none" {...sk} strokeWidth={3} />
  </g>
);

export const Trophy: React.FC<{ text?: string }> = ({ text = "#1" }) => (
  <g>
    <rect x={-70} y={-40} width={140} height={40} rx={4} fill="#5c3b22" {...sk} />
    <rect x={-20} y={-100} width={40} height={60} fill="#e2b33c" {...sk} />
    <path d="M -90 -260 L 90 -260 Q 90 -110 0 -100 Q -90 -110 -90 -260 Z" fill="#f4c94a" {...sk} />
    <path d="M -90 -230 Q -150 -230 -130 -180 Q -115 -150 -78 -160" fill="none" {...sk} strokeWidth={8} stroke="#e2b33c" />
    <path d="M 90 -230 Q 150 -230 130 -180 Q 115 -150 78 -160" fill="none" {...sk} strokeWidth={8} stroke="#e2b33c" />
    <text x={0} y={-162} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={52} fill={C.ink}>{text}</text>
  </g>
);

export const Newspaper: React.FC<{ head?: string; sub?: string }> = ({ head = "HEADLINE", sub = "" }) => (
  <g>
    <rect x={-230} y={-300} width={460} height={300} fill="#f2efe6" {...sk} />
    <text x={0} y={-262} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={26} fill={C.ink}>THE DAILY BRICK</text>
    <line x1={-210} y1={-248} x2={210} y2={-248} {...sk} strokeWidth={2} />
    <text x={0} y={-188} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={head.length > 14 ? 40 : 54} fill={C.ink}>{head}</text>
    <text x={0} y={-146} textAnchor="middle" fontFamily={FONT_HAND} fontWeight={700} fontSize={26} fill={C.inkSoft}>{sub}</text>
    {[-110, -86, -62, -38].map((y) => (
      <g key={y}>
        <line x1={-200} y1={y} x2={-10} y2={y} stroke="#aaa" strokeWidth={4} />
        <line x1={10} y1={y} x2={200} y2={y} stroke="#aaa" strokeWidth={4} />
      </g>
    ))}
  </g>
);

export const Podium: React.FC<{ place?: string; h?: number; color?: string }> = ({ place = "1", h = 200, color = C.yellow }) => (
  <g>
    <rect x={-110} y={-h} width={220} height={h} fill={color} {...sk} />
    <text x={0} y={-h / 2 + 30} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={90} fill={C.ink}>{place}</text>
  </g>
);

export const Popcorn: React.FC = () => (
  <g>
    {[-30, -10, 10, 30, -20, 0, 20].map((x, i) => <circle key={i} cx={x} cy={-130 - (i > 3 ? 18 : 0)} r={16} fill="#fff6d6" {...sk} strokeWidth={2.5} />)}
    <path d="M -50 -120 L 50 -120 L 38 0 L -38 0 Z" fill={C.white} {...sk} />
    {[-30, 0, 30].map((x) => <path key={x} d={`M ${x - 6} -120 L ${x + 6} -120 L ${x * 0.76 + 5} 0 L ${x * 0.76 - 5} 0 Z`} fill={C.red} />)}
  </g>
);

export const Key: React.FC = () => (
  <g>
    <circle cx={-50} cy={0} r={30} fill="none" {...sk} strokeWidth={10} stroke="#e2b33c" />
    <line x1={-20} y1={0} x2={70} y2={0} {...sk} strokeWidth={12} stroke="#e2b33c" />
    <line x1={50} y1={0} x2={50} y2={22} {...sk} strokeWidth={10} stroke="#e2b33c" />
    <line x1={68} y1={0} x2={68} y2={18} {...sk} strokeWidth={10} stroke="#e2b33c" />
  </g>
);

export const Door: React.FC<{ open?: number }> = ({ open = 0 }) => (
  <g>
    <rect x={-90} y={-360} width={180} height={360} fill="#3a2c22" {...sk} />
    <g transform={`translate(-90 0) scale(${1 - open * 0.75} 1) translate(90 0)`}>
      <rect x={-90} y={-360} width={180} height={360} fill="#8a5a3a" {...sk} />
      <rect x={-64} y={-330} width={128} height={130} fill="#7a4e32" {...sk} strokeWidth={3} />
      <rect x={-64} y={-170} width={128} height={140} fill="#7a4e32" {...sk} strokeWidth={3} />
      <circle cx={60} cy={-180} r={10} fill={C.yellow} {...sk} strokeWidth={3} />
    </g>
  </g>
);

export const Calendar: React.FC<{ text: string; sub?: string }> = ({ text, sub }) => (
  <g>
    <rect x={-90} y={-130} width={180} height={130} rx={8} fill={C.white} {...sk} />
    <rect x={-90} y={-130} width={180} height={42} rx={8} fill={C.red} {...sk} />
    {sub && <text x={0} y={-100} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={24} fill={C.white}>{sub}</text>}
    <text x={0} y={-26} textAnchor="middle" fontFamily={FONT_MARKER} fontSize={text.length > 4 ? 40 : 56} fill={C.ink}>{text}</text>
  </g>
);

export const Frame: React.FC<{ children?: React.ReactNode; w?: number; h?: number }> = ({ children, w = 180, h = 220 }) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} fill="#c79a3c" {...sk} />
    <rect x={-w / 2 + 16} y={-h + 16} width={w - 32} height={h - 32} fill="#e9dcc3" {...sk} strokeWidth={3} />
    <g transform={`translate(0 ${-14})`}>{children}</g>
  </g>
);

export const Plant: React.FC = () => (
  <g>
    {[-50, -25, 0, 25, 50].map((a, i) => <path key={i} d={`M 0 -90 Q ${a * 1.2} -170 ${a * 2} -${190 + (i % 2) * 40}`} fill="none" stroke="#3f8a4a" strokeWidth={14} strokeLinecap="round" />)}
    <path d="M -50 -100 L 50 -100 L 38 0 L -38 0 Z" fill="#b8643a" {...sk} />
  </g>
);

export const Shelf: React.FC<{ w?: number; items?: "pieces" | "boxes" }> = ({ w = 520, items = "pieces" }) => {
  const rnd = (i: number) => Math.abs(Math.sin(i * 91.7) * 1000) % 1;
  return (
    <g>
      {[0, 1, 2].map((r) => (
        <g key={r} transform={`translate(0 ${-r * 140})`}>
          <rect x={-w / 2} y={-14} width={w} height={14} fill="#8a5a3a" {...sk} strokeWidth={3} />
          {Array.from({ length: 9 }).map((_, i) => {
            const x = -w / 2 + 30 + i * ((w - 60) / 9);
            const k = r * 9 + i;
            return items === "boxes" ? (
              <rect key={i} x={x} y={-14 - 60 - rnd(k) * 40} width={46} height={60 + rnd(k) * 40} fill={["#c99a62", "#b88a52", "#d6aa72"][k % 3]} {...sk} strokeWidth={3} />
            ) : (
              <g key={i} transform={`translate(${x + 20} -14) rotate(${(rnd(k) - 0.5) * 30}) scale(${0.12 + rnd(k + 3) * 0.1})`}>
                <Brick color={BRICK_COLORS[k % 5]} studs={1 + (k % 4)} w={60 + (k % 4) * 50} h={60 + (k % 3) * 40} />
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
};

export const Arrow: React.FC<{ len?: number; color?: string }> = ({ len = 200, color = C.red }) => (
  <g>
    <path d={`M 0 0 L ${len - 40} 0`} fill="none" stroke={color} strokeWidth={18} strokeLinecap="round" />
    <path d={`M ${len - 50} -34 L ${len} 0 L ${len - 50} 34 Z`} fill={color} {...sk} strokeWidth={3} />
  </g>
);

export const Crown: React.FC = () => (
  <g>
    <path d="M -80 0 L -90 -100 L -45 -55 L 0 -120 L 45 -55 L 90 -100 L 80 0 Z" fill="#f4c94a" {...sk} />
    {[-45, 0, 45].map((x) => <circle key={x} cx={x} cy={-25} r={10} fill={C.red} {...sk} strokeWidth={2} />)}
  </g>
);

export const Magnifier: React.FC = () => (
  <g>
    <line x1={40} y1={40} x2={100} y2={100} {...sk} strokeWidth={14} stroke="#5c3b22" />
    <circle cx={0} cy={0} r={56} fill="#d6eef5" fillOpacity={0.6} {...sk} strokeWidth={8} />
  </g>
);

export const Gamepad = Controller;

export const Couch: React.FC = () => (
  <g>
    <rect x={-300} y={-240} width={600} height={130} rx={30} fill="#4a6fa5" {...sk} />
    <rect x={-330} y={-170} width={60} height={150} rx={22} fill="#3f5f8f" {...sk} />
    <rect x={270} y={-170} width={60} height={150} rx={22} fill="#3f5f8f" {...sk} />
    <rect x={-270} y={-130} width={540} height={90} rx={14} fill="#5a7fb5" {...sk} />
    <line x1={0} y1={-130} x2={0} y2={-40} {...sk} strokeWidth={3} />
    <line x1={-260} y1={-20} x2={-260} y2={0} {...sk} strokeWidth={8} />
    <line x1={260} y1={-20} x2={260} y2={0} {...sk} strokeWidth={8} />
  </g>
);

export const Checklist: React.FC<{ items: string[]; t: number; dur: number }> = ({ items, t, dur }) => (
  <g>
    <rect x={-260} y={-60 - items.length * 70} width={520} height={items.length * 70 + 60} rx={10} fill={C.white} {...sk} />
    {items.map((s, i) => {
      const on = t > (0.15 + (i / items.length) * 0.6) * dur;
      const y = -30 - (items.length - 1 - i) * 70 - 10;
      return (
        <g key={i} opacity={on ? 1 : 0.25}>
          <rect x={-226} y={y - 36} width={40} height={40} rx={6} fill="none" {...sk} strokeWidth={3} />
          {on && <path d={`M -220 ${y - 18} L -208 ${y - 4} L -186 ${y - 40}`} fill="none" stroke={C.green} strokeWidth={7} strokeLinecap="round" />}
          <text x={-170} y={y} fontFamily={FONT_MARKER} fontSize={36} fill={C.ink}>{s}</text>
        </g>
      );
    })}
  </g>
);
