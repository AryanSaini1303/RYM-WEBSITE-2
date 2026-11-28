"use client";

import Link from "next/link";

export function BentoGrid({ children, className = "" }) {
  return (
    <div
      className={`grid w-full auto-rows-[22rem] grid-cols-1 gap-4 md:grid-cols-3 ${className}`}
    >
      {children}
    </div>
  );
}

export function BentoCard({
  name,
  category,
  num,
  proof,
  description,
  href,
  cta = "View solution",
  Icon,
  background,
  className = "",
  dark = false,
}) {
  return (
    <article
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border transition-all duration-300 ${
        dark
          ? "border-[#2563E8]/50 bg-[#071224] text-white shadow-lg"
          : "border-slate-200 bg-white text-[#0A192F] shadow-sm hover:border-blue-300 hover:shadow-xl"
      } ${className}`}
    >
      {/* Animated / Visual Background Layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {background}
      </div>

      {/* Top Tag Strip */}
      <div className="relative z-10 flex items-center justify-between p-6 pb-0">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] backdrop-blur-md ${
            dark
              ? "border-white/15 bg-[#0A192F]/80 text-[#00CBA7]"
              : "border-slate-200/80 bg-white/90 text-[#2563E8]"
          }`}
        >
          {Icon && <Icon className="h-3.5 w-3.5" />}
          <span>{category}</span>
        </span>
        <span
          className={`grid h-8 w-8 place-items-center rounded-full font-mono text-[11px] font-black backdrop-blur-md ${
            dark
              ? "bg-white/10 text-[#00CBA7]"
              : "border border-slate-200/80 bg-white/90 text-[#0A192F]"
          }`}
        >
          {num}
        </span>
      </div>

      {/* Bottom Content + Slide-Up CTA */}
      <div
        className={`relative z-10 mt-auto flex flex-col gap-1.5 p-6 pt-12 transition-all duration-300 md:group-hover:-translate-y-7 ${
          dark
            ? "bg-gradient-to-t from-[#071224] via-[#071224]/95 to-transparent"
            : "bg-gradient-to-t from-white via-white/95 to-transparent"
        }`}
      >
        <h3
          className={`font-heading text-xl font-black tracking-tight sm:text-2xl ${
            dark ? "heading-on-dark text-white" : "text-[#0A192F]"
          }`}
        >
          {name}
        </h3>
        <p
          className={`line-clamp-2 max-w-xl text-xs leading-5 sm:text-sm ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
        <p
          className={`mt-1 font-mono text-[10px] font-bold ${
            dark ? "text-[#00CBA7]" : "text-[#2563E8]"
          }`}
        >
          {proof}
        </p>
      </div>

      {/* Hover Slide-Up Action Bar */}
      <div
        className={`relative z-20 flex items-center justify-between px-6 pb-5 md:pointer-events-none md:absolute md:inset-x-0 md:bottom-0 md:translate-y-8 md:opacity-0 md:transition-all md:duration-300 md:group-hover:pointer-events-auto md:group-hover:translate-y-0 md:group-hover:opacity-100`}
      >
        <Link
          href={href}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition ${
            dark
              ? "bg-[#00CBA7] text-[#0A192F] hover:bg-[#3EDE9F]"
              : "bg-[#0A192F] text-white hover:bg-[#2563E8]"
          }`}
        >
          <span>{cta}</span>
          <span>→</span>
        </Link>
      </div>
    </article>
  );
}

export function Marquee({ children, pauseOnHover = true, className = "" }) {
  return (
    <div
      className={`group/marquee flex w-full overflow-hidden [--gap:1rem] ${className}`}
    >
      <div
        className={`animate-rym-marquee flex shrink-0 items-stretch gap-4 ${
          pauseOnHover ? "group-hover/marquee:[animation-play-state:paused]" : ""
        }`}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
