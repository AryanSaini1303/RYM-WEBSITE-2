"use client";

import Link from "next/link";
import { useState } from "react";
import { industries } from "../data/products";

const sectorRoutes = [
  { label: "Weighbridge AI", href: "/solutions/weighbridge-ai" },
  { label: "Rail Yard Management", href: "/solutions/rail-yard-management" },
  { label: "MMLP & Spatial Operations", href: "/solutions/mmlp-spatial-operations" },
  { label: "Computer Vision AI", href: "/solutions/computer-vision" },
  { label: "YardWise Spatial Ops", href: "/solutions/yardwise" },
  { label: "Intellexa AI", href: "/solutions/intellexa-ai" },
  { label: "DivyaDrishti AI 360", href: "/platform/divyadrishti-ai-360" },
];

export default function IndustriesOrbit() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const [activeName, activeCopy] = industries[activeIndex] ?? industries[0];
  const activeRoute = sectorRoutes[activeIndex] ?? sectorRoutes[0];
  const total = industries.length;

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-center">
      {/* Left: Interactive Circular Orbital Hub */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative hidden h-[430px] items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-[#071224] shadow-xl sm:flex lg:col-span-6"
      >
        {/* Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,232,0.22),transparent_58%),radial-gradient(circle_at_80%_20%,rgba(0,203,167,0.14),transparent_40%)]"
        />

        {/* Static Concentric Reference Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[310px] w-[310px] rounded-full border border-dashed border-white/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[200px] w-[200px] rounded-full border border-white/10"
        />

        {/* Center DivyaDrishti AI 360 Core */}
        <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-[#00CBA7]/50 bg-[#0A192F] text-center shadow-[0_0_40px_rgba(0,203,167,0.25)]">
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#00CBA7]">
            AI 360
          </span>
          <span className="mt-0.5 font-heading text-sm font-black leading-tight text-white">
            DivyaDrishti
          </span>
          <span className="mt-1 font-mono text-[9px] text-slate-400">
            7 SECTORS
          </span>
        </div>

        {/* Rotating Orbital Ring with 7 Counter-Rotating Sector Nodes */}
        <div
          className="animate-rym-orbit motion-reduce:animate-none absolute h-[310px] w-[310px]"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          {industries.map(([name], idx) => {
            const angleDeg = (idx / total) * 360 - 90;
            const rad = (angleDeg * Math.PI) / 180;
            const radiusPx = 155;
            const left = 155 + Math.cos(rad) * radiusPx;
            const top = 155 + Math.sin(rad) * radiusPx;
            const isSelected = idx === activeIndex;

            return (
              <div
                key={name}
                style={{ left: `${left}px`, top: `${top}px` }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  style={{ animationPlayState: paused ? "paused" : "running" }}
                  className={`animate-rym-orbit-rev motion-reduce:animate-none flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] font-bold whitespace-nowrap shadow-lg transition ${
                    isSelected
                      ? "scale-110 border-[#00CBA7] bg-[#00CBA7] text-[#0A192F]"
                      : "border-white/20 bg-[#0A192F]/95 text-slate-100 hover:border-[#00CBA7]"
                  }`}
                >
                  <span className={isSelected ? "text-[#0A192F]" : "text-[#00CBA7]"}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{name.split(" & ")[0]}</span>
                </button>
              </div>
            );
          })}
        </div>

        <span className="pointer-events-none absolute bottom-4 left-5 font-mono text-[9px] uppercase tracking-wider text-slate-400">
          {paused ? "ORBIT PAUSED · INSPECTING" : "HOVER OR CLICK A SECTOR NODE"}
        </span>
      </div>

      {/* Right: Sector Selector Pills + Active Sector Inspector Card */}
      <div className="space-y-5 lg:col-span-6">
        {/* Selector Pills (Accessible on Mobile & Desktop) */}
        <div className="flex flex-wrap gap-2">
          {industries.map(([name], idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={name}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full border px-3.5 py-2 text-xs font-bold transition ${
                  isSelected
                    ? "border-[#0A192F] bg-[#0A192F] text-white shadow-sm"
                    : "border-slate-200 bg-[#F7F9FC] text-slate-600 hover:border-blue-300 hover:text-[#0A192F]"
                }`}
              >
                <span className={`mr-1.5 font-mono text-[10px] ${isSelected ? "text-[#00CBA7]" : "text-[#2563E8]"}`}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {name}
              </button>
            );
          })}
        </div>

        {/* Active Sector Detail Card */}
        <div className="rounded-3xl border border-slate-200 bg-[#F7F9FC] p-7 shadow-sm sm:p-8">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
              SECTOR {String(activeIndex + 1).padStart(2, "0")} · OPERATIONAL PROFILE
            </span>
            <span className="rounded-full bg-white px-3 py-1 font-mono text-[10px] font-bold text-slate-500 border border-slate-200">
              {activeIndex + 1} / {total}
            </span>
          </div>

          <h3 className="mt-4 font-heading text-2xl font-black text-[#0A192F] sm:text-3xl">
            {activeName}
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            {activeCopy}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5">
            <Link
              href={activeRoute.href}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0A192F] px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#2563E8]"
            >
              <span>{activeRoute.label}</span>
              <span>→</span>
            </Link>

            <Link
              href="/industries"
              className="font-mono text-xs font-bold text-[#2563E8] hover:underline"
            >
              Explore All Industries →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
