import React from "react";
import { Composition } from "remotion";
import "./style";
import { FPS, W, H } from "./style";
import { EpisodeView } from "./Episode";
import { Thumbnail } from "./Thumbnail";
import { Test } from "./Test";
import { Sheet } from "./Sheet";
import { lego } from "./episodes/lego";
import legoTimings from "./episodes/lego.timings.json";
import { lego_te } from "./episodes/lego_te";
import { jensen } from "./episodes/jensen";
import jensenTimings from "./episodes/jensen.timings.json";
import legoTeTimings from "./episodes/lego_te.timings.json";
import type { Timings } from "./types";
import { ShortView } from "./Short";
import { SHORTS } from "./episodes/shorts_jensen";
import tmToilets from "./episodes/short_toilets.timings.json";
import tmDays from "./episodes/short_30days.timings.json";
import tmDennys from "./episodes/short_dennys.timings.json";
import wToilets from "./episodes/short_toilets.words.json";
import wDays from "./episodes/short_30days.words.json";
import wDennys from "./episodes/short_dennys.words.json";

const SHORT_DATA: Record<string, { tm: Timings; words: any }> = {
  short_toilets: { tm: tmToilets as Timings, words: wToilets },
  short_30days: { tm: tmDays as Timings, words: wDays },
  short_dennys: { tm: tmDennys as Timings, words: wDennys },
};

const EPISODES = [
  { ep: lego, tm: legoTimings as Timings },
  { ep: lego_te, tm: legoTeTimings as Timings },
  { ep: jensen, tm: jensenTimings as Timings },
];

export const Root: React.FC = () => (
  <>
    {EPISODES.map(({ ep, tm }) => (
      <React.Fragment key={ep.id}>
        <Composition
          id={`ep-${ep.id.replace(/_/g, "-")}`}
          component={EpisodeView as any}
          durationInFrames={Math.ceil(tm.total * FPS)}
          fps={FPS}
          width={W}
          height={H}
          defaultProps={{ ep, tm }}
        />
        <Composition id={`sheet-${ep.id.replace(/_/g, "-")}`} component={Sheet as any} durationInFrames={Math.ceil(ep.scenes.length / 12)} fps={FPS} width={1920} height={1440} defaultProps={{ ep, tm }} />
        <Composition id={`thumb-${ep.id.replace(/_/g, "-")}`} component={Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} defaultProps={{ variant: 0 }} />
      </React.Fragment>
    ))}
    {SHORTS.map((sh) => {
      const d = SHORT_DATA[sh.ep.id];
      return (
        <Composition key={sh.ep.id} id={sh.ep.id.replace(/_/g, "-")} component={ShortView as any} durationInFrames={Math.ceil(d.tm.total * FPS)}
          fps={FPS} width={1080} height={1920} defaultProps={{ ep: sh.ep, tm: d.tm, words: d.words, hook: sh.hook, hookColor: sh.hookColor }} />
      );
    })}
    <Composition id="Test" component={Test} durationInFrames={90} fps={30} width={1920} height={1080} />
  </>
);
