"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WorkflowPanel from "../../components/WorkflowPanel";
import ScrollSteps, { useScrollSteps } from "../../components/ScrollSteps";
import SolutionVideo from "../../components/SolutionVideo";
import SolutionSectionIntro from "../../components/SolutionSectionIntro";
import WeighbridgeDemo from "./WeighbridgeDemo";
import styles from "../../components/SolutionDetail.module.css";

const workflowSteps = [
  {
    step: "01",
    process: "Approach",
    heading: "Monitor the approach lane",
    image: "01-approach",
    alt: "A yellow haul truck approaching a weighbridge gantry along a marked lane.",
    detail: "Entry sensors and approach cameras detect incoming haulage vehicle before deck entry.",
  },
  {
    step: "02",
    process: "Identify",
    heading: "Read the vehicle registration",
    image: "02-identify",
    alt: "A machine-vision outline highlighting the haul truck’s front registration plate.",
    detail: "Automated number-plate recognition captures vehicle registration and links transit ID.",
  },
  {
    step: "03",
    process: "Validate",
    heading: "Check wheel and axle placement",
    image: "03-validate",
    alt: "Side view of a haul truck with its wheels inside the highlighted weigh deck boundary.",
    detail: "Computer vision verifies full-axle placement and checks for off-deck or irregular positioning.",
  },
  {
    step: "04",
    process: "Weigh",
    heading: "Capture the stable weight",
    image: "04-weigh",
    alt: "A weighbridge indicator showing a sample weight while the truck waits on the deck.",
    detail: "Stabilised weighbridge reading is captured alongside multi-angle visual evidence.",
  },
  {
    step: "05",
    process: "Correlate",
    heading: "Match weight and permit records",
    image: "05-correlate",
    alt: "An operator monitor showing vehicle, weight, and permit records together.",
    detail: "Weight, vehicle identity, and permit/Rawanna data are cross-checked in real time.",
  },
  {
    step: "06",
    process: "Act",
    heading: "Route exceptions for review",
    image: "06-act",
    alt: "A supervisor reviewing an amber exception alert and a camera image of a truck wheel.",
    detail: "Valid weighments proceed automatically; anomalies trigger alerts and supervisor review.",
  },
  {
    step: "07",
    process: "Audit",
    heading: "Retain the evidence and event log",
    image: "07-audit",
    alt: "An evidence timeline showing camera snapshots from successive stages of a weighment.",
    detail: "Complete visual proof, telemetry, and transaction logs are archived for auditability.",
  },
];

const capabilities = [
  {
    tag: "Identification",
    title: "ANPR and vehicle identification.",
    desc: "Automated number-plate recognition and visual vehicle identification across approach and exit lanes.",
  },
  {
    tag: "Positioning",
    title: "Vehicle position and alignment validation.",
    desc: "Verify that axles and wheels are properly seated within the weighbridge deck before weight capture.",
  },
  {
    tag: "Gate & Lane",
    title: "Entry and exit event capture.",
    desc: "Timestamped visual tracking of every vehicle entering and exiting the weighbridge zone.",
  },
  {
    tag: "Integrity",
    title: "Visual checks for irregular positioning or tampering.",
    desc: "Detect off-deck wheels, tailgating, partial weighments, or camera/feed interference.",
  },
  {
    tag: "Correlation",
    title: "Weight and transaction correlation.",
    desc: "Bind captured weighment readings directly to vehicle identity, transit permits, and ERP records.",
  },
  {
    tag: "Operations",
    title: "Exception workflows.",
    desc: "Automated escalation, hold triggers, and supervisor approval queues for flagged weighments.",
  },
  {
    tag: "Compliance",
    title: "Dashboards and audit trail.",
    desc: "Role-based operational dashboards backed by searchable photographic evidence and transaction logs.",
  },
];

const architectureLayers = [
  {
    badge: "Field Layer",
    title: "Cameras, sensors and weighbridge systems.",
    items: ["ANPR & overview cameras", "Positioning sensors", "Weighbridge controllers & indicators"],
  },
  {
    badge: "Compute Layer",
    title: "Edge and cloud processing layer.",
    items: ["Low-latency edge inference", "Local buffering & resilience", "Encrypted cloud synchronization"],
  },
  {
    badge: "Intelligence Layer",
    title: "DivyaDrishti AI 360 intelligence platform.",
    items: ["ANPR & vehicle recognition", "Axle alignment validation", "Tamper & exception detection"],
  },
  {
    badge: "Integration Layer",
    title: "Mining and CSM software integrations.",
    items: ["Mining & CSM software APIs", "Rawanna generation validation", "ERP & dispatch systems"],
  },
  {
    badge: "Visibility Layer",
    title: "Operational dashboards and end users.",
    items: ["Site operator consoles", "Central command dashboards", "Audit & compliance teams"],
  },
];

const deployments = [
  {
    title: "Cloud / SaaS",
    desc: "Managed deployments with standard enterprise connectivity.",
    points: [
      "Managed cloud infrastructure",
      "Centralised multi-site visibility",
      "Standard enterprise API connectivity",
    ],
  },
  {
    title: "On-Premises",
    desc: "Strict data-residency, security or air-gapped connectivity requirements.",
    points: [
      "100% on-site data residency",
      "Air-gapped operation support",
      "Local computational autonomy",
    ],
  },
  {
    title: "Hybrid / Edge",
    desc: "Camera-heavy operations where low latency or local processing matters.",
    points: [
      "Low-latency local edge inference",
      "Bandwidth-optimised video handling",
      "Resilient sync with central systems",
    ],
  },
];


const heroImage = "/solutions/weighbridge-ai-hero.webp";
const dashboardImage = "/solutions/weighbridge-ai-dashboard.webp";
const demoVideo = "/solutions/weighbridge-ai-demo.mp4";

export default function WeighbridgeAIPage() {
  const [activeLayer, setActiveLayer, layerTrack] = useScrollSteps(architectureLayers.length);
  const [demo, setDemo] = useState("video");
  const layer = architectureLayers[activeLayer];

  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.shell}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.eyebrow}>Powered by DivyaDrishti AI 360</p>
                <h1>Weighbridge <span>AI</span></h1>
                <p className={styles.heroLead}>See what happened at every weighment.</p>
                <p>Verify vehicle identity and positioning, match the weight to the transaction, and retain visual evidence for review.</p>
                <div className={styles.actions}>
                  <Link className={styles.primary} href="/contact">Book a demo</Link>
                  <a className={styles.secondary} href="#workflow">Explore the workflow</a>
                </div>
                <ul className={styles.industries} aria-label="Industries">
                  <li>Mining &amp; Minerals</li>
                  <li>Ports, ICDs &amp; MMLPs</li>
                </ul>
              </div>

              <figure className={styles.heroFigure}>
                <div className={styles.heroPhoto}>
                  <Image src={heroImage} alt="Illustration of a haulage truck on an industrial weighbridge" fill sizes="(max-width: 850px) 100vw, 58vw" preload />
                  <span className={styles.scan} aria-hidden="true" />
                </div>
                <figcaption><span>Illustrative weighbridge view</span><span>Vehicle ID · Axle position</span></figcaption>
              </figure>
            </div>
            <nav className={styles.sectionNav} aria-label="Weighbridge AI sections">
              <a href="#workflow">Workflow</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#architecture">Architecture</a>
              <a href="#demo">Product demo</a>
            </nav>
          </div>
        </section>

        <section id="workflow" className={styles.section}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="How it works" title="From approach to audit.">
              Follow a weighment through seven checks and handoffs. Choose a stage to see what the system captures or verifies.
            </SolutionSectionIntro>
            <WorkflowPanel
              steps={workflowSteps}
              label="Weighment stages"
              imageDirectory="/solutions/weighbridge-workflow"
            />
          </div>
        </section>

        <section id="capabilities" className={styles.capabilities}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Capabilities" title="Close the gaps in manual weighment.">
              Bring camera evidence, weight readings and transaction records together so operators can spot exceptions and auditors can trace them.
            </SolutionSectionIntro>
            <section id="interactive-demo" aria-label="Weighbridge AI animation"><WeighbridgeDemo /></section>
            <div className={styles.capabilityGrid}>
              <figure className={styles.console}>
                <Image src={dashboardImage} alt="Illustrative weighment dashboard with camera views and transaction information" width={1536} height={960} sizes="(max-width: 850px) 100vw, 50vw" />
                <figcaption>Operator console preview</figcaption>
              </figure>
              <div className={styles.accordion}>
                {capabilities.map((capability, index) => (
                  <details key={capability.tag} name="weighbridge-capability" open={index === 0 ? true : undefined}>
                    <summary>{capability.title.replace(/\.$/, "")}<span aria-hidden="true" /></summary>
                    <p>{capability.desc}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="architecture" className={styles.section}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Architecture &amp; deployment" title="From the deck to your operations team.">
              Connect cameras and weighbridge controllers with mining, CSM, ERP and dispatch systems. Return validation during Rawanna generation where applicable.
            </SolutionSectionIntro>
            <ScrollSteps track={layerTrack} count={architectureLayers.length}>
              <div className={styles.architecture}>
                <div className={styles.layerList} role="group" aria-label="System layers">
                  {architectureLayers.map((item, index) => (
                    <button type="button" key={item.badge} aria-pressed={activeLayer === index} aria-controls="weighment-layer" onClick={() => setActiveLayer(index)}>{item.badge}</button>
                  ))}
                </div>
                <div className={styles.layerDetail} id="weighment-layer" aria-live="polite">
                  <div className={styles.swap} key={layer.badge}>
                    <h3>{layer.title}</h3>
                    <ul>{layer.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                </div>
              </div>
            </ScrollSteps>
            <div className={styles.deployment}>
              {deployments.map((item) => (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              ))}
            </div>
            <p className={styles.deploymentNote}>Final architecture depends on site conditions, data policy, integrations and performance requirements.</p>
          </div>
        </section>

        <section id="demo" className={styles.demo}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Product demonstration" title="See it from the operator’s seat.">
              Watch the walkthrough, inspect the dashboard preview, or book a session to discuss your weighbridge layout and integrations.
            </SolutionSectionIntro>
            <div className={styles.demoControls} role="group" aria-label="Demo format">
              <button type="button" onClick={() => setDemo("video")} aria-pressed={demo === "video"} aria-controls="weighbridge-demo">Walkthrough video</button>
              <button type="button" onClick={() => setDemo("dashboard")} aria-pressed={demo === "dashboard"} aria-controls="weighbridge-demo">Dashboard preview</button>
              <Link href="/contact">Request a live demo</Link>
            </div>
            <div id="weighbridge-demo" className={styles.demoMedia}>
              {demo === "video" ? (
                <SolutionVideo poster={heroImage} src={demoVideo} label="Weighbridge AI walkthrough" />
              ) : (
                <Image src={dashboardImage} alt="Weighbridge AI operator dashboard preview" width={1536} height={960} sizes="(max-width: 1200px) 100vw, 1180px" />
              )}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.shell}>
            <div className={styles.caseStudy}>
              <div>
                <p className={styles.eyebrow}>Case study</p>
                <h2>Rajasthan Weighbridge AI</h2>
                <p>Rajasthan Department of Mines &amp; Geology</p>
              </div>
              <Link className={styles.outline} href="/case-studies">Browse case studies</Link>
            </div>
            <div className={styles.closing}>
              <div>
                <h2>Planning a weighbridge deployment?</h2>
                <p>Discuss your lane layout, camera coverage and transaction systems with our team.</p>
              </div>
              <Link className={styles.primary} href="/contact">Discuss your site</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
