"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const validationStages = [
  {
    num: "01",
    metric: "Dual angle",
    label: "Vehicle identification",
    detail: "Front & rear camera read",
    hudPos: "left-4 top-4 sm:left-6 sm:top-6",
  },
  {
    num: "02",
    metric: "< 2.4 s",
    label: "Validation cycle",
    detail: "All axles checked on deck",
    hudPos: "left-4 bottom-4 sm:left-6 sm:bottom-6",
  },
  {
    num: "03",
    metric: "Live",
    label: "Permit correlation",
    detail: "Matched to active permit",
    hudPos: "right-4 top-4 sm:right-6 sm:top-6",
  },
  {
    num: "04",
    metric: "Traceable",
    label: "Digital evidence",
    detail: "Photo & weight audit log",
    hudPos: "right-4 bottom-4 sm:right-6 sm:bottom-6",
  },
];

export default function FeaturedWeighbridge() {
  const reduceMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % validationStages.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  const current = validationStages[activeStage];

  return (
    <section
      id="deployment"
      className="scroll-mt-20 bg-[#F7F9FC] px-5 pt-20 sm:px-8 lg:pt-24"
    >
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-slate-800/80 bg-[#071224] p-6 text-white shadow-2xl shadow-slate-300/40 sm:p-10 lg:p-12">
        {/* Ambient Accent Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(37,99,232,0.22),transparent_42%),radial-gradient(circle_at_88%_82%,rgba(0,203,167,0.16),transparent_42%)]"
        />

        {/* Top Asymmetric Split: Editorial Left + Cinemascope Live Visual Right */}
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00CBA7]/30 bg-[#00CBA7]/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#00CBA7]">
              <span className="relative flex h-2 w-2">
                {!reduceMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00CBA7] opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00CBA7]" />
              </span>
              <span>Featured · Mining &amp; Minerals</span>
            </div>

            <h2 className="heading-on-dark mt-5 font-heading text-3xl font-black leading-[1.06] tracking-tight sm:text-4xl lg:text-[2.75rem]">
              AI-assisted weighbridge validation.
            </h2>

            <p className="mt-4 max-w-md text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
              Cameras, wheel checks, and weighbridge readings verify every truck automatically with timestamped photo proof.
            </p>

            {/* Active Stage Mini Readout */}
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-sm">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#00CBA7]/15 font-mono text-xs font-bold text-[#00CBA7]">
                {current.num}
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#00CBA7]">
                  {current.label}
                </p>
                <p className="truncate text-xs font-semibold text-white">
                  {current.detail}
                </p>
              </div>
            </div>

            {/* Animated CTA Button */}
            <motion.div
              className="mt-7 inline-block"
              whileHover={reduceMotion ? undefined : { y: -2, scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
            >
              <Link
                href="/solutions/weighbridge-ai"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#00CBA7] px-6 py-3.5 text-sm font-extrabold text-[#071224] shadow-lg shadow-[#00CBA7]/20 transition hover:bg-[#3EDE9F]"
              >
                {!reduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ x: ["-120%", "240%"] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      repeatDelay: 1.4,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />
                )}
                <span className="relative">Explore Weighbridge AI</span>
                <span className="relative transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Right: Cinemascope Visual Frame with Optical Scan & HUD Callouts */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/15 bg-[#0A192F] shadow-xl">
              <Image
                src="/solutions/weighbridge-ai-hero.webp"
                alt="Mining haul truck on AI-validated weighbridge deck"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071224]/70 via-transparent to-[#071224]/30" />

              {/* Continuous Optical Scan Sweep */}
              {!reduceMotion && (
                <motion.div
                  aria-hidden="true"
                  animate={{ y: ["-20%", "440%"] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[#00CBA7]/20 to-transparent"
                >
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-[#00CBA7] to-transparent shadow-[0_0_12px_rgba(0,203,167,0.9)]" />
                </motion.div>
              )}

              {/* Floating Interactive HUD Callout Chips */}
              {validationStages.map((stage, idx) => {
                const isActive = activeStage === idx;
                return (
                  <button
                    key={stage.num}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`absolute hidden items-center gap-2 rounded-xl border px-3 py-1.5 backdrop-blur-md transition-all duration-300 sm:flex ${
                      stage.hudPos
                    } ${
                      isActive
                        ? "border-[#00CBA7] bg-[#071224]/90 shadow-[0_0_18px_rgba(0,203,167,0.28)] scale-105"
                        : "border-white/15 bg-[#071224]/70 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? "bg-[#00CBA7]" : "bg-slate-400"
                      }`}
                    />
                    <span className="font-mono text-[10px] font-bold text-white">
                      {stage.metric}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Unified 4-Stage Proof Rail (Single Clean Row, No Duplicate Boxes) */}
        <div className="relative mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 lg:grid-cols-4">
          {validationStages.map((stage, idx) => {
            const isActive = activeStage === idx;
            return (
              <button
                key={stage.num}
                type="button"
                onClick={() => setActiveStage(idx)}
                className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 ${
                  isActive
                    ? "border-[#00CBA7]/60 bg-white/[0.08]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]"
                }`}
              >
                {/* Animated Top Highlight Line */}
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ scaleX: isActive ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-[#2563E8] to-[#00CBA7]"
                />

                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-[10px] font-bold ${
                      isActive ? "text-[#00CBA7]" : "text-slate-500"
                    }`}
                  >
                    {stage.num}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isActive ? "bg-[#00CBA7]" : "bg-white/15"
                    }`}
                  />
                </div>

                <p className="mt-2 font-heading text-xl font-black text-white sm:text-2xl">
                  {stage.metric}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-300">
                  {stage.label}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
