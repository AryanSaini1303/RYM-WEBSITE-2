"use client";

import { LandscapeReplay } from "../computer-vision/VisionDemo";
import visionCss from "../computer-vision/VisionDemo.module.css";
import {
  cameraAt, clock, holdingBays, parkCaptionAt, parkRecord as rec, parkTiming as timing,
  stageAt, stages, toneAt, zones,
} from "./parkReplayStory";
import css from "./MmlpReplay.module.css";

const loadScene = () => import("./createParkReplay").then(({ createParkReplay }) => createParkReplay);
const chapters = stages.map(({ name, time }) => ({ name, time }));

function renderReadout([time]) {
  const view = cameraAt(time);
  return (
    <>
      <span className={visionCss.rec} aria-hidden="true" />
      <strong>{view ? view.camera : "Park view"}</strong>
      <span>{view ? view.name : rec.log}</span>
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

// Mini park map: the same zones as the 3D scene, seen from above.
// The active zone pulses, finished zones stay ticked, the route shows while it is set.
function ParkMap({ time, route, alert }) {
  const stage = stageAt(time);
  const review = stages[stage].zone === null;
  return (
    <svg className={css.map} viewBox="-41 -22 82 53" aria-hidden="true">
      <rect x="-41" y="24.5" width="82" height="7" className={css.water} />
      {[-1.85, -6.35, -10.85].map((z) => <line key={z} x1="-40" x2="40" y1={z} y2={z} className={css.track} />)}
      <line x1="-40" x2="40" y1="5.2" y2="5.2" className={css.road} />
      {zones.map((zone) => {
        const index = stages.findIndex((item) => item.zone === zone.key);
        const state = review ? (index >= 0 ? "done" : "idle")
          : index === stage ? "active" : index >= 0 && index < stage ? "done" : "idle";
        const flagged = alert && zone.key === "holding";
        return (
          <rect
            key={zone.key}
            x={zone.x - zone.w / 2}
            y={zone.z - zone.d / 2}
            width={zone.w}
            height={zone.d}
            rx="1.2"
            data-state={flagged ? "alert" : state}
            className={zone.key === "rail" ? css.railZone : undefined}
          />
        );
      })}
      {route && <path d="M -26 5.2 H -12 H 9.2" className={css.route} />}
      {route && <circle cx="9.2" cy="5.2" r="1.6" className={css.target} />}
    </svg>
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
  if (time < stages[1].time) {
    card = (
      <>
        <span className={css.label}>Entry gate · CAM 01</span>
        <strong className={css.plate}>{rec.container}</strong>
        <ParkMap time={time} />
        <Checks items={[
          ["On " + rec.truck, time >= timing.matched, true],
          ["Gate open", time >= timing.gateOpen, true],
        ]} />
      </>
    );
  } else if (time < timing.route) {
    const weighed = time >= timing.weighed;
    card = (
      <>
        <span className={css.label}>Weighbridge · {rec.truck}</span>
        <strong className={weighed ? css.ok : undefined}>{weighed ? `${rec.grossKg.toLocaleString("en-US")} kg` : "Settling…"}</strong>
        <ParkMap time={time} />
        <Checks items={[["All axles on deck", time >= timing.onScale, true], ["Linked to " + rec.container, weighed, true]]} />
      </>
    );
  } else if (time < timing.atBay) {
    const alert = time >= timing.dwell;
    card = (
      <>
        <span className={css.label}>Route · holding area</span>
        <strong>To rail bay {rec.railBay}</strong>
        <ParkMap time={time} route alert={alert} />
        <span className={css.bays} aria-hidden="true">
          {holdingBays.map(({ bay, busy, dwell }) => (
            <i key={bay} data-state={dwell && alert ? "alert" : busy ? "busy" : "free"}>{bay.slice(2)}</i>
          ))}
        </span>
        <Checks items={[["3 of 5 bays in use", true], [alert ? `${rec.holdingBay} waiting too long` : "Dwell watched", !alert]]} />
      </>
    );
  } else if (time < timing.dock) {
    const locked = time >= timing.locked;
    const seated = time >= timing.seated;
    card = (
      <>
        <span className={css.label}>Rail bay {rec.railBay} · {rec.wagon}</span>
        <strong className={seated ? css.ok : undefined}>{seated ? "On the wagon" : locked ? "Road to rail" : "Spreader lowering"}</strong>
        <ParkMap time={time} />
        <span className={css.locks} aria-hidden="true">{[0, 1, 2, 3].map((i) => <i key={i} data-on={locked} />)}</span>
        <Checks items={[["Twist-locks 4/4", locked, true], ["Track 1 occupancy", time >= timing.depart, true]]} />
      </>
    );
  } else if (time < timing.berth) {
    const received = time >= timing.received;
    card = (
      <>
        <span className={css.label}>Dock {rec.warehouse} · {rec.pallet}</span>
        <strong className={received ? css.ok : undefined}>{received ? "Received" : "Arriving"}</strong>
        <ParkMap time={time} />
        <Checks items={[["Set down at the dock", received, true], ["Receipt logged", received, true]]} />
      </>
    );
  } else if (time < timing.review) {
    const set = time >= timing.quaySet;
    card = (
      <>
        <span className={css.label}>Quay {rec.quay} · {rec.quayContainer}</span>
        <strong className={set ? css.ok : undefined}>{set ? "On the quay" : "Ship to shore"}</strong>
        <ParkMap time={time} />
        <Checks items={[["Lifted from the vessel", time >= timing.quayLift, true], ["Set-down logged", set, true]]} />
      </>
    );
  } else {
    card = (
      <>
        <span className={css.label}>{rec.log}</span>
        <strong>Whole park, one view</strong>
        <ParkMap time={time} />
        <dl className={css.ticket}>
          <dt>Gate in</dt><dd>{rec.container}</dd>
          <dt>Weight</dt><dd>{rec.grossKg.toLocaleString("en-US")} kg</dd>
          <dt>Rail</dt><dd>{rec.wagon}</dd>
          <dt>Dock</dt><dd>{rec.pallet}</dd>
          <dt>Quay</dt><dd>{rec.quayContainer}</dd>
          <dt>Alerts</dt><dd>1 flagged</dd>
        </dl>
      </>
    );
  }
  const phase = stageAt(time);
  return <section key={phase} className={css.panel} aria-live="polite">{card}</section>;
}

export default function MmlpReplay() {
  return <LandscapeReplay
    loadScene={loadScene}
    loop
    playbackVisibility={0.35}
    duration={timing.end}
    soundtrack="/nastelbom-background-music-606712.mp3"
    captionAt={parkCaptionAt}
    renderReadout={renderReadout}
    renderCaption={renderCaption}
    renderOverlay={renderOverlay}
    chapters={chapters}
    formatClock={clock}
    theme="vision"
    poster="/solutions/mmlp-spatial-operations.webp"
    posterAlt="Overview of a multimodal logistics park"
    label="Illustrative logistics-park replay using synthetic movement, weighment and transfer records"
  />;
}
