"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const expertise = [
  {
    num: "01",
    title: "Computer Vision",
    copy: "Physical operations become observable in real time with edge and camera intelligence.",
  },
  {
    num: "02",
    title: "AI & Machine Learning",
    copy: "Domain-trained models interpret physical events, exceptions, anomalies, and patterns.",
  },
  {
    num: "03",
    title: "Internet of Things",
    copy: "Machines, PLC controllers, and environmental sensors join one unified operating context.",
  },
  {
    num: "04",
    title: "Enterprise Integration",
    copy: "Intelligence connects seamlessly with SAP, Oracle, FOIS, and approved business workflows.",
  },
  {
    num: "05",
    title: "Document Intelligence",
    copy: "Institutional archives, tenders, and manuals become instantly searchable and actionable.",
  },
  {
    num: "06",
    title: "Spatial Technologies",
    copy: "Assets, yard occupancy, and container movements gain a live 2D/3D spatial coordinate layer.",
  },
];

const leaders = [
  {
    initials: "YR",
    name: "Yograj Rundhanker",
    role: "Founder & CEO",
    image: "/Yograj.png",
    objectPos: "object-top",
    copy: "Company vision, product strategy, deep-tech architecture, and enterprise relationships.",
  },
  {
    initials: "AS",
    name: "Aryan Saini",
    role: "Technology Leadership",
    image: "/aryan-executive.jpg",
    objectPos: "object-[50%_18%]",
    copy: "AI/ML engineering, computer vision pipelines, edge inference, and platform architecture.",
  },
  {
    initials: "SJ",
    name: "Saurabh Jain",
    role: "Business & Enterprise Leadership",
    image: "/Saurabh .png",
    objectPos: "object-[50%_20%]",
    copy: "Strategic partnerships, enterprise engagement, commercial scale, and business execution.",
  },
  {
    initials: "DA",
    name: "Dheeraj Anand",
    role: "Operations Leadership",
    image: "/Dheeraj .png",
    objectPos: "object-[50%_25%]",
    copy: "Site deployments, field reliability, client operations, and execution workflows.",
  },
];

const milestones = [
  {
    year: "2023",
    title: "Company Incorporation",
    copy: "RYM Grenergy begins its journey from Gurugram/NCR, focused on solving physical operational bottlenecks.",
  },
  {
    year: "2025",
    title: "KPIT Sparkle Gold Award",
    copy: "Prestigious national recognition for breakthrough deep-tech innovation and engineering excellence.",
  },
  {
    year: "2026",
    title: "Rajasthan International Youth Conclave",
    copy: "Recognised among the Top 30 Youth Startups in India for real-world industrial impact.",
  },
  {
    year: "NOW",
    title: "Industrial Intelligence at Scale",
    copy: "Deploying modular intelligence across mining sidings, freight yards, logistics terminals, and factories.",
  },
];

const recognitions = [
  { value: "Gold", label: "KPIT Sparkle 2025 Winner" },
  { value: "50+", label: "National & Industry Recognitions" },
  { value: "Top 30", label: "Youth Startups · RIYC 2026" },
  { value: "DPIIT", label: "Recognised Startup · MSME Registered" },
];

export default function CompanyPage() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <main className="min-h-screen bg-[#F7F9FC] text-[#0A192F]">
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-[#00CBA7]"
      />

      {/* Shared Navigation Header */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[75vh] overflow-hidden bg-[#071224] text-white">
        <Image
          src="/hero-industrial-ai.jpg"
          alt="Connected industrial operations"
          fill
          priority
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071224] via-[#071224]/90 to-[#071224]/30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(0,203,167,0.18),transparent_35%)]" />

        <div className="relative mx-auto flex min-h-[75vh] max-w-7xl items-center px-5 py-24 sm:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00CBA7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00CBA7]" />
              Deep-Tech Industrial Systems
            </div>

            <h1 className="heading-on-dark mt-6 font-heading text-4xl font-black leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-7xl">
              AI-powered intelligence for industrial and enterprise operations.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              RYM Grenergy Solution Pvt. Ltd. is a Gurugram/NCR-based deep-tech company building modular AI-powered intelligence and automation systems for industrial, infrastructure, and freight operations.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/platform/divyadrishti-ai-360"
                className="rounded-full bg-[#00CBA7] px-6 py-3.5 text-center text-sm font-extrabold text-[#071224] shadow-sm transition hover:bg-[#3EDE9F]"
              >
                Explore Technology Platform →
              </Link>
              <Link
                href="/#contact"
                className="rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-center text-sm font-extrabold text-white backdrop-blur transition hover:bg-white/10"
              >
                Schedule Consultation
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 right-8 hidden items-center gap-3 font-mono text-[9px] uppercase tracking-widest text-slate-400 lg:flex">
          <span className="h-px w-12 bg-[#00CBA7]" />
          Scroll to explore
        </div>
      </section>

      {/* Expertise & Capabilities */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal reduceMotion={reduceMotion} className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <Eyebrow>Core Competencies</Eyebrow>
            <h2 className="mt-3 font-heading text-3xl font-black sm:text-4xl">
              Six foundational disciplines powering physical AI.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-slate-600 lg:justify-self-end">
            RYM combines computer vision, AI/ML, IoT, enterprise integration, document intelligence, and spatial coordinate mapping into mission-ready operational systems.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item, index) => (
            <Reveal key={item.title} reduceMotion={reduceMotion} delay={index * 0.05}>
              <article className="group h-full rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black text-[#2563E8]">{item.num}</span>
                  <span className="h-2 w-2 rounded-full bg-[#00CBA7] transition-transform duration-200 group-hover:scale-150" />
                </div>
                <h3 className="mt-6 font-heading text-xl font-black text-[#0A192F]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-slate-600">{item.copy}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* DivyaDrishti Platform Banner */}
        <Reveal
          reduceMotion={reduceMotion}
          className="mt-8 grid overflow-hidden rounded-3xl bg-[#0A192F] text-white shadow-xl lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="p-8 sm:p-12">
            <Eyebrow dark>Flagship Platform</Eyebrow>
            <h3 className="heading-on-dark mt-4 font-heading text-3xl font-black sm:text-4xl">
              DivyaDrishti AI 360
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">
              A unified operational intelligence layer connecting edge cameras, weight sensors, PLCs, documents, and enterprise ERPs into synchronized frontline workflows.
            </p>
            <Link
              href="/platform/divyadrishti-ai-360"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#00CBA7] px-5 py-2.5 text-xs font-extrabold text-[#071224] transition hover:bg-[#3EDE9F]"
            >
              <span>Explore Platform Architecture</span>
              <span>→</span>
            </Link>
          </div>
          <div className="canvas-grid m-3 flex min-h-64 items-center justify-center overflow-hidden rounded-2xl p-6 sm:p-8">
            <PlatformFlow reduceMotion={reduceMotion} />
          </div>
        </Reveal>
      </section>

      {/* Leadership Section */}
      <section id="leadership" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <Reveal reduceMotion={reduceMotion}>
            <Eyebrow>Leadership</Eyebrow>
            <h2 className="mt-3 font-heading text-3xl font-black sm:text-5xl">
              Meet the people building the system.
            </h2>
            <p className="mt-4 max-w-2xl text-slate-600">
              Passionate technologists, industrial innovators, and domain leaders with a mission to bring true artificial intelligence to physical industrial infrastructure.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {leaders.map((leader, index) => (
              <Reveal key={leader.name} reduceMotion={reduceMotion} delay={index * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-xl">
                  <div className="relative h-72 overflow-hidden bg-[#0A192F]">
                    <Image
                      src={leader.image}
                      alt={`${leader.name} — ${leader.role}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className={`object-cover ${leader.objectPos} transition duration-500 group-hover:scale-105`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/80 via-[#0A192F]/10 to-transparent" />
                    <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-[#0A192F]/75 px-2.5 py-1 font-mono text-[10px] font-bold text-[#00CBA7] backdrop-blur-md">
                      0{index + 1}
                    </span>
                    <div className="absolute bottom-4 left-5 right-5">
                      <h3 className="heading-on-dark font-heading text-xl font-black text-white">
                        {leader.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#00CBA7]">
                        {leader.role}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between bg-white p-6">
                    <p className="text-xs leading-6 text-slate-600">
                      {leader.copy}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 font-mono text-[10px] font-bold text-slate-400">
                      <span>RYM LEADERSHIP</span>
                      <span className="text-[#2563E8] transition group-hover:translate-x-0.5">
                        DIVYADRISHTI AI 360
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition & Trust */}
      <section className="relative overflow-hidden bg-[#071224] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,232,0.2),transparent_35%),radial-gradient(circle_at_85%_80%,rgba(0,203,167,0.14),transparent_30%)]" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <Reveal reduceMotion={reduceMotion}>
            <Eyebrow dark>Credibility & Validation</Eyebrow>
            <h2 className="heading-on-dark mt-3 font-heading text-3xl font-black sm:text-5xl">
              Recognition that validates the mission.
            </h2>
            <p className="mt-4 max-w-2xl text-slate-300">
              Endorsed by premier technology competitions, government bodies, and top-tier incubation ecosystems.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {recognitions.map((item) => (
              <Metric key={item.label} value={item.value} label={item.label} />
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { logo: "/tIDES.png", name: "TIDES IIT Roorkee", sub: "Incubated Venture" },
              { logo: "/IHUB.png", name: "i-Hub Ahmedabad", sub: "Innovation Ecosystem" },
              { logo: "/dPIIT.png", name: "DPIIT Startup India", sub: "Recognised Startup" },
              { logo: "/kpit.png", name: "KPIT Sparkle 2025", sub: "Gold Winner" },
            ].map((partner) => (
              <div
                key={partner.name}
                className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white p-1.5">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={48}
                    height={48}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-heading text-sm font-bold text-white">
                    {partner.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#00CBA7]">
                    {partner.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {[
              "TIDES IIT Roorkee",
              "i-Hub Ahmedabad",
              "DPIIT Startup India",
              "MSME / Udyam Registered",
              "KPIT Sparkle Gold 2025",
              "RIYC 2026 Top 30",
            ].map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-slate-300"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones & Journey */}
      <section id="milestones" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal reduceMotion={reduceMotion}>
          <Eyebrow>Journey</Eyebrow>
          <h2 className="mt-3 font-heading text-3xl font-black sm:text-5xl">
            Milestones & innovation timeline.
          </h2>
        </Reveal>

        <div className="relative mt-14">
          <div className="absolute bottom-0 left-[25px] top-0 w-px bg-slate-200 lg:left-0 lg:right-0 lg:top-7 lg:h-px lg:w-auto" />

          <div className="grid gap-8 lg:grid-cols-4">
            {milestones.map((item, index) => (
              <Reveal key={item.year} reduceMotion={reduceMotion} delay={index * 0.1}>
                <article className="relative pl-14 lg:pl-0 lg:pt-14">
                  <span className="absolute left-3 top-0 grid h-7 w-7 place-items-center rounded-full border-4 border-[#F7F9FC] bg-[#2563E8] lg:left-0 lg:top-3" />
                  <p className="font-heading text-3xl font-black text-[#2563E8]">
                    {item.year}
                  </p>
                  <h3 className="mt-3 font-heading text-lg font-black text-[#0A192F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.copy}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsroom & Insights Promo */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28 border-t border-slate-200">
        <Reveal reduceMotion={reduceMotion}>
          <Eyebrow>Newsroom & Research</Eyebrow>
          <h2 className="mt-3 font-heading text-3xl font-black sm:text-5xl">
            Explore insights, research & company news.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal reduceMotion={reduceMotion} className="relative overflow-hidden rounded-3xl lg:col-span-7">
            <Image
              src="/solutions/rail-yard-management.png"
              width={1536}
              height={1024}
              alt="Technology demonstration in industrial rail operations"
              className="h-full min-h-80 w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071224] via-[#071224]/40 to-transparent" />
            <div className="absolute bottom-0 p-8 text-white">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#00CBA7]">
                Field Demonstrations
              </p>
              <h3 className="mt-2 font-heading text-2xl font-black text-white">
                From Prototype to Operational Validation
              </h3>
              <p className="mt-2 max-w-md text-xs leading-5 text-slate-300">
                Witness live railyard scans, automated wagon OCR, and sub-2.4s weighbridge fraud prevention in real deployment sidings.
              </p>
              <Link
                href="/insights"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00CBA7] hover:underline"
              >
                <span>Read Full Technical Case Study</span>
                <span>→</span>
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:col-span-5">
            <Reveal reduceMotion={reduceMotion} className="rounded-3xl bg-[#2563E8] p-8 text-white shadow-md">
              <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-blue-200">
                Industry Impact
              </span>
              <p className="mt-2 font-heading text-5xl font-black text-white">
                50+
              </p>
              <h4 className="mt-2 font-heading text-xl font-bold text-white">
                Recognition Moments
              </h4>
              <p className="mt-2 text-xs leading-5 text-blue-100">
                National innovations awards, incubation milestones at TIDES IIT Roorkee, and industrial field proofs.
              </p>
            </Reveal>

            <Reveal reduceMotion={reduceMotion} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#2563E8]">
                Knowledge Base
              </p>
              <h4 className="mt-3 font-heading text-2xl font-black text-[#0A192F]">
                Follow the Next Chapter
              </h4>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                Read our engineering whitepapers, product announcements, and industrial AI implementation blueprints.
              </p>
              <Link
                href="/insights"
                className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-bold text-[#2563E8] hover:underline"
              >
                <span>Explore Insights & Newsroom</span>
                <span>→</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#2563E8] px-5 py-20 text-white sm:px-8 lg:py-24">
        <Reveal
          reduceMotion={reduceMotion}
          className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-blue-100">
              Your Operation · Our Next Challenge
            </p>
            <h2 className="heading-on-dark mt-3 max-w-3xl font-heading text-3xl font-black sm:text-5xl">
              Let&apos;s solve your operational challenge.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-blue-100">
              Start with a focused technical discussion around your site, camera infrastructure, and automation objectives.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#contact"
              className="rounded-full bg-[#071224] px-7 py-3.5 text-center text-sm font-extrabold text-white shadow-md transition hover:bg-black"
            >
              Discuss Your Use Case
            </Link>
            <Link
              href="/#contact"
              className="rounded-full border border-white/30 bg-white px-7 py-3.5 text-center text-sm font-extrabold text-[#0A192F] shadow-sm transition hover:bg-slate-100"
            >
              Book a Demo →
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Shared Footer */}
      <Footer />
    </main>
  );
}

function Reveal({ children, className = "", delay = 0, reduceMotion }) {
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, dark = false }) {
  return (
    <p
      className={`font-mono text-[10px] font-bold uppercase tracking-[0.22em] ${
        dark ? "text-[#00CBA7]" : "text-[#2563E8]"
      }`}
    >
      {children}
    </p>
  );
}

function Metric({ value, label }) {
  return (
    <div className="bg-[#071224] p-7 sm:p-8">
      <p className="font-heading text-4xl font-black text-white sm:text-5xl">
        {value}
      </p>
      <p className="mt-3 text-xs leading-5 text-slate-400">
        {label}
      </p>
    </div>
  );
}

function PlatformFlow({ reduceMotion }) {
  const flowTransition = (delay) => ({
    duration: 3.6,
    delay,
    repeat: Infinity,
    ease: "easeInOut",
  });

  return (
    <div
      className="relative h-64 w-full max-w-md"
      role="img"
      aria-label="Vision signals flow through DivyaDrishti AI 360 into connected data and operational action"
    >
      <div className="absolute left-1/2 top-[17%] h-[31%] w-px -translate-x-1/2 overflow-hidden bg-blue-200">
        <motion.span
          className="absolute inset-x-0 h-12 bg-gradient-to-b from-transparent via-[#2563E8] to-transparent"
          animate={reduceMotion ? false : { y: ["-100%", "540%"] }}
          transition={flowTransition(0)}
        />
      </div>
      <div className="absolute left-1/2 top-1/2 h-px w-[34%] origin-left rotate-[32deg] overflow-hidden bg-blue-200">
        <motion.span
          className="absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-[#00CBA7] to-transparent"
          animate={reduceMotion ? false : { x: ["-100%", "650%"] }}
          transition={flowTransition(1.15)}
        />
      </div>
      <div className="absolute left-1/2 top-1/2 h-px w-[34%] origin-left rotate-[148deg] overflow-hidden bg-blue-200">
        <motion.span
          className="absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-[#00CBA7] to-transparent"
          animate={reduceMotion ? false : { x: ["-100%", "650%"] }}
          transition={flowTransition(2.25)}
        />
      </div>

      <FlowNode
        label="Vision"
        detail="Perceive"
        className="left-1/2 top-0 -translate-x-1/2"
        delay={0}
        reduceMotion={reduceMotion}
      />
      <FlowNode
        label="Data"
        detail="Connect"
        className="bottom-2 right-0"
        delay={1.15}
        reduceMotion={reduceMotion}
      />
      <FlowNode
        label="Action"
        detail="Automate"
        className="bottom-2 left-0"
        delay={2.25}
        reduceMotion={reduceMotion}
      />

      <div className="absolute left-1/2 top-1/2 grid h-32 w-32 -translate-x-1/2 -translate-y-1/2 place-items-center sm:h-36 sm:w-36">
        <motion.div
          className="absolute inset-0 rounded-full border border-dashed border-[#2563E8]/45"
          animate={reduceMotion ? false : { rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-2 rounded-full bg-[#2563E8]/10"
          animate={
            reduceMotion
              ? false
              : { scale: [0.96, 1.06, 0.96], opacity: [0.45, 0.8, 0.45] }
          }
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative grid h-24 w-24 place-items-center rounded-full border border-blue-200 bg-white shadow-xl sm:h-28 sm:w-28">
          <div className="text-center">
            <span className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-[#2563E8]">
              Intelligence
            </span>
            <span className="mt-1 block font-heading text-xl font-black leading-none text-[#0A192F]">
              AI 360
            </span>
          </div>
        </div>
        <motion.span
          className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#00CBA7] shadow-[0_0_14px_rgba(0,203,167,0.9)]"
          animate={reduceMotion ? false : { rotate: 360 }}
          style={{ transformOrigin: "5px 64px" }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 font-mono text-[7px] font-bold uppercase tracking-[0.16em] text-slate-400 sm:text-[8px]">
        Signal → intelligence → outcome
      </div>
    </div>
  );
}

function FlowNode({ label, detail, className, delay, reduceMotion }) {
  return (
    <motion.div
      className={`absolute z-10 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-center shadow-md ${className}`}
      animate={
        reduceMotion
          ? false
          : { y: [0, -3, 0], borderColor: ["#bfdbfe", "#2563e8", "#bfdbfe"] }
      }
      transition={{ duration: 3.6, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <span className="block font-heading text-xs font-black text-[#0A192F]">
        {label}
      </span>
      <span className="mt-0.5 block font-mono text-[7px] font-bold uppercase tracking-wider text-[#2563E8]">
        {detail}
      </span>
    </motion.div>
  );
}
