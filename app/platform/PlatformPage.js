"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SolutionSectionIntro from "../components/SolutionSectionIntro";
import shared from "../components/SolutionDetail.module.css";
import styles from "./PlatformPage.module.css";

const connectedSystems = [
  {
    name: "CCTV, Cameras & Video",
    desc: "Existing IP, analog and thermal video streams",
    icon: (
      <svg aria-hidden="true" className="h-6 w-6 text-[#2563E8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    name: "Sensors & IoT Devices",
    desc: "Environmental, telemetry and condition sensors",
    icon: (
      <svg aria-hidden="true" className="h-6 w-6 text-[#00CBA7]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    name: "GPS & Telematics",
    desc: "Fleet, asset and equipment location tracking",
    icon: (
      <svg aria-hidden="true" className="h-6 w-6 text-[#2563E8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    name: "SCADA & Machine Signals",
    desc: "PLC controllers, alarms and industrial bus telemetry",
    icon: (
      <svg aria-hidden="true" className="h-6 w-6 text-[#00CBA7]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    name: "ERP & CRM Systems",
    desc: "SAP, Oracle, billing and customer management",
    icon: (
      <svg aria-hidden="true" className="h-6 w-6 text-[#2563E8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    name: "FOIS & Logistics Systems",
    desc: "Rail freight manifests, gate OCR and TOS",
    icon: (
      <svg aria-hidden="true" className="h-6 w-6 text-[#00CBA7]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
  },
  {
    name: "Documents & Enterprise Data",
    desc: "Manuals, permits, e-Waybills and digital archives",
    icon: (
      <svg aria-hidden="true" className="h-6 w-6 text-[#2563E8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
];

const layers = [
  {
    title: "Perception",
    heading: "Capture what happens on site.",
    description: "Use approved cameras, sensors, and machine signals to capture physical activity at its source.",
    items: ["CCTV and video", "Sensors and machine signals", "GPS and telematics"],
    image: "computer-vision-workflow/01-capture.webp",
    alt: "An industrial camera looking over a warehouse entrance",
  },
  {
    title: "Data & Integration",
    heading: "Connect records across systems.",
    description: "Bring operational and enterprise data together through compatible systems and approved interfaces.",
    items: ["ERP and CRM", "SCADA and IoT platforms", "APIs and approved FOIS access"],
    image: "integration-workflow/02-connect.webp",
    alt: "An engineer checking an industrial gateway and network connections",
  },
  {
    title: "Intelligence",
    heading: "Interpret events, documents, and trends.",
    description: "Apply the intelligence modules that fit the data and the operating question.",
    items: ["Computer vision and classification", "OCR and document processing", "Anomaly detection and analytics"],
    image: "analyst-workflow/04-explain.webp",
    alt: "An analyst reviewing a trend and highlighted deviation",
  },
  {
    title: "Workflow & Action",
    heading: "Route events to the right people.",
    description: "Use configured rules to link detected events to a response, review, or approval.",
    items: ["Alerts and escalations", "Approvals and task assignment", "Workflow automation"],
    image: "integration-workflow/03-configure.webp",
    alt: "An engineer configuring rules alongside an industrial camera feed",
  },
  {
    title: "Command & Visibility",
    heading: "Give teams a shared operating view.",
    description: "Bring events, asset locations, and supporting records into views suited to each team.",
    items: ["Role-based dashboards", "Maps and asset views", "Reports and audit trails"],
    image: "mmlp-workflow/06-review.webp",
    alt: "A supervisor reviewing a spatial operations map and an event marker",
  },
  {
    title: "Deployment & Governance",
    heading: "Run within your infrastructure and policies.",
    description: "Choose the operating environment and access controls that fit the deployment.",
    items: ["Cloud, on-premises, hybrid, or edge", "Access control", "Deployment monitoring"],
    image: "integration-workflow/05-deploy.webp",
    alt: "An edge server installed alongside industrial equipment",
  },
];

const solutions = [
  { name: "Computer Vision & Video Analytics", slug: "computer-vision", category: "Industrial vision", image: "computer-vision.png" },
  { name: "Weighbridge AI", slug: "weighbridge-ai", category: "Weighment validation", image: "weighbridge-ai-hero.jpg" },
  { name: "Rail Yard Management", slug: "rail-yard-management", category: "Rail logistics", image: "rail-yard-hero-v2.webp" },
  { name: "YardWise", slug: "yardwise", category: "Yard & warehouse operations", image: "yardwise-hero.jpg" },
  { name: "Intellexa AI", slug: "intellexa-ai", category: "Document intelligence", image: "intellexa-ai-hero.jpg" },
  { name: "Nexora One", slug: "nexora-one", category: "Enterprise operations", image: "nexora-one.png" },
  { name: "Intelligent SLA / AI Business Analyst", slug: "intelligent-analyst", category: "Operational analytics", image: "intelligent-analyst.png" },
  { name: "MMLP & Spatial Operations", slug: "mmlp-spatial-operations", category: "Multimodal logistics", image: "mmlp-spatial-operations.png" },
];

const deployments = [
  {
    title: "Cloud / SaaS",
    desc: "Managed deployments with standard enterprise connectivity.",
    points: ["Managed cloud infrastructure", "Automated platform updates", "Standard enterprise connectivity"],
  },
  {
    title: "On-Premises",
    desc: "Strict data-residency, security or air-gapped connectivity requirements.",
    points: ["Complete data residency", "Air-gapped security model", "Local operational autonomy"],
  },
  {
    title: "Hybrid / Edge",
    desc: "Camera-heavy operations where low latency or local processing matters.",
    points: ["Low-latency edge processing", "Bandwidth-efficient local compute", "Flexible cloud synchronization"],
  },
];

const integrationCapabilities = [
  "Enterprise API Integration",
  "ERP & CRM Connectivity",
  "SCADA & IoT Connectivity",
  "Custom AI Model Adaptation",
  "Dashboard Configuration",
  "Workflow Configuration",
];

const governanceCapabilities = [
  "Role-Based Access",
  "Access Control",
  "Operational Audit Trails",
  "Deployment Monitoring",
];

export default function PlatformPage() {
  const [activeLayer, setActiveLayer] = useState(0);
  const layer = layers[activeLayer];

  return (
    <>
      <Navbar />
      <main className={shared.page}>
        <section className={shared.hero}>
          <div className={shared.shell}>
            <div className={shared.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={shared.eyebrow}>DivyaDrishti AI 360</p>
                <h1>One AI platform for <span>connected operations.</span></h1>
                <p className={styles.heroLead}>Connect cameras, site systems, and enterprise data. Turn what happens on the ground into workflows your teams can act on.</p>
                <div className={shared.actions}>
                  <a className={shared.primary} href="#overview">Explore the architecture</a>
                  <Link className={shared.secondary} href="/contact">Book a demo</Link>
                </div>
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
            <nav className={shared.sectionNav} aria-label="Platform sections">
              <a href="#overview">Architecture</a>
              <a href="#systems">Connected systems</a>
              <a href="#solutions">Solutions</a>
              <a href="#deployment">Deployment</a>
            </nav>
          </div>
        </section>

        <section id="overview" className={shared.section}>
          <div className={shared.shell}>
            <SolutionSectionIntro label="Platform architecture" title="From site activity to operational action.">
              Explore the six layers that connect field inputs, intelligence, workflows, and deployment.
            </SolutionSectionIntro>
            <div className={styles.architecture}>
              <div className={styles.layerList} role="group" aria-label="Platform architecture layers">
                {layers.map((item, index) => (
                  <button
                    key={item.title}
                    type="button"
                    aria-pressed={activeLayer === index}
                    aria-controls="platform-layer"
                    onClick={() => setActiveLayer(index)}
                  >
                    <span className={styles.layerNumber}>{String(index + 1).padStart(2, "0")}</span>
                    {item.title}
                  </button>
                ))}
              </div>
              <div id="platform-layer" className={styles.layerPanel}>
                <div className={styles.layerCopy} aria-live="polite">
                  <div className={shared.swap} key={layer.title}>
                    <h3>{layer.heading}</h3>
                    <p>{layer.description}</p>
                    <ul>{layer.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                </div>
                <figure className={styles.layerImage}>
                  <Image key={layer.image} src={"/solutions/" + layer.image} alt={layer.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1020px) 55vw, 525px" />
                  <figcaption>Illustrative layer view</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section id="systems" className={styles.systems}>
          <div className={shared.shell}>
            <SolutionSectionIntro label="Connected systems" title="Build on the infrastructure you have.">
              Connect compatible field equipment and enterprise applications through approved interfaces.
            </SolutionSectionIntro>
            <ul className={styles.systemGrid}>
              {connectedSystems.map((item) => (
                <li key={item.name}>
                  <span className={styles.systemIcon}>{item.icon}</span>
                  <div><h3>{item.name}</h3><p>{item.desc}</p></div>
                </li>
              ))}
            </ul>
            <Link className={shared.outline} href="/solutions/platform-integration-services">Explore integration services</Link>
          </div>
        </section>

        <section id="solutions" className={shared.section}>
          <div className={shared.shell}>
            <SolutionSectionIntro label="Modular solutions" title="Start with the operation you need to improve.">
              Choose the solution that fits your use case and connect additional modules as the scope grows.
            </SolutionSectionIntro>
            <ul className={styles.solutionGrid}>
              {solutions.map((item) => (
                <li key={item.slug}>
                  <Link href={"/solutions/" + item.slug} className={styles.solutionCard}>
                    <div className={styles.solutionImage}>
                      <Image src={"/solutions/" + item.image} alt="" fill sizes="(max-width: 480px) 100vw, (max-width: 800px) 50vw, 300px" />
                    </div>
                    <div className={styles.solutionCopy}>
                      <p>{item.category}</p>
                      <h3>{item.name}</h3>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="deployment" className={styles.deployment}>
          <div className={shared.shell}>
            <SolutionSectionIntro className={styles.deploymentIntro} label="Deployment & governance" title="Run where your operations need it.">
              Choose a deployment based on site connectivity, data residency, integration requirements, and performance.
            </SolutionSectionIntro>
            <div className={styles.deploymentGrid}>
              {deployments.map((item) => (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={shared.section}>
          <div className={shared.shell}>
            <SolutionSectionIntro label="Implementation" title="Plan integration and governance together.">
              Scope the data connections, access controls, and operating workflows you need before deployment.
            </SolutionSectionIntro>
            <div className={styles.implementation}>
              <div><h3>Integration capabilities</h3><ul>{integrationCapabilities.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <div><h3>Governance capabilities</h3><ul>{governanceCapabilities.map((item) => <li key={item}>{item}</li>)}</ul></div>
            </div>
            <div className={styles.closing}>
              <div>
                <h2>What would you like to connect?</h2>
                <p>Bring your site layout, existing systems, or first use case to a conversation with our team.</p>
              </div>
              <Link className={shared.primary} href="/contact">Discuss your use case</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
