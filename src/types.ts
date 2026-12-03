import type { Expr, PoseName, PoseKey, Look } from "./Character";
import type { BgName } from "./Backgrounds";

// `at` values are FRACTIONS of the scene's length (0..1), so a scene keeps its choreography
// when it is re-timed to a real voiceover.
export type Enter = "pop" | "hop" | "drop" | "left" | "right" | "up" | "fade" | "none";

export type PropName =
  | "brick" | "brickPile" | "brickTower" | "clone" | "duck" | "yoyo" | "truck" | "ladder" | "hammer" | "bench" | "fire"
  | "machine" | "bill" | "money" | "moneyFly" | "gameTV" | "controller" | "tvShow" | "shirt" | "watch" | "ferris"
  | "actionFig" | "minifig" | "castle" | "rocket" | "spaceship" | "wizardHat" | "desk" | "chair" | "table" | "box"
  | "clipboard" | "paper" | "bulb" | "trophy" | "newspaper" | "podium" | "popcorn" | "key" | "door" | "calendar"
  | "frame" | "plant" | "shelf" | "arrow" | "crown" | "magnifier" | "couch" | "checklist" | "screen"
  | "chip" | "gpu" | "rack" | "dgx" | "mop" | "bucket" | "toilet" | "pingpong" | "paddle" | "dishes" | "coffee" | "plane"
  | "triangles" | "curves" | "phone" | "jacket";

export type PropSpec = { p: PropName; s?: number; rot?: number; a?: Record<string, any> };

export type Item =
  | {
      k: "char"; who: string; x: number; y?: number; s?: number; ex?: Expr; pose?: PoseName | PoseKey[]; talk?: boolean;
      flip?: boolean; walk?: [number, number, number?]; hold?: PropSpec; at?: number; enter?: Enter; exAt?: [number, Expr];
    }
  | ({ k: "prop"; x: number; y?: number; at?: number; enter?: Enter; spin?: boolean } & PropSpec)
  | { k: "label"; text: string; x: number; y: number; rot?: number; tone?: "yellow" | "red" | "green" | "white"; size?: number; at?: number }
  | { k: "sign"; text: string; x: number; y: number; size?: number; at?: number; enter?: Enter; sub?: string; dark?: boolean }
  | {
      k: "counter"; from: number; to: number; prefix?: string; suffix?: string; dec?: number; x: number; y: number;
      size?: number; at?: number; tone?: "yellow" | "red" | "green" | "white" | "chalk";
    }
  | { k: "chart"; pts: number[]; x: number; y: number; w: number; h: number; color?: string; at?: number; chalk?: boolean; caption?: string }
  | { k: "text"; text: string; x: number; y: number; size?: number; color?: string; font?: "hand" | "marker"; at?: number; enter?: Enter };

export type Cam = "in" | "out" | "still" | "left" | "right" | { x: number; y: number; z: number; z0?: number };

export type Scene = {
  t: string; // narration for this shot
  bg?: BgName;
  cam?: Cam;
  items?: Item[];
  card?: string; // black text card
  chapter?: string; // "CHAPTER 2|Too Big to Fail"
  title?: string; // big episode title card
  cover?: boolean; // false = no auto-coverage cuts in this scene
};

export type Episode = {
  id: string;
  title: string;
  cast: Record<string, Look>;
  scenes: Scene[];
};

export type Timings = { audio?: string; total: number; scenes: { s: number; e: number }[] };
