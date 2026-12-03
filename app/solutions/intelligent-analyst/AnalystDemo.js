"use client";

import { LandscapeReplay } from "../computer-vision/VisionDemo";
import visionCss from "../computer-vision/VisionDemo.module.css";
import {
  action, analystCaptionAt, change, clock, dispatchTiming as timing, lastWeek, rate, stageAt, stages, toneAt,
} from "./dispatchReplay";

const loadScene = () => import("./createAnalystReplay").then(({ createAnalystReplay }) => createAnalystReplay);
const chapters = stages.map(({ name, time }) => ({ name, time }));

function renderReadout([time]) {
  let value = "Monitoring";
  if (time >= timing.variance) value = `${rate(lastWeek)}% · ${change} pts`;
  if (time >= timing.assign) value = `${action.id} tracking`;
  return (
    <>
      <span className={visionCss.rec} aria-hidden="true" />
      <strong>On-time dispatch</strong>
      <span>{value}</span>
    </>
  );
}

function renderCaption([time, title, detail]) {
  return (
    <>
      <span className={visionCss.step} data-tone={toneAt(time)}>
        {stages[stageAt(time)].name} · {clock(time)}
      </span>
      <strong>{title}</strong>
      <span>{detail}</span>
    </>
  );
}

export default function AnalystDemo() {
  return <LandscapeReplay
    loadScene={loadScene}
    captionAt={analystCaptionAt}
    duration={timing.end}
    loop
    playbackVisibility={0.35}
    soundtrack="/nastelbom-background-music-606712.mp3"
    renderReadout={renderReadout}
    renderCaption={renderCaption}
    chapters={chapters}
    formatClock={clock}
    theme="vision"
    poster="/solutions/intelligent-analyst.webp"
    posterAlt="An analyst reviewing operational performance"
    label="Illustrative Intelligent Analyst workflow using synthetic dispatch records"
  />;
}
