"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SolutionSectionIntro from "../components/SolutionSectionIntro";
import shared from "../components/SolutionDetail.module.css";
import styles from "./PlatformPage.module.css";

/* ---------- Icons ---------- */

function Icon({ d, className = "" }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      {[].concat(d).map((path) => <path key={path} d={path} />)}
    </svg>
  );
}

const paths = {
  camera: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
  sensor: ["M12 12h.01", "M8.5 8.5a5 5 0 000 7", "M15.5 8.5a5 5 0 010 7", "M5.6 5.6a9 9 0 000 12.8", "M18.4 5.6a9 9 0 010 12.8"],
  pin: ["M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z", "M15 11a3 3 0 11-6 0 3 3 0 016 0z"],
  machine: ["M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m-2 6h2m14-6h2m-2 6h2", "M7 5h10a2 2 0 012 2v10a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2z", "M10 10h4v4h-4z"],
  building: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
  truck: ["M3 7h11v9H3z", "M14 10h4l3 3v3h-7", "M7.5 18.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM17.5 18.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"],
  doc: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  eye: ["M15 12a3 3 0 11-6 0 3 3 0 016 0z", "M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"],
  cloud: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z",
  server: ["M5 4h14a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zM5 13h14a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1v-5a1 1 0 011-1z", "M8 7.5h.01M8 16.5h.01"],
  edge: ["M12 3v4m0 10v4M3 12h4m10 0h4", "M9 9h6v6H9z", "M5.6 5.6l2.1 2.1m8.6 8.6l2.1 2.1m0-12.8l-2.1 2.1m-8.6 8.6l-2.1 2.1"],
  plug: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1",
  shield: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  check: "M5 13l4 4L19 7",
  arrow: "M5 12h14m-6-6l6 6-6 6",
};

/* ---------- Content ---------- */

const heroStats = [
  { value: "6", label: "Platform layers" },
  { value: "7", label: "System types" },
  { value: "7", label: "Solutions" },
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
    image: "computer-vision-workflow/01-capture.webp",
    alt: "An industrial camera looking over a warehouse entrance",
  },
  {
    title: "Data & Integration",
    verb: "Connect",
    heading: "Connect your records.",
    description: "Link site data with the business systems you already use.",
    items: ["ERP and CRM", "SCADA and IoT platforms", "APIs and approved FOIS access"],
    image: "integration-workflow/02-connect.webp",
    alt: "An engineer checking an industrial gateway and network connections",
  },
  {
    title: "Intelligence",
    verb: "Understand",
    heading: "Make sense of events, documents and trends.",
    description: "AI reads video, documents and data to find what matters.",
    items: ["Video and image analysis", "Document reading (OCR)", "Unusual-pattern alerts and analytics"],
    image: "analyst-workflow/04-explain.webp",
    alt: "An analyst reviewing a trend and highlighted deviation",
  },
  {
    title: "Workflow & Action",
    verb: "Act",
    heading: "Send each event to the right person.",
    description: "Set rules that turn events into alerts, reviews or approvals.",
    items: ["Alerts and escalations", "Approvals and task assignment", "Automated workflows"],
    image: "integration-workflow/03-configure.webp",
    alt: "An engineer configuring rules alongside an industrial camera feed",
  },
  {
    title: "Command & Visibility",
    verb: "See",
    heading: "One shared view for every team.",
    description: "Events, assets and records in views built for each role.",
    items: ["Role-based dashboards", "Maps and asset views", "Reports and audit trails"],
    image: "mmlp-workflow/06-review.webp",
    alt: "A supervisor reviewing a spatial operations map and an event marker",
  },
  {
    title: "Deployment & Governance",
    verb: "Control",
    heading: "Run it on your terms.",
    description: "Choose where it runs and who can access it.",
    items: ["Cloud, on-premises, hybrid or edge", "Access control", "Deployment monitoring"],
    image: "integration-workflow/05-deploy.webp",
    alt: "An edge server installed alongside industrial equipment",
  },
];

const siteSystems = [
  { name: "CCTV & cameras", desc: "IP, analog and thermal video", icon: "camera" },
  { name: "Sensors & IoT", desc: "Environment and condition sensors", icon: "sensor" },
  { name: "GPS & telematics", desc: "Vehicle and asset location", icon: "pin" },
  { name: "SCADA & machine signals", desc: "PLCs, alarms and machine data", icon: "machine" },
];

const businessSystems = [
  { name: "ERP & CRM", desc: "SAP, Oracle, billing and customers", icon: "building" },
  { name: "FOIS & logistics", desc: "Rail freight, gate OCR and terminal systems", icon: "truck" },
  { name: "Documents & records", desc: "Manuals, permits and e-way bills", icon: "doc" },
];

const solutions = [
  { name: "Computer Vision & Video Analytics", slug: "computer-vision", category: "Industrial vision", image: "computer-vision.png", line: "Spot safety risks and site events from your cameras." },
  { name: "Weighbridge AI", slug: "weighbridge-ai", category: "Weighment validation", image: "weighbridge-ai-hero.jpg", line: "Check every weighment and flag mismatches." },
  { name: "Rail Yard Management", slug: "rail-yard-management", category: "Rail logistics", image: "rail-yard-hero-v2.webp", line: "Track wagons and rakes across the yard." },
  { name: "YardWise", slug: "yardwise", category: "Yard & warehouse operations", image: "yardwise-hero.jpg", line: "See assets, containers and space in one view." },
  { name: "Intellexa AI", slug: "intellexa-ai", category: "Document intelligence", image: "intellexa-ai-hero.jpg", line: "Find answers in manuals, contracts and records." },
  { name: "Intelligent SLA / AI Business Analyst", slug: "intelligent-analyst", category: "Operational analytics", image: "intelligent-analyst.png", line: "Spot KPI and SLA gaps, and see why." },
  { name: "MMLP & Spatial Operations", slug: "mmlp-spatial-operations", category: "Multimodal logistics", image: "mmlp-spatial-operations.png", line: "Run gates, stacks and equipment from one park view." },
];

const deployments = [
  {
    title: "Cloud / SaaS",
    icon: "cloud",
    fit: "Sites with standard internet access.",
    points: ["We manage the infrastructure", "Automatic updates", "Standard enterprise connections"],
  },
  {
    title: "On-premises",
    icon: "server",
    fit: "Strict data, security or offline rules.",
    points: ["Data stays on your site", "Can run fully offline (air-gapped)", "Keeps working on its own"],
  },
  {
    title: "Hybrid / Edge",
    icon: "edge",
    fit: "Camera-heavy sites that need fast response.",
    points: ["Fast processing near the cameras", "Uses less bandwidth", "Syncs with the cloud when needed"],
  },
];

const implementation = [
  {
    title: "Integration",
    icon: "plug",
    items: ["Enterprise APIs", "ERP & CRM", "SCADA & IoT", "Custom AI models", "Dashboards", "Workflows"],
  },
  {
    title: "Governance",
    icon: "shield",
    items: ["Role-based access", "Access control", "Audit trails", "Deployment monitoring"],
  },
];

/* ---------- Page ---------- */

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

const sectionIds = sectionLinks.map((item) => item.id);

function SystemList({ label, items, side }) {
  return (
    <div className={styles.systemGroup} data-side={side}>
      <p className={styles.groupLabel}>{label}</p>
      <ul>
        {items.map((item) => (
          <li key={item.name}>
            <span className={styles.systemIcon}><Icon d={paths[item.icon]} /></span>
            <div>
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PlatformPage() {
  const [activeLayer, setActiveLayer] = useState(0);
  const layer = layers[activeLayer];
  const nextLayer = layers[(activeLayer + 1) % layers.length];
  const activeSection = useActiveSection(sectionIds);

  return (
    <>
      <Navbar />
      <main className={`${shared.page} ${styles.page}`}>
        {/* Hero */}
        <section className={`${shared.hero} ${styles.hero}`}>
          <div className={shared.shell}>
            <div className={shared.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={shared.eyebrow}>DivyaDrishti AI 360</p>
                <h1>One AI platform for <span>connected operations.</span></h1>
                <p className={styles.heroLead}>Connect cameras, site systems and business data. Turn what happens on site into work your teams can act on.</p>
                <div className={shared.actions}>
                  <a className={shared.primary} href="#overview">Explore the architecture</a>
                  <Link className={shared.secondary} href="/contact">Book a demo</Link>
                </div>
                <dl className={styles.heroStats}>
                  {heroStats.map((item) => (
                    <div key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <figure className={shared.heroFigure}>
                <div className={shared.heroPhoto}>
                  <Image
                    src="/platform-command-centre.webp"
                    alt="Engineers monitoring a logistics and manufacturing site from an operations centre at dusk"
                    fill
                    sizes="(max-width: 850px) 100vw, (max-width: 1264px) 57vw, 650px"
                    preload
                  />
                  <span className={shared.scan} aria-hidden="true" />
                </div>
                <figcaption><span>Illustrative operations centre</span><span>Site data · Operational workflows</span></figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Sticky section nav */}
        <nav className={styles.subnav} aria-label="Platform sections">
          <div className={shared.shell}>
            <span className={styles.subnavBrand}>DivyaDrishti AI 360</span>
            <div className={styles.subnavLinks}>
              {sectionLinks.map((item) => (
                <a key={item.id} href={"#" + item.id} aria-current={activeSection === item.id ? "true" : undefined}>
                  {item.label}
                </a>
              ))}
            </div>
            <Link className={styles.subnavCta} href="/contact">Book a demo</Link>
          </div>
        </nav>

        {/* Architecture */}
        <section id="overview" className={shared.section}>
          <div className={shared.shell}>
            <SolutionSectionIntro label="Platform architecture" title="From site activity to action.">
              Six layers that take you from capturing data to acting on it, safely.
            </SolutionSectionIntro>

            <div className={styles.architecture}>
              <ol className={styles.layerList} aria-label="Platform architecture layers">
                {layers.map((item, index) => (
                  <li key={item.title}>
                    <button
                      type="button"
                      aria-pressed={activeLayer === index}
                      aria-controls="platform-layer"
                      onClick={() => setActiveLayer(index)}
                    >
                      <span className={styles.layerNumber}>{String(index + 1).padStart(2, "0")}</span>
                      <span className={styles.layerName}>
                        <strong>{item.title}</strong>
                        <small>{item.verb}</small>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>

              <div id="platform-layer" className={styles.layerPanel}>
                <figure className={styles.layerImage}>
                  <Image key={layer.image} src={"/solutions/" + layer.image} alt={layer.alt} fill sizes="(max-width: 1020px) 100vw, 720px" />
                  <span className={styles.layerBadge}>Layer {String(activeLayer + 1).padStart(2, "0")} / 06</span>
                  <figcaption>Illustrative layer view</figcaption>
                </figure>
                <div className={styles.layerCopy} aria-live="polite">
                  <div className={shared.swap} key={layer.title}>
                    <p className={styles.layerVerb}>{layer.verb} · {layer.title}</p>
                    <h3>{layer.heading}</h3>
                    <p>{layer.description}</p>
                    <ul>
                      {layer.items.map((item) => (
                        <li key={item}><Icon d={paths.check} />{item}</li>
                      ))}
                    </ul>
                  </div>
                  <button type="button" className={styles.nextLayer} onClick={() => setActiveLayer((activeLayer + 1) % layers.length)}>
                    {activeLayer === layers.length - 1 ? "Back to" : "Next:"} {nextLayer.title}
                    <Icon d={paths.arrow} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Connected systems */}
        <section id="systems" className={styles.systems}>
          <div className={shared.shell}>
            <SolutionSectionIntro label="Connected systems" title="Works with what you already have.">
              Connect site equipment and business software through approved interfaces.
            </SolutionSectionIntro>

            <div className={styles.systemMap}>
              <SystemList label="On site" items={siteSystems} side="left" />
              <div className={styles.hub}>
                <span className={styles.hubRings} aria-hidden="true" />
                <span className={styles.hubIcon}><Icon d={paths.eye} /></span>
                <div>
                  <p className={styles.hubName}>DivyaDrishti AI&nbsp;360</p>
                  <p className={styles.hubText}>One view across site and business data.</p>
                </div>
              </div>
              <SystemList label="Business systems" items={businessSystems} side="right" />
            </div>

            <Link className={`${shared.outline} ${styles.withArrow}`} href="/solutions/platform-integration-services">
              Explore integration services <Icon d={paths.arrow} />
            </Link>
          </div>
        </section>

        {/* Solutions */}
        <section id="solutions" className={shared.section}>
          <div className={shared.shell}>
            <SolutionSectionIntro label="Modular solutions" title="Start with one problem. Add more later.">
              Pick the solution that fits your use case, then add modules as you grow.
            </SolutionSectionIntro>
            <ul className={styles.solutionGrid}>
              {solutions.map((item) => (
                <li key={item.slug}>
                  <Link href={"/solutions/" + item.slug} className={styles.solutionCard}>
                    <div className={styles.solutionImage}>
                      <Image src={"/solutions/" + item.image} alt="" fill sizes="(max-width: 560px) 100vw, (max-width: 1020px) 50vw, 600px" />
                    </div>
                    <div className={styles.solutionCopy}>
                      <p className={styles.solutionCategory}>{item.category}</p>
                      <h3>{item.name}</h3>
                      <p className={styles.solutionLine}>{item.line}</p>
                      <span className={styles.solutionMore}>Explore <Icon d={paths.arrow} /></span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Deployment */}
        <section id="deployment" className={styles.deployment}>
          <div className={shared.shell}>
            <SolutionSectionIntro className={styles.darkIntro} label="Deployment & governance" title="Run it where it fits.">
              Choose based on your connectivity, data rules and speed needs.
            </SolutionSectionIntro>
            <div className={styles.deploymentGrid}>
              {deployments.map((item) => (
                <article key={item.title}>
                  <span className={styles.deployIcon}><Icon d={paths[item.icon]} /></span>
                  <h3>{item.title}</h3>
                  <p className={styles.deployFit}><span>Best for</span>{item.fit}</p>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}><Icon d={paths.check} />{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Implementation + CTA */}
        <section className={shared.section}>
          <div className={shared.shell}>
            <SolutionSectionIntro label="Implementation" title="Plan connections and controls together.">
              Agree on data links, access rules and workflows before go-live.
            </SolutionSectionIntro>
            <div className={styles.implementation}>
              {implementation.map((group) => (
                <article key={group.title}>
                  <header>
                    <span className={styles.implIcon}><Icon d={paths[group.icon]} /></span>
                    <h3>{group.title}</h3>
                  </header>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}><Icon d={paths.check} />{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className={styles.closing}>
              <div>
                <h2>What would you like to connect?</h2>
                <p>Bring your site layout, current systems or first use case. We&apos;ll plan it with you.</p>
              </div>
              <Link className={`${shared.primary} ${styles.withArrow}`} href="/contact">
                Discuss your use case <Icon d={paths.arrow} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
