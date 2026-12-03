"use client";

import { LandscapeReplay } from "../computer-vision/VisionDemo";
import visionCss from "../computer-vision/VisionDemo.module.css";
import { captionAt, chapterAt, chapters, clock, timing, toneAt } from "./intellexaStory";

const loadScene = () =>
  import("./createDocumentWorkflow").then(
    ({ createDocumentWorkflow }) => createDocumentWorkflow,
  );

function renderReadout() {
  return (
    <>
      <strong>Intellexa AI</strong>
      <span>Synthetic plant documents</span>
    </>
  );
}

function renderCaption(caption) {
  const [time, title, detail] = caption;
  return (
    <>
      <span className={visionCss.step} data-tone={toneAt(time)}>
        {chapters[chapterAt(time)].name} · Step {chapterAt(time) + 1} of {chapters.length}
      </span>
      <strong>{title}</strong>
      <span>{detail}</span>
    </>
  );
}

export default function IntellexaDemo() {
  return (
    <LandscapeReplay
      loadScene={loadScene}
      captionAt={captionAt}
      duration={timing.end}
      loop
      playbackVisibility={0.35}
      soundtrack="/nastelbom-background-music-606712.mp3"
      renderReadout={renderReadout}
      renderCaption={renderCaption}
      chapters={chapters}
      formatClock={clock}
      theme="vision"
      poster="/solutions/intellexa-ai-hero.webp"
      posterAlt="A document analyst working with digitised records"
      label="Illustrative Intellexa AI document workflow using synthetic documents"
    />
  );
}
