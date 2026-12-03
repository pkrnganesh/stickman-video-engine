// Entry for the Instagram reels (9:16). Render: npx remotion render src/reels/index.ts ahalya-te <out.mp4>
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Reel, reelFrames, FPS, W, H } from "./Reel";
import { ahalyaTe } from "./ahalya";

const reels = { "ahalya-te": ahalyaTe };
const Root: React.FC = () =>
  React.createElement(React.Fragment, null,
    ...Object.entries(reels).map(([id, def]) =>
      React.createElement(Composition, {
        key: id, id, component: Reel as any, defaultProps: { def },
        durationInFrames: reelFrames(def), fps: FPS, width: W, height: H,
      })));
registerRoot(Root);
