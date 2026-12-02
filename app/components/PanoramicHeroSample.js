"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export default function PanoramicHeroSample() {
  const reduceMotion = useReducedMotion();
  const animateScene = !reduceMotion;

  return (
    <section className="relative flex min-h-[640px] flex-col justify-between overflow-hidden border-b border-slate-200 bg-white sm:min-h-[680px] lg:min-h-[710px]">
      {/* Animated Full-Bleed Panoramic Background Layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Gentle ambient drift on the illustrated world */}
        <motion.div
          animate={
            animateScene
              ? {
                  scale: [1, 1.03, 1],
                  x: [0, -10, 0],
                }
              : false
          }
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-full w-full"
        >
          <Image
            src="/hero-panoramic-rym.svg"
            alt="Connected RYM Grenergy industrial operations across rail sidings, weighbridges, and container yards"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-bottom"
          />
        </motion.div>

        {/* Subtle Animated Telemetry Dot-Grid Across the Sky */}
        <motion.div
          animate={animateScene ? { opacity: [0.35, 0.65, 0.35] } : false}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-x-0 top-0 h-[58%] bg-[radial-gradient(#93C5FD_1.1px,transparent_1.1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
        />

        {/* Breathing Dual-Tone AI Aura Behind Hero Copy */}
        <motion.div
          animate={
            animateScene
              ? {
                  scale: [0.95, 1.08, 0.95],
                  opacity: [0.55, 0.9, 0.55],
                }
              : false
          }
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-8 h-72 w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_30%_45%,rgba(37,99,232,0.12),transparent_55%),radial-gradient(circle_at_70%_55%,rgba(0,203,167,0.14),transparent_55%)] blur-2xl"
        />

        {/* Horizontal Horizon Scan Sweep */}
        {animateScene && (
          <motion.div
            animate={{ x: ["-30%", "120%"] }}
            transition={{ duration: 8.5, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-0 top-[44%] w-1/4 bg-gradient-to-r from-transparent via-[#00CBA7]/12 to-transparent blur-md"
          />
        )}

        {/* Soft Readability Halo Directly Behind Centered Text */}
        <div className="absolute inset-x-0 top-0 h-[52%] bg-gradient-to-b from-[#F0F9FC]/95 via-[#F0F9FC]/60 to-transparent" />
      </div>

      {/* Centered Editorial Text Directly Over the Animated Background */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto max-w-3xl px-5 pt-14 text-center sm:px-8 sm:pt-20 lg:pt-24"
      >
        <h1 className="font-heading text-4xl font-black leading-[1.02] tracking-[-0.035em] text-[#0A192F] sm:text-5xl lg:text-[4rem]">
          See operations clearly.
          <span className="mt-1 block bg-gradient-to-r from-[#2563E8] to-[#00A896] bg-clip-text tracking-[-0.015em] text-transparent">
            Act faster.
          </span>
        </h1>

        <div className="mx-auto mt-5 max-w-2xl rounded-2xl border border-blue-200/70 bg-white/85 px-5 py-3.5 shadow-sm shadow-blue-500/5 backdrop-blur-md">
          <p className="text-sm font-medium leading-7 text-slate-700 sm:text-[15px]">
            <span className="font-bold text-[#0A192F]">RYM</span> turns{" "}
            <span className="font-semibold text-[#0A192F]">
              cameras, machines, documents, and enterprise data
            </span>{" "}
            into{" "}
            <span className="rounded-md bg-gradient-to-r from-[#2563E8]/12 to-[#00CBA7]/18 px-2 py-0.5 font-bold text-[#0A192F] ring-1 ring-[#2563E8]/20">
              one operational intelligence layer
            </span>
            —so teams{" "}
            <span className="font-semibold text-[#2563E8]">detect exceptions</span>,{" "}
            <span className="font-semibold text-[#0A192F]">automate workflows</span>, and{" "}
            <span className="font-semibold text-[#047857]">make faster decisions</span>.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <motion.div
            whileHover={animateScene ? { y: -2, scale: 1.02 } : undefined}
            whileTap={animateScene ? { scale: 0.98 } : undefined}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
          >
            <a
              href="#platform"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#0A192F] px-6 py-3 text-xs font-extrabold text-white shadow-md shadow-slate-900/15 transition-colors duration-200 hover:bg-[#2563E8] hover:shadow-lg hover:shadow-blue-500/25 sm:text-sm"
            >
              {animateScene && (
                <motion.span
                  aria-hidden="true"
                  animate={{ x: ["-120%", "240%"] }}
                  transition={{ duration: 3.4, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
              )}
              <span className="relative">Explore the Platform</span>
              <motion.span
                aria-hidden="true"
                animate={animateScene ? { x: [0, 3, 0] } : false}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="relative text-[#00CBA7] transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </motion.span>
            </a>
          </motion.div>

          <motion.div
            whileHover={animateScene ? { y: -2, scale: 1.02 } : undefined}
            whileTap={animateScene ? { scale: 0.98 } : undefined}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
          >
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-slate-300 bg-white/95 px-6 py-3 text-xs font-extrabold text-[#0A192F] shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-[#2563E8] hover:text-[#2563E8] hover:shadow-md hover:shadow-blue-500/10 sm:text-sm"
            >
              <span className="relative flex h-2 w-2">
                {animateScene && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2563E8] opacity-60" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2563E8]" />
              </span>
              <span>Discuss Your Use Case</span>
              <span
                aria-hidden="true"
                className="text-slate-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#2563E8]"
              >
                →
              </span>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Subtle Live Vision Scan Pulses Directly Over the 3 Illustrated Assets */}
      <div className="relative z-10 mx-auto mt-2 h-[220px] w-full max-w-[1440px] sm:h-[260px] lg:h-[290px]">
        {animateScene && (
          <div aria-hidden="true" className="pointer-events-none hidden sm:block">
            {/* Rail Gantry Optical Pulse */}
            <motion.div
              animate={{ opacity: [0.15, 0.55, 0.15], scaleY: [0.92, 1.05, 0.92] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[10%] left-[15%] h-16 w-20 rounded-t-full bg-gradient-to-b from-[#00CBA7]/35 to-transparent blur-sm"
            />
            {/* Weighbridge Sensor Deck Pulse */}
            <motion.div
              animate={{ opacity: [0.2, 0.7, 0.2], scaleX: [0.94, 1.04, 0.94] }}
              transition={{ duration: 2.4, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[6%] left-1/2 h-2 w-48 -translate-x-1/2 rounded-full bg-[#00CBA7]/60 blur-[3px]"
            />
            {/* Container Crane Scan Reticle */}
            <motion.div
              animate={{ opacity: [0.15, 0.55, 0.15], y: [0, 6, 0] }}
              transition={{ duration: 2.8, delay: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[18%] right-[14%] h-10 w-24 rounded-lg border border-[#00CBA7]/50 bg-[#00CBA7]/10"
            />
          </div>
        )}
      </div>
    </section>
  );
}
