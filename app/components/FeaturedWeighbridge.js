"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const validationSteps = [
  {
    num: "01",
    title: "Dual angle",
    sub: "Vehicle identification",
    status: "Front & rear cameras read number plate",
    value: "Dual angle",
    label: "Vehicle identification",
  },
  {
    num: "02",
    title: "< 2.4 s",
    sub: "Validation cycle",
    status: "All truck wheels checked inside weighbridge deck",
    value: "< 2.4 s",
    label: "Validation cycle",
  },
  {
    num: "03",
    title: "Live",
    sub: "Permit correlation",
    status: "Weight matched with active transit permit",
    value: "Live",
    label: "Permit correlation",
  },
  {
    num: "04",
    title: "Traceable",
    sub: "Digital evidence",
    status: "Stamped photos & weight saved for audit",
    value: "Traceable",
    label: "Digital evidence",
  },
];

export default function FeaturedWeighbridge() {
  const reduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % validationSteps.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  const current = validationSteps[activeStep];

  return (
    <section
      id="deployment"
      className="relative scroll-mt-20 overflow-hidden bg-[#071224] text-white"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(37,99,232,0.18),transparent_40%),radial-gradient(circle_at_85%_80%,rgba(0,203,167,0.14),transparent_42%)]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14 lg:py-24">
        {/* Left Column: Simple Copy + Highlighting Metric Cards */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00CBA7]/30 bg-[#00CBA7]/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#00CBA7]">
            <span className="relative flex h-2 w-2">
              {!reduceMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00CBA7] opacity-75" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00CBA7]" />
            </span>
            <span>Featured Deployment · Mining &amp; Minerals</span>
          </div>

          <h2 className="heading-on-dark mt-5 font-heading text-4xl font-black leading-tight sm:text-5xl">
            AI-assisted weighbridge validation.
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Cameras, wheel checks, and weighbridge readings work together in real time—verifying every truck automatically with photo proof.
          </p>

          {/* 4 Interactive Synced Metric Tiles */}
          <div className="mt-8 grid grid-cols-2 gap-3.5">
            {validationSteps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.label}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`group rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                    isActive
                      ? "border-[#00CBA7]/60 bg-white/10 shadow-[0_0_24px_rgba(0,203,167,0.12)]"
                      : "border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-heading text-2xl font-black text-white sm:text-3xl">
                      {step.value}
                    </p>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                        isActive ? "bg-[#00CBA7]" : "bg-white/20"
                      }`}
                    />
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                    {step.label}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Animated CTA Button */}
          <motion.div
            className="mt-8 inline-block"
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
                  transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 1.4, ease: "easeInOut" }}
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

        {/* Right Column: Live Animated Weighbridge Console */}
        <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0A192F]/90 shadow-2xl shadow-black/40 backdrop-blur-sm">
          {/* Visual Frame with Continuous Scan Sweep */}
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src="/solutions/weighbridge-ai-hero.jpg"
              alt="Haul truck undergoing AI weighbridge validation"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A192F] via-transparent to-[#071224]/45" />

            {/* Continuous Optical Scan Beam */}
            {!reduceMotion && (
              <motion.div
                aria-hidden="true"
                animate={{ y: ["-20%", "420%"] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[#00CBA7]/20 to-transparent"
              >
                <div className="h-px w-full bg-gradient-to-r from-transparent via-[#00CBA7] to-transparent shadow-[0_0_12px_rgba(0,203,167,0.9)]" />
              </motion.div>
            )}

            {/* Top Live Badges */}
            <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#071224]/80 px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-[#00CBA7] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00CBA7]" />
                <span>Live Validation</span>
              </span>
              <span className="rounded-full border border-white/15 bg-[#071224]/80 px-3 py-1 font-mono text-[9px] font-bold text-white backdrop-blur-md">
                STEP {current.num} / 04
              </span>
            </div>

            {/* Active Step Overlay Readout */}
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#071224]/85 px-4 py-3 backdrop-blur-md">
              <div className="min-w-0">
                <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#00CBA7]">
                  {current.label}
                </p>
                <p className="mt-0.5 truncate text-xs font-bold text-white sm:text-sm">
                  {current.status}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-[#00CBA7]/15 px-3 py-1 font-mono text-[10px] font-bold text-[#00CBA7]">
                {current.value}
              </span>
            </div>
          </div>

          {/* 4-Step Animated Progress Pipeline */}
          <div className="p-5 sm:p-6">
            <div className="grid grid-cols-4 gap-2">
              {validationSteps.map((step, idx) => {
                const isDoneOrActive = idx <= activeStep;
                const isCurrent = idx === activeStep;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className="group text-left"
                  >
                    <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={false}
                        animate={{
                          width: isDoneOrActive ? "100%" : "0%",
                        }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className={`h-full rounded-full ${
                          isCurrent
                            ? "bg-gradient-to-r from-[#2563E8] to-[#00CBA7]"
                            : "bg-[#00CBA7]/60"
                        }`}
                      />
                    </div>
                    <p
                      className={`mt-2.5 font-mono text-[9px] font-bold ${
                        isCurrent ? "text-[#00CBA7]" : "text-slate-400"
                      }`}
                    >
                      {step.num}
                    </p>
                    <p
                      className={`mt-0.5 truncate text-[11px] font-bold ${
                        isCurrent ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                      }`}
                    >
                      {step.value}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
