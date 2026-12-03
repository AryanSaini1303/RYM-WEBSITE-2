"use client";

import { LandscapeReplay } from "../computer-vision/VisionDemo";
import visionCss from "../computer-vision/VisionDemo.module.css";
import {
  cameraAt, candidates, clock, isFree, stageAt, stages, toneAt,
  trackedContainer as box, yardCaptionAt, yardColumns, yardRows, yardTiming as timing,
} from "./yardReplayTiming";
import css from "./YardWiseDemo.module.css";

const loadScene = () => import("./createContainerYard").then(({ createContainerYard }) => createContainerYard);
const chapters = stages.map(({ name, time }) => ({ name, time }));

function renderReadout([time]) {
  const view = cameraAt(time);
  return (
    <>
      <span className={visionCss.rec} aria-hidden="true" />
      <strong>{view ? view.camera : "Yard log"}</strong>
      <span>{view ? view.name : box.log}</span>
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

// Mini yard map: rows A to C, columns 01 to 04. Free slots and the chosen slot stand out.
function YardMap({ placed, scores }) {
  return (
    <span className={css.map} aria-hidden="true">
      {yardRows.map(([row]) => yardColumns.map((_, column) => {
        const slot = `${row}-0${column + 1}`;
        const chosen = slot === box.slot;
        const state = chosen ? (placed ? "placed" : "chosen") : isFree(slot) ? "free" : "full";
        const score = scores && candidates.find((item) => item.slot === slot)?.score;
        return <i key={slot} data-state={state}>{score || (chosen && placed ? "✓" : "")}</i>;
      }))}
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
  if (time < timing.readId) return null;
  if (time < timing.reserve) {
    card = (
      <>
        <span className={css.label}>Gate in · CAM 01</span>
        <strong className={css.plate}>{box.id}</strong>
        <Checks items={[
          ["Booking " + box.booking, time >= timing.matched, true],
          ["Seal intact", time >= timing.matched + 0.4, true],
          ["No damage seen", time >= timing.matched + 0.8, true],
        ]} />
      </>
    );
  } else if (time < timing.position) {
    card = (
      <>
        <span className={css.label}>Slot planner</span>
        <strong>{box.slot} chosen</strong>
        <YardMap scores />
        <Checks items={[[candidates[0].note, true], ["No reshuffle", true]]} />
      </>
    );
  } else if (time < timing.alert) {
    const locked = time >= timing.locked;
    card = (
      <>
        <span className={css.label}>{box.crane} · {box.id}</span>
        <strong>{locked ? "Locked and lifting" : "Spreader lowering"}</strong>
        <span className={css.locks} aria-hidden="true">{[0, 1, 2, 3].map((i) => <i key={i} data-on={locked} />)}</span>
        <Checks items={[["Twist-locks 4/4", locked, true]]} />
      </>
    );
  } else if (time < timing.resume) {
    const clear = time >= timing.clear;
    card = (
      <>
        <span className={css.label}>Crane zone</span>
        <strong className={clear ? css.ok : css.alert}>{clear ? "Clear" : "Person inside"}</strong>
        <Checks items={[[clear ? "Hoist resumed" : "Hoist paused", clear]]} />
      </>
    );
  } else if (time < timing.dock) {
    const placed = time >= timing.placed;
    card = (
      <>
        <span className={css.label}>Slot {box.slot}</span>
        <strong className={placed ? css.ok : undefined}>{placed ? "Occupied" : "Lowering"}</strong>
        <YardMap placed={placed} />
        <Checks items={[["Yard map updated", placed, true]]} />
      </>
    );
  } else if (time < timing.audit) {
    const received = time >= timing.received;
    card = (
      <>
        <span className={css.label}>Dock {box.dock} · {box.asn}</span>
        <strong className={received ? css.ok : undefined}>{received ? `${box.cartons} / ${box.cartons} received` : "Counting cartons"}</strong>
        <span className={css.meter} data-full={received} style={{ "--fill-time": `${timing.received - timing.dock - 0.4}s`, "--fill-delay": `${Math.max(0, timing.dock + 0.4 - time)}s` }} aria-hidden="true" />
        <Checks items={[["Matches the ASN", received, true], ["Stock updated", received, true]]} />
      </>
    );
  } else {
    card = (
      <>
        <span className={css.label}>{box.log}</span>
        <strong>Record saved</strong>
        <dl className={css.ticket}>
          <dt>Container</dt><dd>{box.id}</dd>
          <dt>Slot</dt><dd>{box.slot}</dd>
          <dt>Receipt</dt><dd>{box.cartons} ctn</dd>
          <dt>Alerts</dt><dd>1 closed</dd>
        </dl>
      </>
    );
  }
  const phase = [timing.reserve, timing.position, timing.alert, timing.resume, timing.dock, timing.audit].filter((start) => time >= start).length;
  return <section key={phase} className={css.panel} aria-live="polite">{card}</section>;
}

export default function YardWiseDemo() {
  return <LandscapeReplay
    loadScene={loadScene}
    loop
    playbackVisibility={0.35}
    duration={timing.end}
    soundtrack="/nastelbom-background-music-606712.mp3"
    captionAt={yardCaptionAt}
    renderReadout={renderReadout}
    renderCaption={renderCaption}
    renderOverlay={renderOverlay}
    chapters={chapters}
    formatClock={clock}
    theme="vision"
    poster="/solutions/yardwise-dashboard.webp"
    posterAlt="YardWise overview of yard locations and assets"
    label="Illustrative YardWise simulation using synthetic container, yard and inventory data"
  />;
}
