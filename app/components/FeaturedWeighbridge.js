"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const validationHighlights = [
  {
    num: "01",
    metric: "Dual angle",
    label: "Vehicle identification",
    detail: "Front & rear ANPR camera read",
  },
  {
    num: "02",
    metric: "< 2.4 s",
    label: "Validation cycle",
    detail: "All axles checked on weighbridge deck",
  },
  {
    num: "03",
    metric: "Live",
    label: "Permit correlation",
    detail: "Matched to active Rawanna & dispatch",
  },
  {
    num: "04",
    metric: "Traceable",
    label: "Digital evidence",
    detail: "Timestamped photo & weight audit log",
  },
];

const previewViews = [
  {
    id: "field",
    label: "Site Camera View",
    src: "/solutions/weighbridge-ai-hero.webp",
    alt: "Mining haul truck on an AI-validated weighbridge deck with ANPR and axle alignment checks",
    caption: "Automated ANPR & wheel-position check on deck",
  },
  {
    id: "console",
    label: "Operator Console",
    src: "/solutions/weighbridge-ai-dashboard.webp",
    alt: "Weighbridge AI operator console showing dual camera feeds, weight correlation, and audit log",
    caption: "Live dual-camera feed, weight correlation & audit log",
  },
];

export default function FeaturedWeighbridge() {
  const reduceMotion = useReducedMotion();
  const [activeView, setActiveView] = useState("field");
  const currentView = previewViews.find((v) => v.id === activeView) ?? previewViews[0];

  return (
    <section
      id="deployment"
      aria-labelledby="featured-weighbridge-heading"
      className="scroll-mt-20 bg-[#F7F9FC] px-5 pt-20 sm:px-8 lg:pt-24"
    >
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-slate-800/80 bg-[#071224] p-6 text-white shadow-2xl shadow-slate-300/40 sm:p-10 lg:p-12">
        {/* Subtle ambient accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(37,99,232,0.2),transparent_44%),radial-gradient(circle_at_88%_82%,rgba(0,203,167,0.14),transparent_44%)]"
        />

        {/* Top Split: Editorial Left + Clean Media Frame Right */}
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#00CBA7]/30 bg-[#00CBA7]/10 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#00CBA7]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#00CBA7]" />
              Featured · Mining &amp; Minerals
            </p>

            <h2
              id="featured-weighbridge-heading"
              className="heading-on-dark mt-5 font-heading text-3xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-[2.75rem]"
            >
              AI-assisted weighbridge validation.
            </h2>

            <p className="mt-4 max-w-md text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
              Cameras, wheel checks, and weighbridge readings verify every truck automatically with timestamped photo proof.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/solutions/weighbridge-ai"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[#00CBA7] px-6 py-3 text-sm font-extrabold text-[#071224] shadow-lg shadow-[#00CBA7]/20 transition hover:bg-[#3EDE9F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00CBA7]"
              >
                <span>Explore Weighbridge AI</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>

              <Link
                href="/solutions/weighbridge-ai#demo"
                className="inline-flex min-h-11 items-center rounded-full border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-bold text-white transition hover:border-white/35 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Watch walkthrough
              </Link>
            </div>
          </div>

          {/* Right: Clean Preview Frame with View Switcher */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0A192F] shadow-2xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#071224]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentView.id}
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentView.src}
                      alt={currentView.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Clean Footer Strip Below Visual (No Overlay Clutter) */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#081529] px-4 py-3 sm:px-5">
                <p className="text-xs font-medium text-slate-300">
                  {currentView.caption}
                </p>

                <div
                  role="group"
                  aria-label="Preview mode"
                  className="inline-flex rounded-lg border border-white/10 bg-[#071224] p-0.5"
                >
                  {previewViews.map((view) => {
                    const active = view.id === activeView;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveView(view.id)}
                        className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00CBA7] ${
                          active
                            ? "bg-[#2563E8] text-white"
                            : "text-slate-300 hover:text-white"
                        }`}
                      >
                        {view.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Capability & Metric Strip (Single, Uncluttered Row) */}
        <ul className="relative mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {validationHighlights.map((item) => (
            <li
              key={item.num}
              className="flex flex-col justify-between bg-[#091830] p-5 transition-colors hover:bg-[#0C1F3D]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#00CBA7]">
                  {item.num}
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {item.label}
                </span>
              </div>
              <p className="mt-3 font-heading text-2xl font-black tracking-tight text-white">
                {item.metric}
              </p>
              <p className="mt-1.5 text-xs leading-5 text-slate-300">
                {item.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
