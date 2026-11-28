"use client";

import Image from "next/image";
import { useId } from "react";
import ScrollSteps, { useScrollSteps } from "./ScrollSteps";
import styles from "./WorkflowPanel.module.css";

export default function WorkflowPanel({ steps, label, imageDirectory }) {
  const panelId = useId();
  const [activeIndex, setActiveIndex, track] = useScrollSteps(steps.length);
  const step = steps[activeIndex];

  return (
    <ScrollSteps track={track} count={steps.length}>
    <div className={styles.workflow}>
      <div
        className={styles.stepList}
        role="group"
        aria-label={label}
        style={{ "--step-count": steps.length }}
      >
        {steps.map((item, index) => (
          <button
            type="button"
            key={item.step}
            onClick={() => setActiveIndex(index)}
            aria-pressed={activeIndex === index}
            aria-controls={panelId}
          >
            <span>{item.step}</span>
            {item.process}
          </button>
        ))}
      </div>
      <div id={panelId} className={styles.stepPanel}>
        <div className={styles.stepVisual}>
          <Image
            key={step.image}
            src={`${imageDirectory}/${step.image}.webp`}
            alt={step.alt}
            fill
            sizes="(max-width: 850px) 100vw, (max-width: 1264px) 58vw, 700px"
          />
          <span>Illustrative workflow view</span>
        </div>
        <div className={styles.stepDetail} aria-live="polite">
          <div key={step.step} className={styles.swap}>
            <p className={styles.stepNumber}>
              Step {step.step} / {steps.length}
            </p>
            <h3>{step.heading}</h3>
            <p className={styles.detail}>{step.detail}</p>
          </div>
          <div className={styles.stepProgress} aria-hidden="true">
            <span
              style={{ width: `${((activeIndex + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
    </ScrollSteps>
  );
}
