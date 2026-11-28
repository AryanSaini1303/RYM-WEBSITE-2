"use client";

import { LandscapeReplay } from "../computer-vision/VisionDemo";
import visionCss from "../computer-vision/VisionDemo.module.css";
import { captionAt, chapters, clock, order, stageAt, systemAt, timing, toneAt } from "./orderReplay";
import css from "./NexoraDemo.module.css";

const loadScene = () => import("./createBusinessWorkflow").then(({ createBusinessWorkflow }) => createBusinessWorkflow);

function renderReadout([time]) {
  const [tag, name] = systemAt(time);
  return (
    <>
      <span className={css.live} aria-hidden="true" />
      <strong>{order.id}</strong>
      <span>{tag} · {name}</span>
    </>
  );
}

function renderCaption([time, title, detail]) {
  return (
    <>
      <span className={visionCss.step} data-tone={toneAt(time)}>
        {chapters[stageAt(time)].name} · {clock(time)}
      </span>
      <strong>{title}</strong>
      <span>{detail}</span>
    </>
  );
}

export default function NexoraDemo() {
  return <LandscapeReplay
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
    poster="/solutions/nexora-workflow/01-connect.webp"
    posterAlt="An operations analyst reviewing connected business records"
    label="Illustrative Nexora One workflow using synthetic business records"
  />;
}
