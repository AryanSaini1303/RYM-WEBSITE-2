"use client";

import Link from "next/link";

export function BentoGrid({ children, className = "" }) {
  return (
    <div
      className={`grid w-full auto-rows-[21rem] grid-cols-1 gap-5 md:grid-cols-3 ${className}`}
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
  cta = "Explore",
  Icon,
  background,
  className = "",
  dark = false,
}) {
  return (
    <article
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
        dark
          ? "border-[#1E3A5F] bg-[#071224] text-white shadow-lg hover:border-[#00CBA7]/60 hover:shadow-2xl hover:shadow-slate-900/30"
          : "border-slate-200/90 bg-white text-[#0A192F] shadow-sm hover:border-blue-300 hover:shadow-xl hover:shadow-slate-200/70"
      } ${className}`}
    >
      {/* Visual Background Layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {background}
      </div>

      {/* Top Category & Index Strip */}
      <div className="relative z-10 flex items-center justify-between p-6 pb-0">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] backdrop-blur-md ${
            dark
              ? "border-white/15 bg-[#0A192F]/80 text-[#00CBA7]"
              : "border-slate-200/90 bg-white/95 text-[#2563E8] shadow-sm"
          }`}
        >
          {Icon && <Icon className="h-3.5 w-3.5" />}
          <span>{category}</span>
        </span>
        <span
          className={`grid h-8 w-8 place-items-center rounded-full font-mono text-[11px] font-black backdrop-blur-md ${
            dark
              ? "border border-white/15 bg-[#0A192F]/80 text-[#00CBA7]"
              : "border border-slate-200/90 bg-white/95 text-[#0A192F] shadow-sm"
          }`}
        >
          {num}
        </span>
      </div>

      {/* Bottom Content + Integrated Action Bar */}
      <div
        className={`relative z-10 mt-auto flex flex-col gap-1.5 p-5 pt-8 sm:p-6 ${
          dark
            ? "bg-gradient-to-t from-[#071224] via-[#071224]/90 to-transparent pt-14"
            : "bg-white"
        }`}
      >
        <h3
          className={`font-heading text-lg font-black tracking-tight sm:text-xl ${
            dark ? "heading-on-dark text-white" : "text-[#0A192F]"
          }`}
        >
          {name}
        </h3>
        <p
          className={`max-w-xl text-xs leading-5 sm:text-[13px] ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>

        <div
          className={`mt-2 flex flex-wrap items-center justify-between gap-2 border-t pt-3 ${
            dark ? "border-white/10" : "border-slate-200/80"
          }`}
        >
          <span
            className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-bold ${
              dark ? "text-[#00CBA7]" : "text-[#2563E8]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                dark ? "bg-[#00CBA7]" : "bg-[#2563E8]"
              }`}
            />
            <span>{proof}</span>
          </span>

          <Link
            href={href}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold transition ${
              dark
                ? "bg-[#00CBA7] text-[#071224] hover:bg-[#3EDE9F]"
                : "bg-[#0A192F] text-white hover:bg-[#2563E8]"
            }`}
          >
            <span>{cta}</span>
            <span className="transition-transform duration-200 group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
