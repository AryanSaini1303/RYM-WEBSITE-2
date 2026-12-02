"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollSteps, { useScrollSteps } from "../components/ScrollSteps";

const heroStats = [
  { value: "6", label: "Platform layers" },
  { value: "7", label: "System types" },
  { value: "8", label: "Modular solutions" },
  { value: "3", label: "Ways to deploy" },
];

const sectionLinks = [
  { id: "overview", label: "Architecture" },
  { id: "systems", label: "Connected systems" },
  { id: "solutions", label: "Solutions" },
  { id: "deployment", label: "Deployment" },
];

const layers = [
  {
    title: "Perception",
    verb: "Capture",
    heading: "Capture what happens on site.",
    description: "Cameras, sensors and machines record activity as it happens.",
    items: ["CCTV and video", "Sensors and machine signals", "GPS and telematics"],
    image: "/solutions/computer-vision-workflow/01-capture.webp",
    alt: "An industrial camera looking over a warehouse entrance",
  },
  {
    title: "Data & Integration",
    verb: "Connect",
    heading: "Connect your records.",
    description: "Link site data with the business systems you already use.",
    items: ["ERP and CRM", "SCADA and IoT platforms", "APIs and approved FOIS access"],
    image: "/solutions/integration-workflow/02-connect.webp",
    alt: "An engineer checking an industrial gateway and network connections",
  },
  {
    title: "Intelligence",
    verb: "Understand",
    heading: "Make sense of events, documents and trends.",
    description: "AI reads video, documents and data to find what matters.",
    items: ["Video and image analysis", "Document reading (OCR)", "Unusual-pattern alerts and analytics"],
    image: "/solutions/analyst-workflow/04-explain.webp",
    alt: "An analyst reviewing a trend and highlighted deviation",
  },
  {
    title: "Workflow & Action",
    verb: "Act",
    heading: "Send each event to the right person.",
    description: "Set rules that turn events into alerts, reviews or approvals.",
    items: ["Alerts and escalations", "Approvals and task assignment", "Automated workflows"],
    image: "/solutions/integration-workflow/03-configure.webp",
    alt: "An engineer configuring rules alongside an industrial camera feed",
  },
  {
    title: "Command & Visibility",
    verb: "See",
    heading: "One shared view for every team.",
    description: "Events, assets and records in views built for each role.",
    items: ["Role-based dashboards", "Maps and asset views", "Reports and audit trails"],
    image: "/solutions/mmlp-workflow/06-review.webp",
    alt: "A supervisor reviewing a spatial operations map and an event marker",
  },
  {
    title: "Deployment & Governance",
    verb: "Control",
    heading: "Run it on your terms.",
    description: "Choose where it runs and who can access it.",
    items: ["Cloud, on-premises, hybrid or edge", "Access control", "Deployment monitoring"],
    image: "/solutions/integration-workflow/05-deploy.webp",
    alt: "An edge server installed alongside industrial equipment",
  },
];

const siteSystems = [
  { name: "CCTV & cameras", desc: "IP, analog and thermal video", tag: "RTSP / ONVIF" },
  { name: "Sensors & IoT", desc: "Environment and condition sensors", tag: "MQTT / Modbus" },
  { name: "GPS & telematics", desc: "Vehicle and asset location", tag: "Live Telemetry" },
  { name: "SCADA & machine signals", desc: "PLCs, alarms and machine data", tag: "OPC-UA / PLC" },
];

const businessSystems = [
  { name: "ERP & CRM", desc: "SAP, Oracle, billing and customers", tag: "REST / RFC" },
  { name: "FOIS & logistics", desc: "Rail freight, gate OCR and terminal systems", tag: "FOIS / TOS" },
  { name: "Documents & records", desc: "Manuals, permits and e-way bills", tag: "OCR / Semantic" },
];

const solutions = [
  {
    num: "01",
    name: "Computer Vision & Video Analytics",
    slug: "computer-vision",
    category: "Industrial vision",
    image: "/solutions/computer-vision.png",
    line: "Spot safety risks and site events from your cameras.",
  },
  {
    num: "02",
    name: "Weighbridge AI",
    slug: "weighbridge-ai",
    category: "Weighment validation",
    image: "/solutions/weighbridge-ai-hero.jpg",
    line: "Check every weighment and flag mismatches.",
  },
  {
    num: "03",
    name: "Rail Yard Management",
    slug: "rail-yard-management",
    category: "Rail logistics",
    image: "/solutions/rail-yard-hero-v2.webp",
    line: "Track wagons and rakes across the yard.",
  },
  {
    num: "04",
    name: "YardWise",
    slug: "yardwise",
    category: "Yard & warehouse operations",
    image: "/solutions/yardwise-hero.jpg",
    line: "See assets, containers and space in one view.",
  },
  {
    num: "05",
    name: "Intellexa AI",
    slug: "intellexa-ai",
    category: "Document intelligence",
    image: "/solutions/intellexa-ai-hero.jpg",
    line: "Find answers in manuals, contracts and records.",
  },
  {
    num: "06",
    name: "Intelligent SLA / AI Business Analyst",
    slug: "intelligent-analyst",
    category: "Operational analytics",
    image: "/solutions/intelligent-analyst.png",
    line: "Spot KPI and SLA gaps, and see why.",
    objectPos: "object-top",
  },
  {
    num: "07",
    name: "MMLP & Spatial Operations",
    slug: "mmlp-spatial-operations",
    category: "Multimodal logistics",
    image: "/solutions/mmlp-spatial-operations.png",
    line: "Run gates, stacks and equipment from one park view.",
  },
  {
    num: "08",
    name: "Platform & Integration Services",
    slug: "platform-integration-services",
    category: "System integration",
    image: "/solutions/platform-integration-hero.jpg",
    line: "Connect legacy SCADA, PLCs, and ERP pipelines.",
  },
];

const deployments = [
  {
    title: "Cloud / SaaS",
    badge: "Managed Cloud",
    fit: "Sites with standard internet access.",
    image: "/platform/cloud-saas.webp",
    alt: "Enterprise cloud infrastructure and telemetry servers",
    points: ["We manage the infrastructure", "Automatic updates", "Standard enterprise connections"],
  },
  {
    title: "On-premises",
    badge: "Air-Gapped Ready",
    fit: "Strict data, security or offline rules.",
    image: "/solutions/platform-integration-hero.jpg",
    alt: "On-premise industrial edge integration cabinet",
    points: ["Data stays on your site", "Can run fully offline (air-gapped)", "Keeps working on its own"],
  },
  {
    title: "Hybrid / Edge",
    badge: "Sub-100ms Inference",
    fit: "Camera-heavy sites that need fast response.",
    image: "/solutions/integration-workflow/05-deploy.webp",
    alt: "Ruggedized edge compute unit installed on site",
    points: ["Fast processing near the cameras", "Uses less bandwidth", "Syncs with the cloud when needed"],
  },
];

const implementation = [
  {
    title: "Integration",
    subtitle: "Connect existing infrastructure without disruption",
    items: ["Enterprise APIs", "ERP & CRM", "SCADA & IoT", "Custom AI models", "Dashboards", "Workflows"],
  },
  {
    title: "Governance",
    subtitle: "Built-in operational security and traceability",
    items: ["Role-based access", "Access control", "Audit trails", "Deployment monitoring"],
  },
];

const sectionIds = sectionLinks.map((item) => item.id);

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

export default function PlatformPage() {
  const [activeLayer, setActiveLayer, layerTrack] = useScrollSteps(layers.length);
  const reduceMotion = useReducedMotion();
  const activeSection = useActiveSection(sectionIds);

  const layer = layers[activeLayer];
  const nextLayer = layers[(activeLayer + 1) % layers.length];

  return (
    <main className="min-h-screen bg-[#F7F9FC] text-[#0A192F]">
      <Navbar />

      {/* 1. Modern Dark Architectural Hero */}
      <section className="relative overflow-hidden bg-[#071224] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,232,0.22),transparent_40%),radial-gradient(circle_at_85%_75%,rgba(0,203,167,0.16),transparent_42%)]"
        />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-24">
          {/* Left Editorial Column */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00CBA7]/30 bg-[#00CBA7]/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#00CBA7]">
              <span className="relative flex h-2 w-2">
                {!reduceMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00CBA7] opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00CBA7]" />
              </span>
              <span>DivyaDrishti AI 360</span>
            </div>

            <h1 className="heading-on-dark mt-6 font-heading text-4xl font-black leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              One AI platform for{" "}
              <span className="block bg-gradient-to-r from-[#2563E8] to-[#00CBA7] bg-clip-text text-transparent">
                connected operations.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Connect cameras, site systems and business data. Turn what happens on site into work your teams can act on.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#overview"
                className="inline-flex items-center gap-2 rounded-full bg-[#00CBA7] px-6 py-3.5 text-xs font-extrabold text-[#071224] shadow-lg shadow-[#00CBA7]/20 transition hover:bg-[#3EDE9F] sm:text-sm"
              >
                <span>Explore the architecture</span>
                <span>→</span>
              </a>
              <Link
                href="/contact"
                className="rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-xs font-extrabold text-white backdrop-blur transition hover:bg-white/10 sm:text-sm"
              >
                Book a demo
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
              {heroStats.map((item) => (
                <div key={item.label}>
                  <dd className="font-heading text-2xl font-black text-white sm:text-3xl">
                    {item.value}
                  </dd>
                  <dt className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {item.label}
                  </dt>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right Cinemascope Command Center Preview */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0A192F] shadow-2xl shadow-black/40">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/platform-hero-v2.jpg"
                  alt="Industrial AI command center overlooking rail yards, weighbridge gates, and manufacturing"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071224]/85 via-transparent to-[#071224]/25" />

                {!reduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ y: ["-20%", "420%"] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
                    className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[#00CBA7]/20 to-transparent"
                  >
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-[#00CBA7] to-transparent shadow-[0_0_12px_rgba(0,203,167,0.9)]" />
                  </motion.div>
                )}

                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#071224]/80 px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-[#00CBA7] backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00CBA7]" />
                    <span>Unified Operations Layer</span>
                  </span>
                  <span className="rounded-full border border-white/15 bg-[#071224]/80 px-3 py-1 font-mono text-[9px] font-bold text-white backdrop-blur-md">
                    ON-PREM · HYBRID · CLOUD
                  </span>
                </div>

                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 bg-[#071224]/85 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#00CBA7]">
                      Illustrative Operations Centre
                    </p>
                    <p className="text-xs font-bold text-white">
                      Site data · Operational workflows · Live evidence
                    </p>
                  </div>
                  <span className="rounded-full bg-[#2563E8]/25 px-3 py-1 font-mono text-[10px] font-bold text-blue-200">
                    01 – 06 LAYERS
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Sticky Section Subnav */}
      <nav
        className="sticky top-[72px] z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl"
        aria-label="Platform sections"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2.5 sm:px-8">
          <span className="hidden font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8] md:inline">
            DivyaDrishti AI 360
          </span>
          <div className="flex flex-1 items-center gap-1 overflow-x-auto sm:justify-center">
            {sectionLinks.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isCurrent ? "true" : undefined}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    isCurrent
                      ? "bg-[#0A192F] text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-[#2563E8]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <Link
            href="/contact"
            className="hidden shrink-0 rounded-full bg-[#2563E8] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#1D4ED8] sm:inline-flex"
          >
            Book a demo
          </Link>
        </div>
      </nav>

      {/* 3. Platform Architecture (6 Interactive Layers) */}
      <section id="overview" className="scroll-mt-32 mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
              Platform architecture
            </p>
            <h2 className="mt-3 font-heading text-4xl font-black leading-tight sm:text-5xl">
              From site activity to action.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600 lg:justify-self-end lg:text-base">
            Six layers that take you from capturing data to acting on it, safely.
          </p>
        </div>

        <div className="mt-12">
          <ScrollSteps track={layerTrack} count={layers.length} topOffset="8.25rem">
            <div className="overflow-hidden rounded-3xl border border-slate-800 bg-[#071224] text-white shadow-2xl shadow-slate-300/40">
              <div className="grid lg:grid-cols-12">
            {/* Left Layer Selector */}
            <ol
              className="grid grid-cols-2 gap-2 border-b border-white/10 bg-[#0A192F] p-4 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1 lg:border-b-0 lg:border-r lg:p-5"
              aria-label="Platform architecture layers"
            >
              {layers.map((item, index) => {
                const isActive = activeLayer === index;
                return (
                  <li key={item.title}>
                    <button
                      type="button"
                      aria-pressed={isActive}
                      aria-controls="platform-layer"
                      onClick={() => setActiveLayer(index)}
                      className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition ${
                        isActive
                          ? "border-[#00CBA7]/60 bg-white/10 shadow-sm"
                          : "border-transparent bg-white/[0.03] hover:bg-white/[0.07]"
                      }`}
                    >
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl font-mono text-xs font-bold transition ${
                          isActive
                            ? "bg-[#00CBA7] text-[#071224]"
                            : "border border-white/15 bg-[#071224] text-slate-400"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">
                        <strong className="block truncate text-xs font-bold text-white sm:text-sm">
                          {item.title}
                        </strong>
                        <small
                          className={`block font-mono text-[9px] uppercase tracking-wider ${
                            isActive ? "text-[#00CBA7]" : "text-slate-400"
                          }`}
                        >
                          {item.verb}
                        </small>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Right Layer Visual + Details */}
            <div id="platform-layer" className="grid lg:col-span-8 lg:grid-cols-12">
              <figure className="relative min-h-64 overflow-hidden bg-[#0A192F] lg:col-span-6 lg:min-h-[420px]">
                <Image
                  key={layer.image}
                  src={layer.image}
                  alt={layer.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover transition duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071224]/85 via-transparent to-[#071224]/25" />
                <span className="absolute left-4 top-4 rounded-full bg-[#00CBA7] px-3 py-1 font-mono text-[10px] font-extrabold text-[#071224]">
                  Layer {String(activeLayer + 1).padStart(2, "0")} / 06
                </span>
                <figcaption className="absolute bottom-4 left-4 rounded-lg border border-white/15 bg-[#071224]/85 px-3 py-1.5 font-mono text-[10px] text-slate-200 backdrop-blur-md">
                  Illustrative layer view
                </figcaption>
              </figure>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6" aria-live="polite">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00CBA7]">
                    {layer.verb} · {layer.title}
                  </p>
                  <h3 className="heading-on-dark mt-3 font-heading text-2xl font-black text-white sm:text-3xl">
                    {layer.heading}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {layer.description}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {layer.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-slate-100 sm:text-sm"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00CBA7]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveLayer((activeLayer + 1) % layers.length)}
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold text-[#00CBA7] transition hover:border-[#00CBA7] hover:bg-[#00CBA7]/10"
                >
                  <span>
                    {activeLayer === layers.length - 1 ? "Back to" : "Next:"} {nextLayer.title}
                  </span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
          </ScrollSteps>
        </div>
      </section>

      {/* 4. Connected Systems Topology */}
      <section id="systems" className="scroll-mt-32 border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
                Connected systems
              </p>
              <h2 className="mt-3 font-heading text-4xl font-black leading-tight sm:text-5xl">
                Works with what you already have.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-600 lg:justify-self-end lg:text-base">
              Connect site equipment and business software through approved interfaces.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
            {/* On Site */}
            <div className="space-y-3">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
                On site
              </p>
              {siteSystems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F7F9FC] p-4 transition hover:border-blue-300 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <h3 className="font-heading text-base font-black text-[#0A192F]">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">{item.desc}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 font-mono text-[9px] font-bold text-[#2563E8]">
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>

            {/* Center Core Node */}
            <div className="relative mx-auto flex w-full max-w-xs flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-800 bg-[#071224] p-8 text-center text-white shadow-xl lg:w-64">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(0,203,167,0.22),transparent_65%)]"
              />
              <div className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-[#2563E8] to-[#00CBA7] shadow-lg shadow-blue-500/25">
                <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <p className="relative mt-4 font-heading text-xl font-black text-white">
                DivyaDrishti AI 360
              </p>
              <p className="relative mt-2 text-xs leading-5 text-slate-300">
                One view across site and business data.
              </p>
              <span className="relative mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#00CBA7]/30 bg-[#00CBA7]/10 px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-[#00CBA7]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00CBA7]" />
                Bidirectional Sync
              </span>
            </div>

            {/* Business Systems */}
            <div className="space-y-3">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#047857]">
                Business systems
              </p>
              {businessSystems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F7F9FC] p-4 transition hover:border-emerald-300 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <h3 className="font-heading text-base font-black text-[#0A192F]">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">{item.desc}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[9px] font-bold text-[#047857]">
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              href="/solutions/platform-integration-services"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-xs font-extrabold text-[#0A192F] shadow-sm transition hover:border-[#2563E8] hover:text-[#2563E8]"
            >
              <span>Explore integration services</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Modular Solutions (All 8 Modules with Full-Clarity Images) */}
      <section id="solutions" className="scroll-mt-32 mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
              Modular solutions
            </p>
            <h2 className="mt-3 font-heading text-4xl font-black leading-tight sm:text-5xl">
              Start with one problem. Add more later.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600 lg:justify-self-end lg:text-base">
            Pick the solution that fits your use case, then add modules as you grow.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((item) => (
            <Link
              key={item.slug}
              href={`/solutions/${item.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
            >
              <div className="relative h-44 overflow-hidden bg-[#0A192F]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className={`object-cover ${item.objectPos || "object-center"} transition duration-500 group-hover:scale-105`}
                />
                <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-[#071224]/80 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#00CBA7] backdrop-blur-md">
                  {item.num}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#2563E8]">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-black leading-snug text-[#0A192F] transition group-hover:text-[#2563E8]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-slate-600">{item.line}</p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-bold text-[#0A192F] transition group-hover:text-[#2563E8]">
                  <span>Explore</span>
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Deployment & Governance (With Dedicated Hardware/Cloud Imagery) */}
      <section id="deployment" className="scroll-mt-32 bg-[#071224] text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00CBA7]">
                Deployment &amp; governance
              </p>
              <h2 className="heading-on-dark mt-3 font-heading text-4xl font-black leading-tight sm:text-5xl">
                Run it where it fits.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-300 lg:justify-self-end lg:text-base">
              Choose based on your connectivity, data rules and speed needs.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {deployments.map((item) => (
              <article
                key={item.title}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:border-[#00CBA7]/50"
              >
                <div className="relative h-48 overflow-hidden bg-[#0A192F]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071224] via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#071224]/85 px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-[#00CBA7] backdrop-blur-md">
                    {item.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="heading-on-dark font-heading text-2xl font-black text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-slate-300">
                    <span className="mr-1.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#00CBA7]">
                      Best for:
                    </span>
                    {item.fit}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs font-medium text-slate-200">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00CBA7]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Implementation + Closing CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
              Implementation
            </p>
            <h2 className="mt-3 font-heading text-4xl font-black leading-tight sm:text-5xl">
              Plan connections and controls together.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600 lg:justify-self-end lg:text-base">
            Agree on data links, access rules and workflows before go-live.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {implementation.map((group) => (
            <article
              key={group.title}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8"
            >
              <h3 className="font-heading text-2xl font-black text-[#0A192F]">
                {group.title}
              </h3>
              <p className="mt-1.5 text-xs text-slate-500">{group.subtitle}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F7F9FC] px-3.5 py-2 text-xs font-semibold text-[#0A192F]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00CBA7]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Closing CTA Card */}
        <div className="relative mt-14 flex flex-col gap-8 overflow-hidden rounded-[2rem] bg-[#071224] p-8 text-white shadow-2xl shadow-slate-300/40 sm:p-12 lg:flex-row lg:items-center lg:justify-between lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_20%,rgba(0,203,167,0.18),transparent_42%),radial-gradient(circle_at_10%_90%,rgba(37,99,232,0.22),transparent_45%)]"
          />
          <div className="relative max-w-2xl">
            <h2 className="heading-on-dark font-heading text-3xl font-black leading-tight text-white sm:text-4xl">
              What would you like to connect?
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
              Bring your site layout, current systems or first use case. We&apos;ll plan it with you.
            </p>
          </div>
          <Link
            href="/contact"
            className="relative inline-flex w-fit items-center gap-2 rounded-full bg-[#00CBA7] px-7 py-3.5 text-sm font-extrabold text-[#071224] shadow-lg transition hover:bg-[#3EDE9F]"
          >
            <span>Discuss your use case</span>
            <span>→</span>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
