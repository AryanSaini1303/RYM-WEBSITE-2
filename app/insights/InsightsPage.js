"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const categories = [
  "All Insights",
  "Technical Deep Dives",
  "Awards & Recognition",
  "Field Case Studies",
  "Operational Research",
];

const insightCards = [
  {
    category: "Technical Deep Dives",
    title: "Sub-Second Edge Vision: High-Throughput Inference on Industrial Rail Sidings",
    excerpt: "How quantized neural vision models run deterministic inference on harsh trackside edges without cloud roundtrips.",
    image: "/insights/technical.png",
    href: "/solutions/rail-yard-management",
  },
  {
    category: "Field Case Studies",
    title: "Weighbridge Fraud Prevention: Automated Dual-Angle Wheel-Boundary Validation",
    excerpt: "Eliminating axle misplacement, off-deck overhangs, and e-Waybill discrepancies in under 2.4 seconds.",
    image: "/solutions/weighbridge-ai.png",
    href: "/solutions/weighbridge-ai",
  },
  {
    category: "Awards & Recognition",
    title: "KPIT Sparkle 2025: RYM Grenergy Wins Gold Award for Deep-Tech Innovation",
    excerpt: "Recognized nationwide for physical AI breakthroughs connecting legacy industrial cameras to enterprise workflows.",
    image: "/insights/recognition.png",
    href: "/company#milestones",
  },
  {
    category: "Field Case Studies",
    title: "Automated Wagon Recognition: Transcribing 58 Wagons in Under 2 Minutes",
    excerpt: "Trackside optical scanning coupled with FOIS integration to control demurrage penalties and improve yard dwell times.",
    image: "/solutions/yardwise.png",
    href: "/solutions/rail-yard-management",
  },
  {
    category: "Awards & Recognition",
    title: "Rajasthan International Youth Conclave: Selected in Top 30 Youth Startups",
    excerpt: "Celebrated in Jaipur for scalable physical intelligence, sovereign deep tech, and industrial job creation.",
    image: "/insights/events.png",
    href: "/company#milestones",
  },
  {
    category: "Operational Research",
    title: "YardWise Spatial Operations: Eliminating Container Re-Handling in MMLPs & ICDs",
    excerpt: "Unifying reach stacker telemetry, gate OCR, and 3D digital twins to streamline multimodal freight logistics.",
    image: "/solutions/yardwise.png",
    href: "/solutions/yardwise",
  },
];

const explainers = [
  "Understanding DivyaDrishti AI 360: A Unified Intelligence Layer",
  "How Computer Vision Supports Industrial Safety",
  "How AI-Assisted Weighbridge Validation Works",
  "Understanding Intelligent Document Processing with Intellexa AI",
  "The Role of Digital Twins in YardWise Spatial Operations",
  "Connecting ERP, SCADA and IoT Through Enterprise Physical AI",
  "Cloud, On-Premises, Hybrid and Edge Deployment Models",
  "Understanding AI-Powered Business Analytics & SLA Oversight",
];

const caseStudies = [
  {
    title: "Mining Weighbridge Validation",
    copy: "Dual-angle vehicle identification, axle positioning and transaction correlation in under 2.4s.",
    image: "/solutions/weighbridge-ai.png",
    href: "/solutions/weighbridge-ai",
  },
  {
    title: "Rail Freight & Yard Management",
    copy: "Automated line-scan wagon OCR, rake arrival visibility and FOIS siding handoff.",
    image: "/solutions/rail-yard-management.png",
    href: "/solutions/rail-yard-management",
  },
  {
    title: "Intellexa Document Intelligence",
    copy: "Audit-proof, citation-linked semantic search across 5,000+ page industrial engineering archives.",
    image: "/solutions/intellexa-ai.png",
    href: "/solutions/intellexa-ai",
  },
];

export default function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState("All Insights");
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const visibleCards = useMemo(() => {
    if (activeCategory === "All Insights") return insightCards;
    return insightCards.filter((card) => card.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="min-h-screen bg-[#F7F9FC] text-[#0A192F]">
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-[#00CBA7]"
      />

      {/* Shared Navigation */}
      <Navbar />

      {/* 01. Hero Section */}
      <section className="relative min-h-[75vh] overflow-hidden bg-[#071224] text-white">
        <Image
          src="/insights/hero.png"
          alt="Industrial intelligence specialists observing connected operations"
          fill
          priority
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071224] via-[#071224]/85 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(0,203,167,0.18),transparent_35%)]" />

        <div className="relative mx-auto flex min-h-[75vh] max-w-7xl items-center px-5 py-24 sm:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00CBA7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00CBA7]" />
              Insights & Updates
            </div>

            <h1 className="heading-on-dark mt-6 font-heading text-4xl font-black leading-[1.04] sm:text-5xl lg:text-7xl">
              Perspectives on the future of industrial intelligence.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Explore news, technology developments, engineering whitepapers, and real-world deployment field notes on AI-powered industrial intelligence and enterprise automation.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#featured"
                className="rounded-full bg-[#00CBA7] px-7 py-3.5 text-center text-sm font-extrabold text-[#071224] shadow-md transition hover:bg-[#3EDE9F]"
              >
                Explore Latest Insights →
              </a>
              <Link
                href="/contact"
                className="rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-center text-sm font-extrabold text-white backdrop-blur transition hover:bg-white/10"
              >
                Consult Solutions Architect
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 02. Featured Insight */}
      <section id="featured" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28">
        <Reveal reduceMotion={reduceMotion}>
          <Eyebrow>01 · Featured Insight</Eyebrow>
          <h2 className="mt-3 font-heading text-3xl font-black sm:text-5xl text-[#0A192F]">
            Latest perspectives & developments.
          </h2>
        </Reveal>

        <Reveal
          reduceMotion={reduceMotion}
          className="mt-12 grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/50 lg:grid-cols-[1.15fr_0.85fr]"
        >
          <div className="relative min-h-80 overflow-hidden">
            <Image
              src="/insights/featured.png"
              alt="Industrial analyst and plant engineer reviewing an automated process"
              fill
              className="object-cover transition duration-700 hover:scale-[1.02]"
            />
          </div>

          <div className="flex flex-col justify-center p-8 sm:p-12">
            <span className="w-fit rounded-full bg-blue-50 px-3.5 py-1.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#2563E8]">
              Industrial Intelligence Whitepaper
            </span>

            <h3 className="mt-5 font-heading text-2xl font-black leading-tight sm:text-3xl text-[#0A192F]">
              Why connected operations need a unified intelligence layer.
            </h3>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              AI creates measurable frontline value when cameras, load-cells, documents, and enterprise workflows are interpreted inside the same operational context—rather than trapped in isolated silos.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <Link
                href="/platform/divyadrishti-ai-360"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A192F] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#2563E8]"
              >
                <span>Read Full Whitepaper</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 03. Explore Insights Grid with Category Filter */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <Reveal reduceMotion={reduceMotion}>
            <Eyebrow>02 · Explore Our Insights</Eyebrow>
            <h2 className="mt-3 font-heading text-3xl font-black sm:text-4xl text-[#0A192F]">
              Research, Case Studies & Milestones
            </h2>

            {/* Filter buttons */}
            <div className="mt-8 flex flex-wrap gap-2.5" role="group" aria-label="Filter insights by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2.5 font-mono text-xs font-bold transition-all duration-150 ${
                    activeCategory === category
                      ? "bg-[#0A192F] text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-[#2563E8]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleCards.map((card) => (
              <article
                key={card.title}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-[#F7F9FC] transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="p-6">
                    <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#2563E8]">
                      {card.category}
                    </p>

                    <h3 className="mt-3 font-heading text-lg font-black leading-snug text-[#0A192F] transition group-hover:text-[#2563E8]">
                      {card.title}
                    </h3>

                    <p className="mt-3 text-xs leading-5 text-slate-600">
                      {card.excerpt}
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-100 px-6 py-4">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#0A192F] group-hover:text-[#2563E8] hover:underline"
                  >
                    <span>Read More</span>
                    <span>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Latest News & Recognitions */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal reduceMotion={reduceMotion}>
          <Eyebrow>03 · Latest News</Eyebrow>
          <h2 className="mt-3 font-heading text-3xl font-black sm:text-5xl text-[#0A192F]">
            Announcements, achievements and collaborations.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal reduceMotion={reduceMotion} className="relative min-h-[440px] overflow-hidden rounded-3xl bg-[#071224] shadow-lg">
            <Image
              src="/insights/recognition.png"
              alt="KPIT Sparkle Gold Award Trophy"
              fill
              className="object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071224] via-[#071224]/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#00CBA7]">
                National Awards & Recognition
              </span>
              <h3 className="heading-on-dark mt-2 font-heading text-3xl font-black text-white">
                KPIT Sparkle 2025 · Gold Award Winner
              </h3>
              <p className="mt-3 text-xs leading-5 text-slate-300 max-w-md">
                Recognized from over 1,000 deep-tech entries nationwide for breakthrough physical AI and modular camera integration.
              </p>
              <Link
                href="/company#milestones"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#00CBA7] px-6 py-2.5 text-xs font-extrabold text-[#071224] transition hover:bg-[#3EDE9F]"
              >
                <span>Read Story</span>
                <span>→</span>
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-4">
            {[
              {
                title: "Rajasthan International Youth Conclave",
                copy: "Honored among the Top 30 Youth Startups in India for real-world automation.",
                href: "/company#milestones",
              },
              {
                title: "TIDES IIT Roorkee Incubation",
                copy: "Deep-tech research, high-performance GPU testbeds, and academic rigor.",
                href: "/company",
              },
              {
                title: "DPIIT Recognized & MSME Certified",
                copy: "Official recognition supporting sovereign, secure, Made-in-India industrial AI.",
                href: "/company#milestones",
              },
            ].map((item, i) => (
              <Reveal key={item.title} reduceMotion={reduceMotion} delay={i * 0.08}>
                <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200">
                  <span className="font-mono text-[10px] font-black text-[#2563E8]">
                    0{i + 1}
                  </span>
                  <h4 className="mt-3 font-heading text-lg font-black text-[#0A192F]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600">
                    {item.copy}
                  </p>
                  <Link
                    href={item.href}
                    className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-bold text-[#2563E8] hover:underline"
                  >
                    <span>Read Details</span>
                    <span>→</span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Events & Technology Demonstrations */}
      <section className="bg-[#0A192F] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-28">
          <Reveal reduceMotion={reduceMotion} className="relative overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="/insights/events.png"
              width={1536}
              height={1024}
              alt="Live industrial technology demonstration in rail yard"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
          </Reveal>

          <Reveal reduceMotion={reduceMotion}>
            <Eyebrow dark>04 · Events & Trials</Eyebrow>
            <h2 className="heading-on-dark mt-3 font-heading text-3xl font-black sm:text-5xl">
              Industry engagements & events.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Technology exhibitions, innovation summits, and live industrial trials create a direct bridge between engineering proofs and frontline operational realities.
            </p>

            <div className="mt-8 grid gap-3">
              {[
                "KPIT Sparkle 2025 — Gold Trophy Showcase",
                "Rajasthan International Youth Conclave 2026",
                "Live Rail Siding Line-Scan Demonstrations",
                "Weighbridge Fraud Prevention Industrial Pilots",
              ].map((item, i) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-xs font-bold text-white transition hover:bg-white/10"
                >
                  <span>
                    <span className="mr-3 font-mono text-[9px] text-[#00CBA7]">
                      0{i + 1}
                    </span>
                    {item}
                  </span>
                  <span className="text-[#00CBA7]">✓</span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-[#00CBA7] px-7 py-3 text-xs font-extrabold text-[#071224] shadow-sm transition hover:bg-[#3EDE9F]"
            >
              Request a Technology Demo →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 06. Technical Explainers */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
          <Reveal reduceMotion={reduceMotion}>
            <div className="sticky top-28">
              <Eyebrow>05 · Technical Explainers</Eyebrow>
              <h2 className="mt-3 font-heading text-3xl font-black sm:text-4xl text-[#0A192F]">
                Understanding industrial intelligence.
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Foundational architecture breakdowns explaining how sensors, edge inference, and business logic converge.
              </p>
              <div className="relative mt-8 overflow-hidden rounded-3xl border border-slate-200 shadow-md">
                <Image
                  src="/insights/technical.png"
                  width={1536}
                  height={1024}
                  alt="Industrial edge computer, camera and sensor configuration"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {explainers.map((title, i) => (
              <Reveal key={title} reduceMotion={reduceMotion} delay={(i % 3) * 0.04}>
                <div className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-5">
                  <span className="font-mono text-xs font-black text-[#2563E8]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h4 className="font-heading text-base font-black text-[#0A192F] transition group-hover:text-[#2563E8]">
                    {title}
                  </h4>
                  <Link
                    href="/contact"
                    className="font-mono text-xs font-bold text-slate-400 group-hover:text-[#2563E8] transition"
                  >
                    Learn More →
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07. Case Study Articles */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal reduceMotion={reduceMotion}>
          <Eyebrow>06 · Case Study Highlights</Eyebrow>
          <h2 className="mt-3 max-w-3xl font-heading text-3xl font-black sm:text-5xl text-[#0A192F]">
            Intelligence in real-world operations.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {caseStudies.map((item) => (
            <Reveal key={item.title} reduceMotion={reduceMotion}>
              <Link
                href={item.href}
                className="group flex flex-col justify-between h-full overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
              >
                <div>
                  <div className="overflow-hidden bg-slate-100">
                    <Image
                      src={item.image}
                      width={1536}
                      height={1024}
                      alt={item.title}
                      className="h-52 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#2563E8]">
                      Operational Deployment
                    </p>
                    <h3 className="mt-3 font-heading text-lg font-black text-[#0A192F] transition group-hover:text-[#2563E8]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-slate-600">
                      {item.copy}
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-100 px-6 py-4">
                  <span className="font-mono text-xs font-bold text-[#0A192F] group-hover:text-[#2563E8]">
                    Explore Case Study →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 08. Closing CTA */}
      <section className="bg-[#2563E8] px-5 py-20 text-white sm:px-8 lg:py-24">
        <Reveal
          reduceMotion={reduceMotion}
          className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-blue-100">
              From Insight to Implementation
            </p>
            <h2 className="heading-on-dark mt-3 max-w-3xl font-heading text-3xl font-black sm:text-5xl text-white">
              Turn technology insights into operational action.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-blue-100">
              Discover how DivyaDrishti AI 360 and our modular industrial intelligence solutions address your operational bottlenecks.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-full bg-[#071224] px-7 py-3.5 text-center text-sm font-extrabold text-white shadow-md transition hover:bg-black"
            >
              Discuss Your Use Case
            </Link>
            <Link
              href="/contact"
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
