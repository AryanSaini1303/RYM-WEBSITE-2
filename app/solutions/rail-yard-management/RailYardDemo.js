"use client";

import { LandscapeReplay } from "../computer-vision/VisionDemo";
import visionCss from "../computer-vision/VisionDemo.module.css";
import { cameraAt, clock, rake, railCaptionAt, railTiming as timing, stageAt, stages, toneAt } from "./railReplayTiming";
import css from "./RailYardDemo.module.css";

const loadScene = () => import("./createRailYard").then(({ createRailYard }) => createRailYard);
const chapters = stages.map(({ name, time }) => ({ name, time }));

function renderReadout([time]) {
  const view = cameraAt(time);
  return (
    <>
      <span className={visionCss.rec} aria-hidden="true" />
      <strong>{view ? view.camera : "Shift log"}</strong>
      <span>{view ? view.name : rake.log}</span>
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

// Small picture of the rake: loco plus wagons, the checked wagon highlighted.
function RakeStrip({ highlight }) {
  return (
    <span className={css.rake} aria-hidden="true">
      {Array.from({ length: rake.units }, (_, index) => (
        <i key={index} data-loco={index === 0} data-on={index === 1 && highlight} />
      ))}
    </span>
  );
}

function Checks({ items }) {
  return (
    <div className={css.chips}>
      {items.map(([name, ok, wait]) => <span key={name} data-ok={ok} data-wait={wait}>{ok ? "✓" : wait ? "○" : "!"} {name}</span>)}
    </div>
  );
}

function renderOverlay([time]) {
  let card;
  if (time < timing.signalClear) return null;
  if (time < timing.wagonVerified) {
    card = (
      <>
        <span className={css.label}>Rake {rake.id}</span>
        <RakeStrip />
        <Checks items={[["Route to " + rake.siding, true], ["Signal green", true], ["Movement record", time >= timing.recordMatched, true]]} />
      </>
    );
  } else if (time < timing.chuteDown) {
    card = (
      <>
        <span className={css.label}>Wagon ID · CAM 03</span>
        <strong className={css.plate}>{rake.wagon}</strong>
        <RakeStrip highlight />
        <Checks items={[["Manifest match", true]]} />
      </>
    );
  } else if (time < timing.alert) {
    const full = time >= timing.loaded;
    card = (
      <>
        <span className={css.label}>Loading {rake.wagon}</span>
        <strong>{full ? "Full" : time < timing.loadingStart ? "Chute lowering" : "Filling"}</strong>
        <span className={css.meter} data-full={full} style={{ "--fill-time": `${timing.loaded - timing.loadingStart}s`, "--fill-delay": `${Math.max(0, timing.loadingStart - time)}s` }} aria-hidden="true" />
      </>
    );
  } else if (time < timing.authorised) {
    const clear = time >= timing.loaderClear;
    card = (
      <>
        <span className={css.label}>Exclusion zone</span>
        <strong className={clear ? css.ok : css.alert}>{clear ? "Clear" : "Loader inside"}</strong>
        <Checks items={[[clear ? "Departure released" : "Departure on hold", clear]]} />
      </>
    );
  } else if (time < timing.audit) {
    card = (
      <>
        <span className={css.label}>Departure · {rake.id}</span>
        <strong className={css.ok}>Authorised</strong>
        <Checks items={[["Wagon verified", true], ["Loaded", true], ["Zone clear", true]]} />
      </>
    );
  } else {
    card = (
      <>
        <span className={css.label}>{rake.log}</span>
        <strong>Record saved</strong>
        <dl className={css.ticket}>
          <dt>Rake</dt><dd>{rake.id}</dd>
          <dt>Siding</dt><dd>{rake.siding}</dd>
          <dt>Wagon</dt><dd>{rake.wagon}</dd>
          <dt>Alerts</dt><dd>1 closed</dd>
        </dl>
      </>
    );
  }
  const phase = [timing.wagonVerified, timing.chuteDown, timing.alert, timing.authorised, timing.audit].filter((start) => time >= start).length;
  return <section key={phase} className={css.panel} aria-live="polite">{card}</section>;
}

export default function RailYardDemo() {
  return <LandscapeReplay
    loadScene={loadScene}
    loop
    playbackVisibility={0.35}
    duration={timing.end}
    soundtrack="/nastelbom-background-music-606712.mp3"
    captionAt={railCaptionAt}
    renderReadout={renderReadout}
    renderCaption={renderCaption}
    renderOverlay={renderOverlay}
    chapters={chapters}
    formatClock={clock}
    theme="vision"
    poster="/solutions/rail-yard-workflow/01-arrival.webp"
    posterAlt="A freight locomotive and bulk wagons entering an industrial siding"
    label="Illustrative rail-yard simulation using synthetic movement and equipment records"
  />;
}
