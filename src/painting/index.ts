import React from "react";
import { Composition, registerRoot } from "remotion";
import { PaintingEpisode, FPS } from "./PaintingEpisode";
import { ram08_te } from "./ram08_te";
import { ram09_te } from "./ram09_te";
import { ram10_te } from "./ram10_te";
import { ram11_te } from "./ram11_te";
import { ram12_te } from "./ram12_te";
import { ram13_te } from "./ram13_te";
import { ram14_te } from "./ram14_te";
import { ram15_te } from "./ram15_te";
import { ram16_te } from "./ram16_te";
import { ram17_te } from "./ram17_te";
import { ram18_te } from "./ram18_te";
import { ram19_te } from "./ram19_te";
import { ram20_te } from "./ram20_te";
import { ram21_te } from "./ram21_te";
import { ram22_te } from "./ram22_te";
import { ram23_te } from "./ram23_te";
import { ram24_te } from "./ram24_te";
import { ram25_te } from "./ram25_te";
import { ram01_te } from "./ram01_te";
import { ram02_te } from "./ram02_te";
import { ram03_te } from "./ram03_te";
import { ram04_te } from "./ram04_te";
import { ram05_te } from "./ram05_te";
import { ram06_te } from "./ram06_te";
import { ram07_te } from "./ram07_te";

const eps = { ram25_te, ram24_te, ram23_te, ram22_te, ram21_te, ram20_te, ram19_te, ram18_te, ram17_te, ram16_te, ram15_te, ram14_te, ram13_te, ram12_te, ram11_te, ram10_te, ram09_te, ram08_te, ram01_te, ram02_te, ram03_te, ram04_te, ram05_te, ram06_te, ram07_te };
const Root: React.FC = () =>
  React.createElement(React.Fragment, null,
    ...Object.entries(eps).map(([id, ep]) =>
      React.createElement(Composition, {
        key: id, id: id.replace(/_/g, "-"), component: PaintingEpisode as any, defaultProps: { ep },
        durationInFrames: Math.ceil((ep.total + ep.tail) * FPS), fps: FPS, width: 1920, height: 1080,
      })));
registerRoot(Root);
