"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  currentEmployees,
  employeeBenefits,
  lifePillars,
  rymHubs,
} from "../data/team";

export default function LifeAtRymPage() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <main className="min-h-screen bg-[#F7F9FC] text-[#0A192F]">
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-[#00CBA7]"
      />

      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[72vh] overflow-hidden bg-[#071224] text-white">
        <Image
          src="/platform-command-centre.webp"
          alt="RYM Grenergy operational intelligence workspace"
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071224] via-[#071224]/92 to-[#071224]/45" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(0,203,167,0.18),transparent_35%)]" />

        <div className="relative mx-auto flex min-h-[72vh] max-w-7xl items-center px-5 py-24 sm:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00CBA7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00CBA7]" />
              Life at RYM · Culture &amp; Workspaces
            </div>

            <h1 className="heading-on-dark mt-6 font-heading text-4xl font-black leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-7xl">
              Where deep-tech AI meets real industrial ground truth.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              At RYM Grenergy, builders, researchers, and field engineers ship physical AI systems that operate across real rail sidings, weighbridges, and multimodal logistics yards.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#culture"
                className="rounded-full bg-[#00CBA7] px-6 py-3.5 text-center text-sm font-extrabold text-[#071224] shadow-sm transition hover:bg-[#3EDE9F]"
              >
                Explore How We Work →
              </a>
              <Link
                href="/employees"
                className="rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-center text-sm font-extrabold text-white backdrop-blur transition hover:bg-white/10"
              >
                Meet Current Employees
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Culture Pillars */}
      <section id="culture" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#2563E8]">
              Our Culture
            </p>
            <h2 className="mt-3 font-heading text-3xl font-black sm:text-4xl">
              Four principles that shape everyday life at RYM.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-slate-600 lg:justify-self-end">
            We stay lean, curious, and deeply connected to the physical sites our software serves—pairing fast engineering cycles with practical industrial reliability.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {lifePillars.map((pillar, index) => (
            <motion.article
              key={pillar.num}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-black text-[#2563E8]">
                  {pillar.num}
                </span>
                <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563E8]">
                  {pillar.tag}
                </span>
              </div>
              <h3 className="mt-6 font-heading text-2xl font-black text-[#0A192F]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {pillar.copy}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Where We Work */}
      <section className="border-y border-slate-200 bg-[#071224] text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="max-w-3xl">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#00CBA7]">
              Workspaces &amp; Field Hubs
            </p>
            <h2 className="heading-on-dark mt-3 font-heading text-3xl font-black sm:text-5xl">
              From Gurugram &amp; IIT Roorkee to active industrial corridors.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              Life at RYM spans collaborative engineering desks, incubation R&amp;D labs, and hands-on deployment sprints at live client operations.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {rymHubs.map((hub, index) => (
              <motion.article
                key={hub.title}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
              >
                <div>
                  <span className="inline-flex items-center rounded-full border border-[#00CBA7]/30 bg-[#00CBA7]/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#00CBA7]">
                    {hub.tag}
                  </span>
                  <h3 className="heading-on-dark mt-5 font-heading text-2xl font-black text-white">
                    {hub.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-semibold text-slate-400">
                    {hub.location}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-slate-300">
                    {hub.copy}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-xs font-semibold text-slate-200">
                  {hub.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00CBA7]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Growth & Benefits */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-3xl">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#2563E8]">
            Growth &amp; Experience
          </p>
          <h2 className="mt-3 font-heading text-3xl font-black sm:text-5xl">
            Why builders choose to grow at RYM Grenergy.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {employeeBenefits.map((item, index) => (
            <motion.article
              key={item.num}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-black text-[#2563E8]">
                  {item.num}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#00CBA7]" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-black text-[#0A192F]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-slate-600">
                {item.copy}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Current Employees Preview Strip */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#2563E8]">
                People Behind DivyaDrishti AI 360
              </p>
              <h2 className="mt-3 font-heading text-3xl font-black sm:text-4xl">
                Meet our current team.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Explore the full directory of current employees, their roles, and focus areas across leadership, AI engineering, enterprise delivery, and operations.
              </p>
            </div>
            <Link
              href="/employees"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0A192F] px-6 py-3 text-xs font-extrabold text-white transition hover:bg-[#2563E8]"
            >
              <span>All Current Employees</span>
              <span className="text-[#00CBA7]">→</span>
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {currentEmployees.map((emp) => (
              <div
                key={emp.id}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-[#F7F9FC] p-4 transition hover:border-blue-300 hover:bg-white hover:shadow-md"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-[#0A192F]">
                  {emp.image ? (
                    <Image
                      src={emp.image}
                      alt={emp.name}
                      fill
                      sizes="56px"
                      className={`object-cover ${emp.objectPos || "object-top"}`}
                    />
                  ) : (
                    <span className="grid h-full w-full place-items-center font-heading text-base font-black text-[#00CBA7]">
                      {emp.initials}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-heading text-base font-black text-[#0A192F]">
                    {emp.name}
                  </p>
                  <p className="truncate font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563E8]">
                    {emp.role}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-slate-500">
                    {emp.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers CTA */}
      <section className="bg-[#2563E8] px-5 py-20 text-white sm:px-8 lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-blue-100">
              Careers at RYM Grenergy
            </p>
            <h2 className="heading-on-dark mt-3 max-w-3xl font-heading text-3xl font-black sm:text-5xl">
              Build physical AI systems that operate in the real world.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-blue-100">
              Interested in computer vision, edge systems, full-stack engineering, or field operations? Reach out to our team directly.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="mailto:careers@rymgrenergy.com"
              className="rounded-full bg-[#071224] px-7 py-3.5 text-center text-sm font-extrabold text-white shadow-md transition hover:bg-black"
            >
              Email careers@rymgrenergy.com
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-white/30 bg-white px-7 py-3.5 text-center text-sm font-extrabold text-[#0A192F] shadow-sm transition hover:bg-slate-100"
            >
              Apply / Enquire →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
