"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const stages = [
  {
    title: "Capture signals",
    detail: "Edge cameras, weigh sensors, PLCs, and documents provide signals from the operation.",
  },
  {
    title: "Connect context",
    detail: "AI models interpret those signals alongside site data and enterprise records.",
  },
  {
    title: "Coordinate action",
    detail: "Validated events reach operators and approved workflows for review or automation.",
  },
];

export function PlatformFlow() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="rounded-xl border border-white/15 bg-[#112642] p-5 sm:p-6">
      <p className="font-heading text-xl font-semibold text-white">From site signals to action</p>
      <div role="group" aria-label="Explore the platform workflow" className="mt-5 grid gap-2 sm:grid-cols-3">
        {stages.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className="rounded-lg border border-white/20 px-3 py-2.5 text-left text-sm leading-5 font-semibold text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-pressed:border-[#8EE9D9] aria-pressed:bg-[#8EE9D9] aria-pressed:text-[#0A192F] sm:text-center"
          >
            {title}
          </button>
        ))}
      </div>
      <div aria-hidden="true" className="mt-4 h-1 overflow-hidden rounded-full bg-white/15">
        <motion.div
          className="h-full origin-left rounded-full bg-[#8EE9D9] motion-reduce:!transition-none"
          initial={false}
          animate={{ scaleX: (active + 1) / stages.length }}
          transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
        />
      </div>
      <div aria-live="polite" className="mt-3 min-h-16">
        <motion.p
          key={active}
          initial={reduceMotion ? false : { opacity: 0.75, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.25 }}
          className="text-sm leading-6 text-slate-200 motion-reduce:!transform-none motion-reduce:!opacity-100"
        >
          {stages[active].detail}
        </motion.p>
      </div>
    </div>
  );
}
