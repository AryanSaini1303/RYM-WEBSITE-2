"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const flowStages = [
  {
    step: "01",
    label: "Perceive",
    detail: "Cameras · PLCs · Weighbridges",
  },
  {
    step: "02",
    label: "Correlate",
    detail: "DivyaDrishti AI 360 Engine",
  },
  {
    step: "03",
    label: "Automate",
    detail: "FOIS · SAP · Gate Alerts",
  },
];

const liveDetections = [
  {
    id: "rail",
    badge: "RAIL OCR",
    metric: "58 Wagons · < 2m",
    pos: "left-4 top-16 sm:left-6 sm:top-20",
    delay: 0,
  },
  {
    id: "yard",
    badge: "YARDWISE 3D",
    metric: "Slot B-14 Synced",
    pos: "left-1/2 top-28 -translate-x-1/2 sm:top-32",
    delay: 0.9,
  },
  {
    id: "gate",
    badge: "WEIGHBRIDGE AI",
    metric: "Axle OK · < 2.4s",
    pos: "right-4 top-20 sm:right-6 sm:top-24",
    delay: 1.8,
  },
];

export default function HeroSection() {
  const reduceMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % flowStages.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white">
      {/* Ambient radial backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(37,99,232,0.09),transparent_36%),radial-gradient(circle_at_90%_25%,rgba(0,203,167,0.09),transparent_32%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#E2E8F0_1px,transparent_1px)] [background-size:28px_28px] opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:py-24">
        {/* Left Column */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#2563E8]">
            <span className="relative flex h-2 w-2">
              {!reduceMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00CBA7] opacity-75" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00CBA7]" />
            </span>
            <span>Industrial AI built for real operations</span>
          </div>

          <h1 className="max-w-2xl font-heading text-5xl font-black leading-[0.98] tracking-[-0.055em] text-[#0A192F] sm:text-6xl lg:text-7xl">
            See operations clearly.{" "}
            <span className="bg-gradient-to-r from-[#2563E8] to-[#00A896] bg-clip-text text-transparent">
              Act faster.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            RYM turns cameras, machines, documents and enterprise data into one operational intelligence layer—so teams can detect exceptions, automate workflows and make better decisions.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#platform"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#0A192F] px-6 py-3.5 text-center text-sm font-extrabold text-white shadow-sm transition hover:bg-[#2563E8]"
            >
              <span>Explore the Platform</span>
              <span className="text-[#00CBA7] transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-slate-300 bg-white px-6 py-3.5 text-center text-sm font-extrabold text-[#0A192F] transition hover:border-[#2563E8] hover:text-[#2563E8]"
            >
              Discuss Your Use Case
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-2 font-mono text-[10px] font-bold uppercase text-slate-600">
            {["Existing infrastructure", "Private deployment", "Modular rollout"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-white px-3 py-2 shadow-sm"
              >
                ✓ {item}
              </span>
            ))}
          </div>

          {/* Continuous Signal-to-Action Flow Bar */}
          <div className="mt-8 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-3.5 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-2 pb-2.5">
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#2563E8]">
                Continuous Operational Loop
              </span>
              <span className="font-mono text-[9px] font-semibold text-slate-500">
                Signal → Intelligence → Action
              </span>
            </div>

            <div className="relative grid grid-cols-3 gap-2">
              {/* Traveling pulse line behind step cards */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-6 right-6 top-1/2 hidden h-px -translate-y-1/2 overflow-hidden bg-slate-200 sm:block"
              >
                {!reduceMotion && (
                  <motion.span
                    className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-[#2563E8] to-[#00CBA7]"
                    animate={{ x: ["-100%", "520%"] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
                  />
                )}
              </div>

              {flowStages.map((stage, idx) => {
                const isActive = activeStage === idx;
                return (
                  <div
                    key={stage.step}
                    className={`relative rounded-xl border px-3 py-2.5 transition-all duration-300 ${
                      isActive
                        ? "border-[#2563E8]/40 bg-white shadow-sm"
                        : "border-slate-200/80 bg-white/75"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-[9px] font-bold ${
                          isActive ? "text-[#2563E8]" : "text-slate-400"
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                          isActive ? "bg-[#00CBA7]" : "bg-slate-300"
                        }`}
                      />
                    </div>
                    <p className="mt-1 font-heading text-xs font-black text-[#0A192F]">
                      {stage.label}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-slate-500">
                      {stage.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Live Continuous-Flow Operations Visual */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-[#071224] shadow-2xl shadow-slate-300/60"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src="/hero-industrial-ai.webp"
              width={1400}
              height={900}
              priority
              alt="Connected rail and logistics operations"
              className="h-full w-full object-cover opacity-90"
            />

            {/* Subtle dark contrast vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071224] via-[#071224]/25 to-[#071224]/35" />

            {/* Continuous Vision Scan Beam */}
            {!reduceMotion && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-[#00CBA7]/18 to-transparent"
                animate={{ y: ["-25%", "460%"] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "linear" }}
              >
                <div className="h-px w-full bg-gradient-to-r from-transparent via-[#00CBA7]/80 to-transparent shadow-[0_0_12px_rgba(0,203,167,0.85)]" />
              </motion.div>
            )}

            {/* Top Telemetry Bar */}
            <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#071224]/75 px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00CBA7]" />
                DivyaDrishti Stream · Live
              </span>
              <span className="rounded-full border border-white/15 bg-[#071224]/75 px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-[#00CBA7] backdrop-blur-md">
                ON-PREMISE READY
              </span>
            </div>

            {/* Floating Live Detection Chips */}
            {liveDetections.map((node, i) => {
              const highlighted = activeStage === i;
              return (
                <motion.div
                  key={node.id}
                  animate={
                    reduceMotion
                      ? false
                      : {
                          y: [0, -4, 0],
                        }
                  }
                  transition={{
                    duration: 3.6,
                    delay: node.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`absolute hidden sm:block ${node.pos}`}
                >
                  <div
                    className={`rounded-xl border px-3 py-2 backdrop-blur-md transition-colors duration-300 ${
                      highlighted
                        ? "border-[#00CBA7]/70 bg-[#071224]/85 shadow-[0_0_20px_rgba(0,203,167,0.22)]"
                        : "border-white/15 bg-[#071224]/70"
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          highlighted ? "bg-[#00CBA7]" : "bg-[#2563E8]"
                        }`}
                      />
                      <span className="font-mono text-[8px] font-bold uppercase tracking-wider text-[#00CBA7]">
                        {node.badge}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[10px] font-bold text-white">
                      {node.metric}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            {/* Bottom Caption + Active Pipeline Indicator */}
            <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00CBA7]">
                    Live operational intelligence
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold text-white sm:text-xl">
                    From physical activity to verified action
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-[10px] text-slate-100 backdrop-blur-md">
                  <span className="text-[#00CBA7]">
                    {flowStages[activeStage].step}
                  </span>
                  <span>{flowStages[activeStage].label}</span>
                </div>
              </div>

              {/* Continuous progress hairline */}
              <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/15">
                {!reduceMotion ? (
                  <motion.div
                    className="h-full w-1/3 bg-gradient-to-r from-[#2563E8] via-[#00CBA7] to-[#2563E8]"
                    animate={{ x: ["-100%", "320%"] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-r from-[#2563E8] to-[#00CBA7]" />
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
