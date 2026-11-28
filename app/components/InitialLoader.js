"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Each module "comes online" as progress passes its share (20% each).
const modules = [
  { name: "Vision", status: "Connecting camera feeds" },
  { name: "Weighbridge", status: "Syncing weighbridge data" },
  { name: "Rail", status: "Mapping rail movements" },
  { name: "Yard", status: "Loading yard layout" },
  { name: "Docs", status: "Indexing documents" },
];

const RING_R = 92;
const RING_C = 2 * Math.PI * RING_R;

/** The "Divya Drishti" eye: draws itself in, iris settles, pupil glows. */
function VisionRing({ progress, mounted }) {
  const offset = RING_C * (1 - progress / 100);

  return (
    <div className="relative h-56 w-56 sm:h-64 sm:w-64">
      {/* Soft glow behind */}
      <div className="absolute inset-6 rounded-full bg-[#00CBA7]/10 blur-3xl" />

      {/* Slow rotating outer scale */}
      <svg
        viewBox="0 0 220 220"
        className="animate-rym-spin-slow absolute inset-0 h-full w-full motion-reduce:animate-none"
        aria-hidden="true"
      >
        <circle
          cx="110"
          cy="110"
          r="106"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
          strokeDasharray="1 7"
        />
      </svg>

      <svg
        viewBox="0 0 220 220"
        className="absolute inset-0 h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rym-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563E8" />
            <stop offset="100%" stopColor="#00CBA7" />
          </linearGradient>
        </defs>
        {/* Track */}
        <circle
          cx="110"
          cy="110"
          r={RING_R}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="3"
        />
        {/* Progress */}
        <circle
          cx="110"
          cy="110"
          r={RING_R}
          fill="none"
          stroke="url(#rym-ring)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={RING_C}
          strokeDashoffset={offset}
          style={{ filter: "drop-shadow(0 0 6px rgba(0,203,167,0.55))" }}
        />
        {/* Module checkpoints at 20 / 40 / 60 / 80 / 100 % */}
        {modules.map((m, i) => {
          const angle = ((i + 1) / modules.length) * 2 * Math.PI;
          const x = 110 + RING_R * Math.cos(angle);
          const y = 110 + RING_R * Math.sin(angle);
          const on = progress >= (i + 1) * 20;
          return (
            <circle
              key={m.name}
              cx={x}
              cy={y}
              r={on ? 4.5 : 3.5}
              fill={on ? "#00CBA7" : "#0A192F"}
              stroke={on ? "#00CBA7" : "rgba(255,255,255,0.3)"}
              strokeWidth="1.5"
              style={{ transition: "all 300ms ease" }}
            />
          );
        })}
      </svg>

      {/* Eye */}
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-[22%] h-[56%] w-[56%]"
        aria-hidden="true"
      >
        <path
          d="M10 60 C 30 28, 90 28, 110 60 C 90 92, 30 92, 10 60 Z"
          fill="none"
          stroke="white"
          strokeOpacity="0.9"
          strokeWidth="2.5"
          strokeLinejoin="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={mounted ? 0 : 1}
          style={{
            transition: "stroke-dashoffset 1.3s cubic-bezier(0.65,0,0.35,1)",
          }}
        />
        <g
          style={{
            transformOrigin: "60px 60px",
            transform: mounted ? "scale(1)" : "scale(0.4)",
            opacity: mounted ? 1 : 0,
            transition:
              "transform 900ms cubic-bezier(0.34,1.56,0.64,1) 700ms, opacity 500ms ease 700ms",
          }}
        >
          <circle
            cx="60"
            cy="60"
            r="19"
            fill="none"
            stroke="#00CBA7"
            strokeWidth="3"
            strokeOpacity="0.9"
          />
          <circle
            cx="60"
            cy="60"
            r="8"
            fill="#00CBA7"
            className="animate-pulse motion-reduce:animate-none"
          />
          <circle cx="54" cy="54" r="3" fill="white" fillOpacity="0.85" />
        </g>
      </svg>
    </div>
  );
}

/** Everything inside the loader. Shared by the first-load loader and app/loading.js. */
export function LoaderScene({ progress }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const ready = progress >= 100;
  const stageIndex = Math.min(modules.length - 1, Math.floor(progress / 20));
  const status = ready ? "All systems online" : modules[stageIndex].status;

  const reveal = (delay) => ({
    transitionDelay: `${delay}ms`,
  });
  const revealClass = `transition-all duration-700 ease-out ${
    mounted ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
  }`;

  return (
    <>
      {/* Backdrop: flyover photo, navy wash, dot grid, brand glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/loader-industrial-flyover.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="animate-rym-kenburns object-cover opacity-25 motion-reduce:animate-none"
        />
        <div className="absolute inset-0 bg-[#071224]/75" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_0%,#071224_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(37,99,232,0.22),transparent_40%),radial-gradient(circle_at_85%_90%,rgba(0,203,167,0.16),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(circle_at_center,black_20%,transparent_75%)]" />
      </div>

      {/* Top bar */}
      <div
        className={`absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-4 px-5 pt-5 sm:px-10 sm:pt-8 ${revealClass}`}
        style={reveal(100)}
      >
        <span className="font-heading text-sm font-extrabold tracking-tight text-white sm:text-base">
          RYM <span className="text-[#00CBA7]">Grenergy</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#00CBA7] ring-1 ring-white/10 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00CBA7]" />
          DivyaDrishti AI 360
        </span>
      </div>

      {/* Centre */}
      <div className="relative z-10 flex flex-col items-center px-5 text-center">
        <VisionRing progress={progress} mounted={mounted} />

        <h2
          className={`heading-on-dark mt-6 max-w-md font-heading text-3xl font-extrabold leading-[1.1] tracking-tight sm:mt-8 sm:text-[2.6rem] ${revealClass}`}
          style={reveal(500)}
        >
          Seeing industry,{" "}
          <span className="bg-gradient-to-r from-[#2563E8] to-[#00CBA7] bg-clip-text text-transparent">
            intelligently.
          </span>
        </h2>
        <p
          className={`mt-3 text-sm text-slate-300 sm:text-base ${revealClass}`}
          style={reveal(700)}
        >
          Physical AI &amp; industrial intelligence
        </p>

        {/* Module chips */}
        <div
          className={`mt-6 flex max-w-sm flex-wrap justify-center gap-1.5 sm:max-w-none ${revealClass}`}
          style={reveal(900)}
        >
          {modules.map((m, i) => {
            const online = progress >= (i + 1) * 20;
            const active = !online && stageIndex === i;
            return (
              <span
                key={m.name}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ring-1 transition-colors duration-300 ${
                  online
                    ? "bg-[#00CBA7]/12 text-[#00CBA7] ring-[#00CBA7]/40"
                    : active
                      ? "bg-white/10 text-white ring-white/25"
                      : "bg-white/[0.03] text-white/35 ring-white/10"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    online
                      ? "bg-[#00CBA7]"
                      : active
                        ? "animate-pulse bg-white motion-reduce:animate-none"
                        : "bg-white/25"
                  }`}
                />
                {m.name}
              </span>
            );
          })}
        </div>
      </div>

      {/* Bottom bar: status, big counter, full-width hairline */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="flex items-end justify-between gap-4 px-5 pb-4 sm:px-10 sm:pb-6">
          <span className="inline-flex min-w-0 items-center gap-2 pb-1.5 font-mono text-[11px] font-semibold text-[#00CBA7] sm:text-xs">
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full bg-[#00CBA7] ${ready ? "" : "animate-pulse motion-reduce:animate-none"}`}
            />
            <span key={status} className="truncate">
              {status}
            </span>
          </span>
          <span className="font-heading text-5xl font-extrabold leading-none tabular-nums tracking-tight text-white sm:text-7xl">
            {progress}
            <span className="text-2xl text-[#00CBA7] sm:text-3xl">%</span>
          </span>
        </div>
        <div className="h-[3px] w-full bg-white/10">
          <div
            className="relative h-full overflow-hidden bg-gradient-to-r from-[#2563E8] to-[#00CBA7] shadow-[0_0_12px_rgba(0,203,167,0.7)]"
            style={{ width: `${progress}%` }}
          >
            <span className="animate-rym-shimmer absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent motion-reduce:hidden" />
          </div>
        </div>
      </div>
    </>
  );
}

export default function InitialLoader() {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let frameId;
    let leaveTimer;
    let removeTimer;

    const duration = 3400; // total fill time in ms
    const start = performance.now();
    document.documentElement.style.overflow = "hidden"; // no scrolling behind the loader

    const tick = (now) => {
      const ratio = Math.min(1, (now - start) / duration);
      // Ease in-out: gentle start, steady middle, soft landing at 100
      const eased =
        ratio < 0.5 ? 2 * ratio * ratio : 1 - Math.pow(-2 * ratio + 2, 2) / 2;
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        leaveTimer = setTimeout(() => {
          setLeaving(true);
          document.documentElement.style.overflow = "";
          removeTimer = setTimeout(() => setDone(true), 900);
        }, 500);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(leaveTimer);
      clearTimeout(removeTimer);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${progress}%`}
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#071224] text-white transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-opacity ${
        leaving
          ? "pointer-events-none -translate-y-full motion-reduce:translate-y-0 motion-reduce:opacity-0"
          : "translate-y-0"
      }`}
    >
      <LoaderScene progress={progress} />
    </div>
  );
}
