"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Reveal from "../components/ScrollReveal";
import styles from "./IndustriesPage.module.css";

const industries = [
  {
    id: "mining",
    name: "Mining & Minerals",
    tagline: "Weighment integrity, haulage, and compliance",
    summary:
      "AI-assisted weighbridge validation, mineral & vehicle identification, and site safety monitoring across high-volume mining and checkpost operations.",
    challenges: [
      "Vehicle identification and irregular weighbridge positioning",
      "Weight and transaction correlation with Rawanna / permit workflows",
      "Mineral identification and restricted-zone safety compliance",
    ],
    modules: [
      { label: "Weighbridge AI", href: "/solutions/weighbridge-ai" },
      {
        label: "Computer Vision & Video Analytics",
        href: "/solutions/computer-vision",
      },
      {
        label: "Platform & Integration",
        href: "/solutions/platform-integration-services",
      },
    ],
    deployment: "Edge / Hybrid & On-Premises · Mining & CSM Software APIs",
    automation:
      "Match vehicle identity and weight readings to permit records, and flag unusual positioning for operator review.",
    image: "/industries/mining-checkpost.webp",
    imageAlt:
      "Illustration of a tipper at a quarry weighbridge with a gatehouse and mounted camera",
    primaryHref: "/solutions/weighbridge-ai",
  },
  {
    id: "railways",
    name: "Railways & Logistics",
    tagline: "Rake visibility, wagon verification, and yard control",
    summary:
      "Connected rail-yard operations combining train and rake movement visibility, optical wagon verification, track allocation, and mobile asset monitoring.",
    challenges: [
      "Limited visibility of rake arrivals, departures, and siding dwell",
      "Manual wagon identification and loading/unloading tracking",
      "Coordination of yard cranes, mobile assets, and safety zones",
    ],
    modules: [
      {
        label: "Rail Yard Management",
        href: "/solutions/rail-yard-management",
      },
      {
        label: "Computer Vision & Video Analytics",
        href: "/solutions/computer-vision",
      },
      { label: "YardWise", href: "/solutions/yardwise" },
    ],
    deployment:
      "FOIS Integration (subject to API & permissions) · GIS Digital Twin",
    automation:
      "Read wagon identifiers from camera feeds, log rake movements, and flag wagons that need manual verification.",
    image: "/industries/freight-rail-siding.webp",
    imageAlt:
      "Illustration of freight wagons on a siding beneath a mineral-loading conveyor",
    primaryHref: "/solutions/rail-yard-management",
  },
  {
    id: "ports-mmlp",
    name: "Ports, ICDs & MMLPs",
    tagline: "Container visibility and multimodal coordination",
    summary:
      "Spatial operations and 3D digital-twin visibility across gates, weighbridges, container stacks, rail sidings, cranes, forklifts, and holding zones.",
    challenges: [
      "Container stack mapping and yard occupancy visibility",
      "Coordinating gate, weighbridge, trailer, crane, and rail movements",
      "Multi-site operational monitoring and legacy TOS integration",
    ],
    modules: [
      { label: "YardWise Spatial Operations", href: "/solutions/yardwise" },
      {
        label: "MMLP & Spatial Operations",
        href: "/solutions/mmlp-spatial-operations",
      },
      { label: "Weighbridge AI", href: "/solutions/weighbridge-ai" },
    ],
    deployment: "Cloud / Hybrid / Edge · GIS & 3D Spatial Concept Models",
    automation:
      "Record container location changes and match gate and weighbridge events to yard movements.",
    image: "/industries/container-terminal.webp",
    imageAlt:
      "Illustration of a container terminal with stacked containers and a reach stacker",
    primaryHref: "/solutions/mmlp-spatial-operations",
  },
  {
    id: "manufacturing",
    name: "Heavy Manufacturing",
    tagline: "Workforce safety, quality, and process visibility",
    summary:
      "Real-time computer vision and video analytics for PPE compliance, hazardous-zone intrusion detection, quality inspection, and material tracking.",
    challenges: [
      "Manual surveillance across active plant floors and crane zones",
      "Safety and PPE compliance monitoring in high-risk areas",
      "Delayed identification of boundary violations and feed tampering",
    ],
    modules: [
      {
        label: "Computer Vision & Video Analytics",
        href: "/solutions/computer-vision",
      },
      {
        label: "Intelligent SLA / AI Analyst",
        href: "/solutions/intelligent-analyst",
      },
    ],
    deployment: "On-Premises & Edge · RTSP/ONVIF CCTV & PLC/SCADA Links",
    automation:
      "Use camera feeds to flag PPE exceptions, restricted-zone entry, and inspection anomalies for review.",
    image: "/industries/manufacturing-floor.webp",
    imageAlt:
      "Illustration of a manufacturing floor with guarded workstations and an overhead bridge crane",
    primaryHref: "/solutions/computer-vision",
  },
  {
    id: "warehousing",
    name: "Warehousing & Distribution",
    tagline: "Bay monitoring, inventory, and dispatch coordination",
    summary:
      "Unified dock and bay monitoring, warehouse inventory location intelligence, counting, movement analytics, and connected ERP/CRM dispatch workflows.",
    challenges: [
      "Inventory and bin-level location visibility across bays",
      "Dock turnaround bottlenecks and forklift movement tracking",
      "Disconnected WMS, procurement, and dispatch reporting",
    ],
    modules: [
      { label: "YardWise Spatial Operations", href: "/solutions/yardwise" },
      {
        label: "Computer Vision & Video Analytics",
        href: "/solutions/computer-vision",
      },
    ],
    deployment: "Cloud / SaaS & Hybrid · ERP, CRM & WMS API Connectors",
    automation:
      "Track dock occupancy and dwell time, register inventory movements, and share dispatch events with connected systems.",
    image: "/industries/warehouse-docks.webp",
    imageAlt:
      "Illustration of a warehouse aisle with pallet racks, a forklift, and loading bays",
    primaryHref: "/solutions/yardwise",
  },
  {
    id: "utilities",
    name: "Infrastructure & Utilities",
    tagline: "Document search, field assets, and SCADA oversight",
    summary:
      "Transform large engineering manuals and compliance archives into source-linked knowledge while monitoring remote sites, assets, and KPIs.",
    challenges: [
      "Searching dense technical manuals, schematics, and compliance archives",
      "Monitoring distributed field assets and unmanned substations",
      "Connecting SCADA, IoT telemetry, and SLA anomaly reporting",
    ],
    modules: [
      { label: "Intellexa AI", href: "/solutions/intellexa-ai" },
      {
        label: "Intelligent SLA / AI Analyst",
        href: "/solutions/intelligent-analyst",
      },
      {
        label: "Platform & Integration",
        href: "/solutions/platform-integration-services",
      },
    ],
    deployment: "On-Premises / Air-Gapped & Hybrid · RBAC & Source Citations",
    automation:
      "Flag telemetry exceptions and retrieve relevant manual or compliance passages with source references.",
    image: "/industries/utility-substation.webp",
    imageAlt:
      "Illustration of a fenced electrical distribution substation with transformers",
    primaryHref: "/solutions/intellexa-ai",
  },
  {
    id: "government",
    name: "Government & Public Sector",
    tagline: "Auditable field verification and controlled deployment",
    summary:
      "On-premises and air-gapped deployments supporting field verification, centralised monitoring, document intelligence, and traceable audit workflows.",
    challenges: [
      "Strict data-residency, security, and air-gapped connectivity mandates",
      "Centralised oversight across distributed checkposts and field sites",
      "Role-based access control and traceable photographic evidence",
    ],
    modules: [
      { label: "DivyaDrishti AI 360", href: "/platform/divyadrishti-ai-360" },
      { label: "Weighbridge AI", href: "/solutions/weighbridge-ai" },
      { label: "Intellexa AI", href: "/solutions/intellexa-ai" },
    ],
    deployment: "On-Premises / Air-Gapped · Role-Based Access & Audit Trails",
    automation:
      "Capture timestamped checkpost evidence and route verification exceptions to authorised reviewers.",
    image: "/industries/public-sector-checkpost.webp",
    imageAlt:
      "Illustration of a freight verification checkpost with a barrier and a covered entry lane",
    primaryHref: "/platform/divyadrishti-ai-360",
  },
];

const platformPillars = [
  {
    title: "Modular Adoption",
    desc: "Start with a single site or workflow—such as weighbridge validation or safety vision—and expand without replacing existing infrastructure.",
  },
  {
    title: "OT & Enterprise Integration",
    desc: "Connect existing RTSP/ONVIF cameras, weighbridge controllers, SCADA/IoT platforms, FOIS, and ERP/CSM systems through governed APIs.",
  },
  {
    title: "Flexible Deployment",
    desc: "Deploy on Cloud / SaaS, air-gapped On-Premises, or low-latency Hybrid / Edge topologies aligned with site and data policies.",
  },
];

const sectorNames = {
  mining: "Mining",
  railways: "Railways",
  "ports-mmlp": "Ports & MMLPs",
  manufacturing: "Manufacturing",
  warehousing: "Warehousing",
  utilities: "Infrastructure",
  government: "Government",
};

const shell = "mx-auto max-w-7xl px-5 sm:px-8";
const sectionTitle =
  "font-heading text-4xl leading-tight font-bold tracking-[-0.04em] sm:text-5xl";
const primary =
  "inline-flex min-h-11 items-center justify-center rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]";
const primaryOnDark =
  "inline-flex min-h-11 items-center justify-center rounded-lg bg-[#A9F3E5] px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";
const textLink =
  "inline-flex min-h-11 items-center rounded-sm text-sm font-bold text-[#1D4ED8] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]";

export default function IndustriesPage() {
  const [activeIndustry, setActiveIndustry] = useState(0);
  const industry = industries[activeIndustry];
  const reduceMotion = useReducedMotion();

  return (
    <>
      <Navbar />

      <main className="bg-white text-navy">
        <header className={styles.hero}>
          <Image
            src="/industries/industrial-corridor.webp"
            alt="Illustration of an inland logistics park with rail sidings, container stacks, and warehouses"
            fill
            sizes="100vw"
            preload
            className={styles.heroImage}
          />
          <div aria-hidden="true" className={styles.heroShade} />
          <div
            className={`${shell} relative flex min-h-[32rem] flex-col justify-center py-16 sm:py-24 lg:min-h-[38rem]`}
          >
            <Reveal className="max-w-2xl">
              <p className="flex items-center gap-3 text-sm font-bold text-[#A9F3E5]">
                <span aria-hidden="true" className="h-px w-8 bg-current" />
                Industries we serve
              </p>
              <h1 className="heading-on-dark mt-5 max-w-[15ch] font-heading text-[clamp(2.7rem,6vw,5.6rem)] leading-[0.98] font-bold tracking-[-0.05em] text-balance">
                Industrial AI and automation across seven sectors
              </h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-slate-100 sm:text-lg sm:leading-8">
                We provide AI solutions and workflow automation for mining,
                rail, ports and logistics parks, manufacturing, warehousing,
                utilities, and public facilities.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#sectors" className={primaryOnDark}>
                  Explore industries
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/45 bg-[#0A192F]/55 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Discuss your facility
                </Link>
              </div>
            </Reveal>
          </div>
        </header>

        <nav
          aria-label="Industries page sections"
          className="border-b border-slate-200 bg-white"
        >
          <ul
            className={`${shell} flex flex-wrap gap-x-5 gap-y-1 py-2 sm:gap-x-8`}
          >
            <li>
              <a className={textLink} href="#sectors">
                Sector explorer
              </a>
            </li>
            <li>
              <a className={textLink} href="#deployment">
                Delivery and deployment
              </a>
            </li>
            <li>
              <Link className={textLink} href="/platform/divyadrishti-ai-360">
                Explore the platform
              </Link>
            </li>
          </ul>
        </nav>

        <section
          id="sectors"
          aria-labelledby="sectors-heading"
          className={`${shell} scroll-mt-24 py-14 sm:py-20`}
        >
          <Reveal className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-12">
            <h2 id="sectors-heading" className={sectionTitle}>
              Sector explorer
            </h2>
            <p className="max-w-xl text-base leading-7 text-slate-600">
              Choose an industry to see what you can automate, which solutions
              fit, and what to consider before deployment.
            </p>
          </Reveal>

          <div className="mt-8 grid min-w-0 gap-4 lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-start lg:gap-6">
            <div className="rounded-xl border border-slate-200 bg-[#F0F5FA] p-2 lg:sticky lg:top-24">
              <div
                role="group"
                aria-label="Choose an industry"
                className="grid grid-cols-2 gap-1 min-[590px]:grid-cols-4 lg:grid-cols-1"
              >
                {industries.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={activeIndustry === index}
                    aria-controls="industry-profile"
                    aria-label={item.name}
                    onClick={() => setActiveIndustry(index)}
                    className="min-h-11 rounded-lg px-3 py-2.5 text-left text-sm leading-5 font-semibold text-navy transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1D4ED8] aria-pressed:bg-[#16355A] aria-pressed:text-white lg:min-h-12"
                  >
                    {sectorNames[item.id]}
                  </button>
                ))}
              </div>
            </div>

            <Reveal delay={0.08} className="min-w-0">
              <p role="status" className="sr-only">
                {industry.name} selected
              </p>
              <article
                id="industry-profile"
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                aria-labelledby="sector-title"
              >
                <motion.div
                  key={industry.id}
                  initial={reduceMotion ? false : { opacity: 0.75, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.28,
                    ease: "easeOut",
                  }}
                  className="motion-reduce:!transform-none motion-reduce:!opacity-100"
                >
                  <figure className="relative aspect-[16/9] bg-[#0A192F] sm:aspect-[2.35/1]">
                    <Image
                      src={industry.image}
                      alt={industry.imageAlt}
                      fill
                      sizes="(min-width: 1280px) 990px, (min-width: 1024px) 76vw, calc(100vw - 40px)"
                      className="object-cover"
                    />
                    <figcaption className="absolute right-3 bottom-3 rounded-md bg-[#0A192F]/85 px-2.5 py-1.5 text-sm font-semibold text-white">
                      Sector illustration
                    </figcaption>
                  </figure>

                  <div className="p-5 sm:p-8">
                    <p className="text-sm font-bold text-[#1D4ED8]">
                      {industry.tagline}
                    </p>
                    <h3
                      id="sector-title"
                      className="mt-2 font-heading text-3xl leading-tight font-bold sm:text-4xl"
                    >
                      {industry.name}
                    </h3>
                    <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
                      {industry.summary}
                    </p>

                    <div className="mt-6 grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-[1.1fr_0.9fr] sm:gap-8">
                      <div>
                        <h4 className="font-heading text-xl font-semibold">
                          Operational challenges
                        </h4>
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700 marker:text-[#2563E8]">
                          {industry.challenges.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-xl bg-[#EDF5FC] p-4 sm:p-5">
                        <h4 className="font-heading text-xl font-semibold">
                          What you can automate
                        </h4>
                        <p className="mt-2 text-sm leading-6 text-slate-700">
                          {industry.automation}
                        </p>
                        <h4 className="mt-4 text-sm font-bold">
                          Deployment considerations
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-slate-700">
                          {industry.deployment}
                        </p>
                      </div>
                    </div>

                    <h4 className="mt-6 font-heading text-xl font-semibold">
                      Relevant solutions
                    </h4>
                    <ul className="mt-3 flex flex-wrap gap-2.5">
                      {industry.modules.map((item) => (
                        <li key={item.href}>
                          <Link
                            className={
                              item.href === industry.primaryHref
                                ? primary
                                : "inline-flex min-h-11 items-center rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-[#1E40AF] transition-colors hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                            }
                            href={item.href}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </article>
            </Reveal>
          </div>
        </section>

        <section
          id="deployment"
          aria-labelledby="deployment-heading"
          className="scroll-mt-24 border-y border-slate-200 bg-[#F0F5FA] py-14 sm:py-20"
        >
          <div className={shell}>
            <Reveal>
              <h2 id="deployment-heading" className={sectionTitle}>
                Delivery and deployment
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Start with a workflow, identify the equipment and systems it
                depends on, and choose a deployment model that fits the site.
              </p>
            </Reveal>

            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {platformPillars.map(({ title, desc }, index) => (
                <Reveal
                  as="li"
                  key={title}
                  delay={index * 0.08}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="mb-4 block h-0.5 w-7 bg-primary-blue"
                  />
                  <h3 className="font-heading text-2xl leading-tight font-semibold">
                    {title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-slate-600">
                    {desc}
                  </p>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.12} className="mt-6">
              <Link
                className={primary}
                href="/solutions/platform-integration-services"
              >
                Explore integration services
              </Link>
            </Reveal>
          </div>
        </section>

        <section
          aria-labelledby="industry-contact-heading"
          className={`${shell} py-12 sm:py-16`}
        >
          <Reveal className="grid items-center gap-6 rounded-2xl bg-navy p-6 text-white sm:p-9 lg:grid-cols-[1fr_auto]">
            <div>
              <h2
                id="industry-contact-heading"
                className="heading-on-dark font-heading text-3xl leading-tight font-bold sm:text-4xl"
              >
                Which operation do you want to improve?
              </h2>
              <p className="mt-3 max-w-xl text-base leading-7 text-slate-200">
                Tell us about your facility, existing systems, and the first
                workflow you want to improve.
              </p>
            </div>
            <Link href="/contact" className={`w-fit ${primaryOnDark}`}>
              Discuss your facility
            </Link>
          </Reveal>
        </section>
      </main>

      <Footer />
    </>
  );
}
