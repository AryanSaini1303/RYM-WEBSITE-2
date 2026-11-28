"use client";

import Image from "next/image";
import { LandscapeReplay } from "../computer-vision/VisionDemo";
import { load, mineral, timing, weighbridgeCaptionAt } from "./weighbridgeStory";
import hematitePhoto from "../../../public/solutions/hematite-usgs.jpg";
import css from "./WeighbridgeDemo.module.css";

const loadScene = () => import("./createWeighbridge").then(({ createWeighbridge }) => createWeighbridge);

function renderReadout([time]) {
  if (time < timing.scan || time >= timing.departScanner) return null;
  if (time < timing.mineral) return (
    <section className={css.panel} aria-label="Mineral scanner status">
      <span className={css.label}>Surface scan · {load.sample}</span>
      <strong>Acquiring spectral readings</strong>
    </section>
  );
  if (mineral !== "Hematite") return null;
  return (
    <section className={css.panel} aria-label="Mineral identification result">
      <span className={css.label}>Synthetic surface match</span>
      <strong>Hematite <span className={css.formula}>Fe₂O₃</span></strong>
      <Image src={hematitePhoto} alt="USGS reference specimen of hematite iron ore" sizes="(max-width: 600px) 112px, 240px" />
      <a href="https://www.usgs.gov/media/images/iron-ore-hematite">USGS reference photo</a>
    </section>
  );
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
    readoutClassName={css.readout}
    poster="/solutions/weighbridge-ai-hero.jpg"
    posterAlt="A haul truck on an industrial weighbridge"
    label="Illustrative weighbridge simulation using synthetic readings and records"
  />;
}
