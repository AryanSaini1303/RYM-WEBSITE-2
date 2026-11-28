"use client";

import { useEffect, useState } from "react";

export default function Loading() {
  const [progress, setProgress] = useState(20);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 96 ? 96 : Math.min(96, prev + 2)));
    }, 80);

    return () => clearInterval(timer);
  }, []);

  const waveTop = 100 - progress;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${progress}%`}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#071224] px-6 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(37,99,232,0.25),transparent_45%),radial-gradient(circle_at_75%_75%,rgba(0,203,167,0.18),transparent_45%)]"
      />

      <div className="relative h-44 w-44 overflow-hidden rounded-full border-2 border-white/20 bg-[#0A192F] shadow-[0_0_45px_rgba(37,99,232,0.22)] sm:h-48 sm:w-48">
        <div
          className="absolute inset-x-0 bottom-0 transition-[top] duration-150 ease-out"
          style={{ top: `${waveTop}%` }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 240 24"
            preserveAspectRatio="none"
            className="animate-rym-wave-slow motion-reduce:animate-none absolute -top-4 left-0 h-5 w-[200%]"
          >
            <path
              d="M0,12 C30,2 60,22 90,12 C120,2 150,22 180,12 C210,2 240,22 240,12 L240,24 L0,24 Z"
              fill="#2563E8"
              fillOpacity="0.65"
            />
          </svg>

          <svg
            aria-hidden="true"
            viewBox="0 0 240 24"
            preserveAspectRatio="none"
            className="animate-rym-wave motion-reduce:animate-none absolute -top-3.5 left-0 h-5 w-[200%]"
          >
            <path
              d="M0,12 C30,22 60,2 90,12 C120,22 150,2 180,12 C210,22 240,2 240,12 L240,24 L0,24 Z"
              fill="#00CBA7"
            />
          </svg>

          <div className="h-full w-full bg-gradient-to-b from-[#00CBA7] to-[#2563E8]" />
        </div>

        <div className="relative z-10 flex h-full w-full items-center justify-center">
          <span
            className="font-heading text-5xl font-black tracking-tight select-none sm:text-6xl"
            style={{
              color: progress > 54 ? "#071224" : "transparent",
              WebkitTextStroke: progress > 54 ? "0px" : "2px #00CBA7",
            }}
          >
            {progress}
          </span>
        </div>
      </div>

      <div className="relative z-10 mt-12 w-full max-w-xs sm:max-w-sm">
        <div className="h-5 w-full rounded-full border-2 border-white/30 bg-[#0A192F] p-1 shadow-inner">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2563E8] to-[#00CBA7] transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="relative z-10 mt-6 text-center">
        <p className="font-heading text-sm font-black tracking-tight text-white">
          RYM GRENERGY
        </p>
        <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#00CBA7]">
          DIVYADRISHTI AI 360
        </p>
      </div>
    </div>
  );
}
