"use client";

import Image from "next/image";
import { LandscapeReplay } from "../computer-vision/VisionDemo";
import visionCss from "../computer-vision/VisionDemo.module.css";
import {
  cameraAt,
  clock,
  exitAuthorised,
  formatKg,
  load,
  mineral,
  mineralRanking,
  sampleBands,
  stageAt,
  stages,
  timing,
  weighbridgeCaptionAt,
} from "./weighbridgeStory";
import hematitePhoto from "../../../public/solutions/hematite-usgs.webp";
import css from "./WeighbridgeDemo.module.css";

const loadScene = () => import("./createWeighbridge").then(({ createWeighbridge }) => createWeighbridge);
const chapters = stages.map(({ name, time }) => ({ name, time }));
const gross = formatKg(load.grossKg);

function renderReadout([time]) {
  const view = cameraAt(time);
  return (
    <>
      <span className={visionCss.rec} aria-hidden="true" />
      <strong>{view ? view.camera : "Audit log"}</strong>
      <span>{view ? view.name : load.ticket}</span>
    </>
  );
}

function toneAt(time) {
  if (time >= timing.axleCheck && time < timing.stopped) return "warn";
  if (time >= timing.stopped && time < timing.weight) return "warn";
  if (time >= timing.mineral && !mineral) return "alert";
  if (time >= timing.permit && !exitAuthorised) return "alert";
  return "ok";
}

function renderCaption(caption) {
  const [time, title, detail] = caption;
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

function Spectrum({ reference }) {
  const point = (value, index) => `${8 + index * 36},${70 - value * 110}`;
  return (
    <svg className={css.spectrum} viewBox="0 0 196 76" role="img" aria-label="Sample reflectance compared with the closest reference">
      {[0, 1, 2].map((row) => <line key={row} x1="0" x2="196" y1={14 + row * 25} y2={14 + row * 25} />)}
      {reference && <polyline className={css.reference} points={reference.map(point).join(" ")} />}
      {sampleBands.map((value, index) => (
        <rect key={index} className={css.bar} style={{ "--i": index }} x={2 + index * 36} y={70 - value * 110} width="12" height={value * 110} rx="2" />
      ))}
    </svg>
  );
}

function renderOverlay([time]) {
  if (time < timing.plate) return null;
  let card;
  if (time < timing.scan) {
    card = (
      <>
        <span className={css.label}>Plate read · CAM 01</span>
        <strong className={css.plate}>{load.plate}</strong>
        <span className={css.meta}>Confidence 0.99 · permit {load.permit} found</span>
      </>
    );
  } else if (time < timing.mineral) {
    card = (
      <>
        <span className={css.label}>Surface scan · {load.sample}</span>
        <strong>Reading 6 spectral bands</strong>
        <Spectrum />
      </>
    );
  } else if (time < timing.departScanner) {
    const [best, next] = mineralRanking;
    card = mineral ? (
      <>
        <span className={css.label}>Synthetic surface match</span>
        <strong>{mineral} <span className={css.formula}>Fe₂O₃</span></strong>
        <Spectrum reference={best.bands} />
        <span className={css.meta}>Distance {best.distance.toFixed(3)} · next {next.name} {next.distance.toFixed(3)}</span>
        <div className={css.photo}>
          <Image src={hematitePhoto} alt="USGS reference specimen of hematite iron ore" sizes="(max-width: 760px) 64px, 96px" />
          <a href="https://www.usgs.gov/media/images/iron-ore-hematite">USGS reference photo</a>
        </div>
      </>
    ) : (
      <>
        <span className={css.label}>Synthetic surface scan</span>
        <strong>Mineral review required</strong>
      </>
    );
  } else if (time < timing.weight) {
    card = (
      <>
        <span className={css.label}>Weighment · {load.plate}</span>
        <strong>{time < timing.stopped ? "Checking axle placement" : "Waiting for a stable reading"}</strong>
        <span className={css.meta}>Scale division 20 kg · 8 load cells</span>
      </>
    );
  } else if (time < timing.permit) {
    card = (
      <>
        <span className={css.label}>Stable gross weight</span>
        <strong className={css.big}>{gross} <small>kg</small></strong>
        <span className={css.meter} style={{ "--fill": load.grossKg / load.limitKg }} aria-hidden="true" />
        <span className={css.meta}>{Math.round((load.grossKg / load.limitKg) * 100)}% of the {formatKg(load.limitKg)} kg permit limit</span>
      </>
    );
  } else if (time < timing.audit) {
    const checks = [
      ["Plate", load.plate, true],
      ["Mineral", mineral ?? "Unknown", mineral === load.declaredMineral],
      ["Weight", `${gross} kg`, load.grossKg <= load.limitKg],
    ];
    card = (
      <>
        <span className={css.label}>Permit {load.permit}</span>
        <strong>{exitAuthorised ? "All checks passed" : "Manual check needed"}</strong>
        <div className={css.chips}>
          {checks.map(([name, value, ok]) => (
            <span key={name} data-ok={ok}>{ok ? "✓" : "!"} {name} <b>{value}</b></span>
          ))}
        </div>
      </>
    );
  } else {
    card = (
      <>
        <span className={css.label}>Weighment ticket {load.ticket}</span>
        <strong>Record saved</strong>
        <dl className={css.ticket}>
          <dt>Vehicle</dt><dd>{load.plate}</dd>
          <dt>Mineral</dt><dd>{mineral ?? "Review"}</dd>
          <dt>Gross</dt><dd>{gross} kg</dd>
          <dt>Exit</dt><dd>{exitAuthorised ? "Authorised" : "Held"}</dd>
        </dl>
      </>
    );
  }
  const phase = [timing.scan, timing.mineral, timing.departScanner, timing.weight, timing.permit, timing.audit].filter((start) => time >= start).length;
  return <section key={phase} className={css.panel} aria-live="polite">{card}</section>;
}

export default function WeighbridgeDemo() {
  return <LandscapeReplay
    loadScene={loadScene}
    captionAt={weighbridgeCaptionAt}
    duration={timing.end}
    loop
    playbackVisibility={0.35}
    soundtrack="/nastelbom-background-music-606712.mp3"
    renderReadout={renderReadout}
    renderCaption={renderCaption}
    renderOverlay={renderOverlay}
    chapters={chapters}
    formatClock={clock}
    theme="vision"
    poster="/solutions/weighbridge-ai-hero.webp"
    posterAlt="A haul truck on an industrial weighbridge"
    label="Illustrative weighbridge simulation using synthetic readings and records"
  />;
}
