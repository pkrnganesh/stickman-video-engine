import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { Character } from "./Character";
import { Brick, MoneyFly, BrickTower } from "./Props";
import { C, FONT_TE } from "./style";
import { lego } from "./episodes/lego";
import { jensen } from "./episodes/jensen";
import { JacketHanger, Mop } from "./Props2";

const { fontFamily: ANTON } = loadAnton("normal", { weights: ["400"], subsets: ["latin"] });

const Outline: React.FC<{ x: number; y: number; size: number; fill: string; children: string; anchor?: "start" | "middle" | "end"; rot?: number; font?: string }> = ({
  x, y, size, fill, children, anchor = "start", rot = 0, font = ANTON,
}) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <text x={x} y={y} fontFamily={font} fontSize={size} textAnchor={anchor} fill="none" stroke="#111" strokeWidth={size * 0.16} strokeLinejoin="round">{children}</text>
    <text x={x} y={y} fontFamily={font} fontSize={size} textAnchor={anchor} fill={fill}>{children}</text>
  </g>
);


const Badge: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={text.length * 40 + 50} height={86} rx={14} fill="#76b900" stroke="#111" strokeWidth={8} />
    <text x={25} y={66} fontFamily={ANTON} fontSize={64} fill="#111">{text}</text>
  </g>
);

export const Thumbnail: React.FC<{ variant?: number }> = ({ variant = 0 }) => {
  const cast = lego.cast;
  const jc = jensen.cast;
  if (variant === 5) {
    // "He quit, then came back": crossed-out RESIGNED + big HE'S BACK
    return (
      <AbsoluteFill>
        <svg viewBox="0 0 1280 720" width="100%" height="100%">
          <defs>
            <radialGradient id="gj5" cx="0.65" cy="0.45" r="0.8">
              <stop offset="0" stopColor="#9be22d" />
              <stop offset="0.6" stopColor="#3d6b0a" />
              <stop offset="1" stopColor="#0d1a03" />
            </radialGradient>
          </defs>
          <rect width={1280} height={720} fill="url(#gj5)" />
          <g transform="translate(940 1230) scale(3.6)"><Character look={jc.jensen} t={0.5} expr="happy" pose="stand" /></g>
          <Outline x={40} y={130} size={96} fill="#ffffff">RESIGNED</Outline>
          <line x1={30} y1={95} x2={470} y2={95} stroke="#ff3b2f" strokeWidth={16} strokeLinecap="round" />
          <Badge x={44} y={185} text="11 DAYS LATER" />
          <Outline x={40} y={430} size={170} fill="#c6ff4a">HE'S</Outline>
          <Outline x={40} y={600} size={170} fill="#c6ff4a">BACK</Outline>
        </svg>
      </AbsoluteFill>
    );
  }
  if (variant === 3 || variant === 4) {
    return (
      <AbsoluteFill>
        <svg viewBox="0 0 1280 720" width="100%" height="100%">
          <defs>
            <radialGradient id="gj" cx="0.65" cy="0.45" r="0.8">
              <stop offset="0" stopColor="#9be22d" />
              <stop offset="0.6" stopColor="#3d6b0a" />
              <stop offset="1" stopColor="#0d1a03" />
            </radialGradient>
          </defs>
          <rect width={1280} height={720} fill="url(#gj)" />
          {variant === 3 ? (
            <>
              <g transform="translate(300 870) scale(0.85)"><JacketHanger /></g>
              <g transform="translate(940 1230) scale(3.6)"><Character look={jc.jensen} t={0.5} expr="worried" pose="stand" /></g>
              <Badge x={44} y={40} text="NVIDIA CEO" />
              <Outline x={40} y={235} size={120} fill="#ffffff">JENSEN HUANG</Outline>
              <Outline x={40} y={385} size={150} fill="#ff4b3a">RESIGNED</Outline>
            </>
          ) : (
            <>
              <g transform="translate(330 770) scale(1.3)"><Character look={jc.jkid} t={0.5} expr="sad" pose="hold" held={<g transform="scale(0.7)"><Mop /></g>} /></g>
              <g transform="translate(900 1230) scale(3.6)"><Character look={jc.jensen} t={0.5} expr="happy" pose="stand" /></g>
              <Outline x={40} y={120} size={104} fill="#ffffff">JENSEN HUANG</Outline>
              <Outline x={40} y={245} size={104} fill="#ffd54a">TOILETS →</Outline>
              <Outline x={40} y={370} size={104} fill="#c6ff4a">$5T NVIDIA</Outline>
            </>
          )}
        </svg>
      </AbsoluteFill>
    );
  }
  if (variant === 1) {
    return (
      <AbsoluteFill>
        <svg viewBox="0 0 1280 720" width="100%" height="100%">
          <defs>
            <radialGradient id="g1" cx="0.65" cy="0.45" r="0.8">
              <stop offset="0" stopColor="#ffe9a0" />
              <stop offset="1" stopColor="#f2a33a" />
            </radialGradient>
          </defs>
          <rect width={1280} height={720} fill="url(#g1)" />
          <g transform="translate(900 760) scale(1.25)"><BrickTower rows={9} t={0} /></g>
          <g transform="translate(980 260)"><MoneyFly t={1.3} dir="in" n={6} /></g>
          <g transform="translate(330 1150) scale(3.3)"><Character look={cast.jorgen} t={0.5} expr="happy" pose="cheer" /></g>
          <Outline x={40} y={130} size={120} fill="#ff4b3a">-$300M</Outline>
          <Outline x={680} y={660} size={130} fill="#52e06a" anchor="start">$10B</Outline>
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1280 720" width="100%" height="100%">
        <defs>
          <radialGradient id="g0" cx="0.7" cy="0.5" r="0.85">
            <stop offset="0" stopColor="#fff2b8" />
            <stop offset="1" stopColor="#f5b937" />
          </radialGradient>
        </defs>
        <rect width={1280} height={720} fill="url(#g0)" />
        {/* the brick, cracked */}
        <g transform="translate(860 640) rotate(-8) scale(2.1)">
          <Brick color={C.brick.red} />
          <path d="M -30 -108 L -10 -70 L -34 -44 L -6 -12 L -18 0" fill="none" stroke="#111" strokeWidth={6} strokeLinejoin="round" />
          <path d="M -10 -70 L 18 -60" fill="none" stroke="#111" strokeWidth={4} />
        </g>
        {/* big red down arrow */}
        <g transform="translate(1175 40) rotate(90)">
          <path d="M 0 0 L 250 0" stroke={C.red} strokeWidth={50} strokeLinecap="round" />
          <path d="M 230 -72 L 330 0 L 230 72 Z" fill={C.red} stroke="#111" strokeWidth={8} strokeLinejoin="round" />
        </g>
        {/* huge worried face */}
        <g transform="translate(330 1210) scale(3.6)">
          <Character look={cast.jorgen} t={0.5} expr="worried" pose="stand" />
        </g>
        {variant === 2 ? (
          <>
            <Outline x={36} y={140} size={104} fill="#ffffff" font={FONT_TE}>దాదాపు</Outline>
            <Outline x={36} y={285} size={120} fill="#ff4b3a" font={FONT_TE}>దివాలా!</Outline>
          </>
        ) : (
          <>
            <Outline x={36} y={150} size={128} fill="#ffffff">ALMOST</Outline>
            <Outline x={36} y={290} size={128} fill="#ff4b3a">BANKRUPT</Outline>
          </>
        )}
      </svg>
    </AbsoluteFill>
  );
};
