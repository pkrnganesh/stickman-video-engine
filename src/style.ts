import { loadFont as loadKalam } from "@remotion/google-fonts/Kalam";
import { loadFont as loadMarker } from "@remotion/google-fonts/PermanentMarker";
import { loadFont as loadRamabhadra } from "@remotion/google-fonts/Ramabhadra";

loadKalam("normal", { weights: ["400", "700"], subsets: ["latin"] });
loadMarker("normal", { weights: ["400"], subsets: ["latin"] });
loadRamabhadra("normal", { weights: ["400"] });

export const FONT_HAND = "Kalam, cursive";
export const FONT_MARKER = "'Permanent Marker', cursive";
export const FONT_TE = "Ramabhadra, sans-serif";
export const isTelugu = (s: string) => /[ఀ-౿]/.test(s);

export const W = 1920;
export const H = 1080;
export const FPS = 30;
export const FLOOR = 900;

// Ink + palette shared by every drawing so scenes read as one world.
export const C = {
  ink: "#2a211b",
  inkSoft: "#4a3d33",
  paper: "#f4eee2",
  white: "#fffdf8",
  skin: ["#f6d7b6", "#efc39c", "#c98d5e", "#8c5a3c"],
  yellow: "#f6d23f",
  red: "#d9483b",
  green: "#3fa35b",
  blue: "#3c6fb6",
  navy: "#2c3a57",
  brown: "#7a5134",
  gray: "#8b8f97",
  brick: { red: "#d8322b", blue: "#1f6fd1", yellow: "#f4c51f", green: "#2f9e4f", white: "#f3f1ea", black: "#2b2b2b" },
};

export const SW = 4; // default stroke width
