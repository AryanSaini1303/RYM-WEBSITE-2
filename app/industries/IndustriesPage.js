"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SolutionSectionIntro from "../components/SolutionSectionIntro";
import shared from "../components/SolutionDetail.module.css";
import styles from "./IndustriesPage.module.css";

const industries = [
  {
    id: "mining",
    name: "Mining & Minerals",
    tagline: "Weighment Integrity, Haulage & Compliance",
    summary:
      "AI-assisted weighbridge validation, mineral & vehicle identification, and site safety monitoring across high-volume mining and checkpost operations.",
    challenges: [
      "Vehicle identification and irregular weighbridge positioning",
      "Weight and transaction correlation with Rawanna / permit workflows",
      "Mineral identification and restricted-zone safety compliance",
    ],
    modules: [
      { label: "Weighbridge AI", href: "/solutions/weighbridge-ai" },
      { label: "Computer Vision & Video Analytics", href: "/solutions/computer-vision" },
      { label: "Platform & Integration", href: "/solutions/platform-integration-services" },
    ],
    deployment: "Edge / Hybrid & On-Premises · Mining & CSM Software APIs",
    image: "/solutions/weighbridge-ai-hero.jpg",
    primaryHref: "/solutions/weighbridge-ai",
  },
  {
    id: "railways",
    name: "Railways & Logistics",
    tagline: "Rake Visibility, Wagon Intelligence & Yard Control",
    summary:
      "Connected rail-yard operations combining train and rake movement visibility, optical wagon verification, track allocation, and mobile asset monitoring.",
    challenges: [
      "Limited visibility of rake arrivals, departures, and siding dwell",
      "Manual wagon identification and loading/unloading tracking",
      "Coordination of yard cranes, mobile assets, and safety zones",
    ],
    modules: [
      { label: "Rail Yard Management", href: "/solutions/rail-yard-management" },
      { label: "Computer Vision & Video Analytics", href: "/solutions/computer-vision" },
      { label: "YardWise", href: "/solutions/yardwise" },
    ],
    deployment: "FOIS Integration (subject to API & permissions) · GIS Digital Twin",
    image: "/solutions/rail-yard-hero-v2.webp",
    primaryHref: "/solutions/rail-yard-management",
  },
  {
    id: "ports-mmlp",
    name: "Ports, ICDs & MMLPs",
    tagline: "Spatial Yard Twins & Multi-Modal Orchestration",
    summary:
      "Spatial operations and 3D digital-twin visibility across gates, weighbridges, container stacks, rail sidings, cranes, forklifts, and holding zones.",
    challenges: [
      "Container stack mapping and yard occupancy visibility",
      "Coordinating gate, weighbridge, trailer, crane, and rail movements",
      "Multi-site operational monitoring and legacy TOS integration",
    ],
    modules: [
      { label: "YardWise Spatial Operations", href: "/solutions/yardwise" },
      { label: "MMLP & Spatial Operations", href: "/solutions/mmlp-spatial-operations" },
      { label: "Weighbridge AI", href: "/solutions/weighbridge-ai" },
    ],
    deployment: "Cloud / Hybrid / Edge · GIS & 3D Spatial Concept Models",
    image: "/solutions/yardwise-hero.jpg",
    primaryHref: "/solutions/mmlp-spatial-operations",
  },
  {
    id: "manufacturing",
    name: "Heavy Manufacturing",
    tagline: "Workforce Safety, Quality & Process Visibility",
    summary:
      "Real-time computer vision and video analytics for PPE compliance, hazardous-zone intrusion detection, quality inspection, and material tracking.",
    challenges: [
      "Manual surveillance across active plant floors and crane zones",
      "Safety and PPE compliance monitoring in high-risk areas",
      "Delayed identification of boundary violations and feed tampering",
    ],
    modules: [
      { label: "Computer Vision & Video Analytics", href: "/solutions/computer-vision" },
      { label: "Nexora One", href: "/solutions/nexora-one" },
      { label: "Intelligent SLA / AI Analyst", href: "/solutions/intelligent-analyst" },
    ],
    deployment: "On-Premises & Edge · RTSP/ONVIF CCTV & PLC/SCADA Links",
    image: "/solutions/computer-vision.png",
    primaryHref: "/solutions/computer-vision",
  },
  {
    id: "warehousing",
    name: "Warehousing & Distribution",
    tagline: "Bay Monitoring, Inventory & Dispatch Coordination",
    summary:
      "Unified dock and bay monitoring, warehouse inventory location intelligence, counting, movement analytics, and connected ERP/CRM dispatch workflows.",
    challenges: [
      "Inventory and bin-level location visibility across bays",
      "Dock turnaround bottlenecks and forklift movement tracking",
      "Disconnected WMS, procurement, and dispatch reporting",
    ],
    modules: [
      { label: "YardWise Spatial Operations", href: "/solutions/yardwise" },
      { label: "Nexora One", href: "/solutions/nexora-one" },
      { label: "Computer Vision & Video Analytics", href: "/solutions/computer-vision" },
    ],
    deployment: "Cloud / SaaS & Hybrid · ERP, CRM & WMS API Connectors",
    image: "/solutions/yardwise-workflow/05-store.webp",
    primaryHref: "/solutions/yardwise",
  },
  {
    id: "utilities",
    name: "Infrastructure & Utilities",
    tagline: "Document Intelligence, Field Assets & SCADA Oversight",
    summary:
      "Transform large engineering manuals and compliance archives into source-linked knowledge while monitoring remote sites, assets, and KPIs.",
    challenges: [
      "Searching dense technical manuals, schematics, and compliance archives",
      "Monitoring distributed field assets and unmanned substations",
      "Connecting SCADA, IoT telemetry, and SLA anomaly reporting",
    ],
    modules: [
      { label: "Intellexa AI", href: "/solutions/intellexa-ai" },
      { label: "Intelligent SLA / AI Analyst", href: "/solutions/intelligent-analyst" },
      { label: "Platform & Integration", href: "/solutions/platform-integration-services" },
    ],
    deployment: "On-Premises / Air-Gapped & Hybrid · RBAC & Source Citations",
    image: "/solutions/intellexa-ai-hero.jpg",
    primaryHref: "/solutions/intellexa-ai",
  },
  {
    id: "government",
    name: "Government & Public Sector",
    tagline: "Auditable Field Verification & Sovereign Deployment",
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
    image: "/solutions/platform-integration-services.png",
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

export default function IndustriesPage() {
  const [industry, setIndustry] = useState(industries[0]);

  return (
    <>
      <Navbar />
      <main className={shared.page}>
        <section className={shared.hero}>
          <div className={shared.shell}>
            <div className={shared.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={shared.eyebrow}>Industries we serve</p>
                <h1>Operational AI for <span>complex sites.</span></h1>
                <p className={styles.heroLead}>
                  Find the right combination of vision, asset tracking, and enterprise integration for your site,
                  from a mine checkpost to a logistics hub or public facility.
                </p>
                <div className={shared.actions}>
                  <a className={shared.primary} href="#sectors">Explore industries</a>
                  <Link className={shared.secondary} href="/contact">Discuss your facility</Link>
                </div>
              </div>
              <figure className={shared.heroFigure}>
                <div className={shared.heroPhoto}>
                  <Image
                    src="/industries-logistics-campus.webp"
                    alt="Rail sidings, container lanes, and warehouses across an industrial logistics campus at dusk"
                    fill
                    sizes="(max-width: 850px) 100vw, (max-width: 1264px) 57vw, 650px"
                    preload
                  />
                  <span className={shared.scan} aria-hidden="true" />
                </div>
                <figcaption><span>Illustrative logistics campus</span><span>Rail · Yard · Warehouse</span></figcaption>
              </figure>
            </div>
            <nav className={shared.sectionNav} aria-label="Industries page sections">
              <a href="#sectors">Sector explorer</a>
              <a href="#deployment">Delivery &amp; deployment</a>
              <Link href="/platform/divyadrishti-ai-360">Explore the platform</Link>
            </nav>
          </div>
        </section>

        <section id="sectors" className={shared.section}>
          <div className={shared.shell}>
            <SolutionSectionIntro label="Sector explorer" title="Find the workflows that fit your site.">
              Choose an industry to see its operational challenges, relevant solutions, and deployment considerations.
            </SolutionSectionIntro>
            <div className={styles.explorer}>
              <div className={styles.sectorList} role="group" aria-label="Choose an industry">
                {industries.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={industry.id === item.id}
                    aria-controls="industry-profile"
                    aria-label={item.name}
                    onClick={() => setIndustry(item)}
                  >
                    {sectorNames[item.id]}
                  </button>
                ))}
              </div>

              <article id="industry-profile" className={styles.profile} aria-labelledby="sector-title">
                <figure className={styles.profileImage}>
                  <Image
                    key={industry.image}
                    src={industry.image}
                    alt={"Illustrative operating environment for " + industry.name}
                    fill
                    sizes="(max-width: 800px) 100vw, (max-width: 1264px) 45vw, 550px"
                  />
                  <figcaption>{industry.tagline}</figcaption>
                </figure>
                <div className={styles.profileCopy}>
                  <div aria-live="polite">
                    <div key={industry.id} className={shared.swap}>
                      <h3 id="sector-title">{industry.name}</h3>
                      <p className={styles.summary}>{industry.summary}</p>
                      <h4>Operational challenges</h4>
                      <ul className={styles.challenges}>
                        {industry.challenges.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                      <p className={styles.deploymentNote}><strong>Deployment considerations</strong> {industry.deployment}</p>
                    </div>
                  </div>
                  <h4>Relevant solutions</h4>
                  <ul className={styles.moduleList}>
                    {industry.modules.map((item) => (
                      <li key={item.href}>
                        <Link className={item.href === industry.primaryHref ? styles.featuredLink : undefined} href={item.href}>
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="deployment" className={styles.delivery}>
          <div className={shared.shell}>
            <SolutionSectionIntro label="Delivery & deployment" title="Fit the platform to the way your site operates.">
              Start with an operational requirement and scope the systems, data, and deployment environment it needs.
            </SolutionSectionIntro>
            <div className={shared.deployment}>
              {platformPillars.map((item) => (
                <div key={item.title}><h3>{item.title}</h3><p>{item.desc}</p></div>
              ))}
            </div>
            <div className={styles.deliveryActions}>
              <Link className={shared.outline} href="/solutions/platform-integration-services">Explore integration services</Link>
            </div>
          </div>
        </section>

        <section className={shared.section}>
          <div className={shared.shell}>
            <div className={shared.closing}>
              <div>
                <h2>Which operation do you want to improve?</h2>
                <p>Discuss your facility, existing systems, and first use case with the team.</p>
              </div>
              <Link className={shared.primary} href="/contact">Discuss your facility</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
