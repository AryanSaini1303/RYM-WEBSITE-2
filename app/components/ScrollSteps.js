"use client";

import { useEffect, useRef, useState } from "react";
import css from "./ScrollSteps.module.css";

export function useScrollSteps(count) {
  const track = useRef(null);
  const scrollToStep = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = track.current;
    if (!section || count < 2) return;
    const panel = section.firstElementChild;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function measure() {
      const top = parseFloat(getComputedStyle(panel).top);
      const travel = section.offsetHeight - panel.offsetHeight;
      if (reducedMotion.matches || !Number.isFinite(top) || travel <= 0) return null;
      const start = window.scrollY + section.getBoundingClientRect().top - top;
      return { start, stepDistance: travel / count };
    }

    function update() {
      frame = 0;
      const layout = measure();
      if (!layout) return;
      const progress = (window.scrollY - layout.start) / layout.stepDistance;
      setActive(Math.max(0, Math.min(count - 1, Math.floor(progress))));
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    scrollToStep.current = (index) => {
      const layout = measure();
      if (layout) {
        window.scrollTo({ top: layout.start + (index + 0.5) * layout.stepDistance, behavior: "instant" });
      }
    };
    function updatePanelHeight() {
      panel.style.setProperty("--scroll-panel-height", `${panel.offsetHeight}px`);
      schedule();
    }

    const resize = new ResizeObserver(updatePanelHeight);
    resize.observe(panel);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);
    updatePanelHeight();
    return () => {
      window.cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
      panel.style.removeProperty("--scroll-panel-height");
      scrollToStep.current = null;
    };
  }, [count]);

  function select(index) {
    setActive(index);
    scrollToStep.current?.(index);
  }

  return [active, select, track];
}

export default function ScrollSteps({ track, count, children }) {
  return (
    <div ref={track} className={css.track} data-multiple={count > 1} style={{ "--scroll-steps": count }}>
      <div className={css.panel}>{children}</div>
    </div>
  );
}
