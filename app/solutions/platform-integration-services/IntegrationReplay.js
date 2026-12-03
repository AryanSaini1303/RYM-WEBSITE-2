"use client";

import { LandscapeReplay } from "../computer-vision/VisionDemo";
import visionCss from "../computer-vision/VisionDemo.module.css";
import { captionAt, chapterAt, chapters, clock, timing, toneAt } from "./integrationStory";

const loadScene = () =>
  import("./createIntegrationReplay").then(
    ({ createIntegrationReplay }) => createIntegrationReplay,
  );

function renderReadout() {
  return (
    <>
      <strong>Platform integration</strong>
      <span>Synthetic site events</span>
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

export default function IntegrationReplay() {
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
      poster="/solutions/platform-integration-services.webp"
      posterAlt="An industrial control centre connecting operational and enterprise systems"
      label="Illustrative integration replay: camera, weighbridge, PLC, SCADA, edge appliance, AI pipeline and ERP inside an air-gapped site network, using synthetic events"
    />
  );
}
