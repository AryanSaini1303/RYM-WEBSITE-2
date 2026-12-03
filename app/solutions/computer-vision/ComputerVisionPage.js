"use client";

import Image from "next/image";
import VisionDemo from "./VisionDemo";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WorkflowPanel from "../../components/WorkflowPanel";
import ScrollSteps, { useScrollSteps } from "../../components/ScrollSteps";
import SolutionSectionIntro from "../../components/SolutionSectionIntro";
import SolutionResources from "../../components/SolutionResources";
import styles from "../../components/SolutionDetail.module.css";

const modules = [
  {
    title: "Person & Object Detection",
    desc: "Detect people and relevant objects within monitored environments.",
  },
  {
    title: "PPE Detection",
    desc: "Identify personal protective equipment compliance within monitored operational areas.",
  },
  {
    title: "Safety-Zone & Intrusion Detection",
    desc: "Detect unauthorised entry and activity within defined safety zones.",
  },
  {
    title: "Crowd & Occupancy Analytics",
    desc: "Analyse crowd presence and occupancy within monitored locations.",
  },
  {
    title: "Face Recognition & Attendance",
    desc: "Support identity recognition and attendance workflows where legally permitted.",
  },
  {
    title: "Automatic Number Plate Recognition (ANPR)",
    desc: "Identify vehicle registration numbers from camera feeds.",
  },
  {
    title: "Vehicle & Material Classification",
    desc: "Identify and classify vehicles and materials based on visual information.",
  },
  {
    title: "Mineral Identification",
    desc: "Support visual identification and classification of minerals.",
  },
  {
    title: "Quality Inspection",
    desc: "Identify visual quality-related conditions within industrial processes.",
  },
  {
    title: "Zone Violation Detection",
    desc: "Detect activities that violate defined operational boundaries.",
  },
  {
    title: "Video Tampering Detection",
    desc: "Identify potential interference or tampering with video feeds.",
  },
  {
    title: "Computer Vision-Based Weighbridge Monitoring",
    desc: "Support vehicle positioning, weighment verification and operational monitoring.",
  },
  {
    title: "Computer Vision-Based Yard Monitoring",
    desc: "Monitor vehicles, assets and operational activities within yard environments.",
  },
];

const steps = [
  {
    step: "01",
    process: "Capture",
    heading: "Bring camera feeds together",
    image: "01-capture",
    alt: "An industrial CCTV camera looking over a warehouse entrance.",
    detail: "Collect video from IP CCTV, analog streams via encoders, optical line-scanners, and thermal cameras.",
  },
  {
    step: "02",
    process: "Process",
    heading: "Process video where it fits your site",
    image: "02-process",
    alt: "A compact edge computer with network cables inside an industrial control cabinet.",
    detail: "Process visual information on edge hardware, on-premises servers, or secure cloud infrastructure.",
  },
  {
    step: "03",
    process: "Detect & Classify",
    heading: "Identify activity in the camera view",
    image: "03-detect-classify",
    alt: "A warehouse camera view with detection boxes around a forklift and a worker.",
    detail: "Apply computer vision models to identify objects, people, number plates, and events such as boundary violations.",
  },
  {
    step: "04",
    process: "Interpret",
    heading: "Match detections to operational records",
    image: "04-interpret",
    alt: "A workstation display connecting a vehicle image to schedule and permit records.",
    detail: "Evaluate detected events against configured rules and correlate sightings with shift schedules, e-Waybills, and permit records.",
  },
  {
    step: "05",
    process: "Alert & Act",
    heading: "Route events to the right response",
    image: "05-alert-act",
    alt: "A supervisor checking an amber alert on a tablet near a safety barrier.",
    detail: "Send supervisor notifications and ERP updates, or trigger configured physical relays for sirens and boom barriers.",
  },
  {
    step: "06",
    process: "Visualise & Audit",
    heading: "Review events and supporting evidence",
    image: "06-visualise-audit",
    alt: "A monitor showing warehouse camera snapshots along an event timeline.",
    detail: "Review incidents through role-based dashboards, high-resolution photographic evidence, reports, and searchable audit logs.",
  },
];

const architectureLayers = [
  {
    layer: "Input Layer",
    items: ["CCTV Cameras", "Video Feeds", "Connected Operational Systems"],
  },
  {
    layer: "Intelligence Layer",
    items: ["Computer Vision", "Object Detection", "Classification", "Event Detection", "Anomaly Detection"],
  },
  {
    layer: "Workflow Layer",
    items: ["Alerts", "Escalations", "Operational Workflows"],
  },
  {
    layer: "Visibility Layer",
    items: ["Role-Based Dashboards", "Event Evidence", "Reports", "Audit Trails"],
  },
];

const industries = [
  {
    sector: "Mining & Minerals",
    items: ["Mineral identification", "Vehicle monitoring", "Weighbridge validation", "Surveillance and compliance monitoring"],
  },
  {
    sector: "Railways & Logistics",
    items: ["Wagon verification", "Yard activity monitoring", "Loading and unloading verification", "Safety monitoring"],
  },
  {
    sector: "Ports, ICDs & MMLPs",
    items: ["Container identification", "Vehicle movement monitoring", "Gate monitoring", "Asset visibility"],
  },
  {
    sector: "Manufacturing",
    items: ["PPE detection", "Safety monitoring", "Quality inspection", "Material tracking"],
  },
  {
    sector: "Warehousing",
    items: ["Inventory visibility", "Dock and bay monitoring", "Counting", "Movement analytics"],
  },
  {
    sector: "Infrastructure & Utilities",
    items: ["Site surveillance", "Asset monitoring", "Field operations monitoring"],
  },
  {
    sector: "Government",
    items: ["Field verification", "Centralised monitoring", "Auditable operational monitoring"],
  },
];

const deployments = [
  {
    title: "Cloud / SaaS",
    desc: "Managed deployments with standard enterprise connectivity.",
    points: ["Managed cloud infrastructure", "Automated model and security updates", "Standard enterprise API connectivity"],
  },
  {
    title: "On-Premises",
    desc: "Strict data-residency, security or air-gapped connectivity requirements.",
    points: ["100% on-site data residency", "Air-gapped operation without internet", "Local computational autonomy"],
  },
  {
    title: "Hybrid / Edge",
    desc: "Camera-heavy operations where low latency or local processing matters.",
    points: ["Sub-100ms local edge inference", "Bandwidth-optimized video processing", "Configurable enterprise synchronization"],
  },
];

const faqs = [
  {
    q: "Can the solution work with existing cameras?",
    a: "Yes. Integration depends on camera compatibility, video accessibility, site conditions and technical requirements. DivyaDrishti AI 360 supports standard RTSP and ONVIF streams from Hikvision, Dahua, Axis, CP Plus, FLIR and other major manufacturers with zero need to replace functional cameras.",
  },
  {
    q: "What deployment options are available?",
    a: "Cloud, on-premises, hybrid and edge deployment options can be evaluated according to operational requirements, bandwidth constraints, and corporate security policies.",
  },
  {
    q: "Can computer vision capabilities be configured for specific use cases?",
    a: "Modules and AI models can be adapted according to the agreed operational requirements and validated capabilities, including custom boundary zones, unique vehicle types, and domain-specific safety rules.",
  },
  {
    q: "Does the solution support alerts and operational workflows?",
    a: "Yes. The platform architecture includes alerts, escalations, approvals and workflow automation, including direct integration with sirens, boom barriers, supervisor dashboards, and enterprise ERP systems.",
  },
  {
    q: "Does the solution support face recognition?",
    a: "Face recognition and attendance capabilities must be implemented only where legally permitted and appropriately authorised in strict compliance with applicable regulatory and data protection frameworks.",
  },
];

const workflowImages = "/solutions/computer-vision-workflow";
const heroImage = "/solutions/computer-vision.webp";
const previewOptions = [
  { label: "Event review", step: steps[4], caption: "A supervisor reviews camera evidence before responding to a reported event." },
  { label: "Audit trail", step: steps[5], caption: "An event timeline brings together recorded evidence for later review." },
];

export default function ComputerVisionPage() {
  const [activeLayer, setActiveLayer, layerTrack] = useScrollSteps(architectureLayers.length);
  const [activePreview, setActivePreview, previewTrack] = useScrollSteps(previewOptions.length);
  const layer = architectureLayers[activeLayer];
  const preview = previewOptions[activePreview];

  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.shell}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.eyebrow}>Powered by DivyaDrishti AI 360</p>
                <h1 className={styles.heroTitleLong}>
                  Computer Vision <span>&amp; Video Analytics</span>
                </h1>
                <p className={styles.heroLead}>See what’s happening across your operations.</p>
                <p>Detect safety events, monitor vehicles and assets, and connect camera evidence to the teams and systems that need it.</p>
                <div className={styles.actions}>
                  <Link className={styles.primary} href="/contact">Book a demo</Link>
                  <a className={styles.secondary} href="#interactive-demo">Explore the interactive demo</a>
                </div>
                <ul className={styles.industries} aria-label="Example industries">
                  <li>Mining &amp; Minerals</li>
                  <li>Manufacturing</li>
                  <li>Warehousing</li>
                </ul>
              </div>
              <figure className={styles.heroFigure}>
                <div className={styles.heroPhoto}>
                  <Image
                    src={heroImage}
                    alt="An industrial camera monitoring a manufacturing floor"
                    fill
                    sizes="(max-width: 850px) 100vw, (max-width: 1264px) 57vw, 650px"
                    preload
                  />
                  <span className={styles.scan} aria-hidden="true" />
                </div>
                <figcaption><span>Illustrative manufacturing view</span><span>Camera feeds · Event detection</span></figcaption>
              </figure>
            </div>
            <nav className={styles.sectionNav} aria-label="Computer Vision sections">
              <a href="#workflow">Workflow</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#architecture">Architecture</a>
              <a href="#demo">Product preview</a>
            </nav>
          </div>
        </section>

        <section id="workflow" className={styles.section}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="How it works" title="From camera feed to action.">
              Follow an event from camera capture to audit. Choose a stage to see what the system does.
            </SolutionSectionIntro>
            <WorkflowPanel steps={steps} label="Computer vision stages" imageDirectory={workflowImages} />
          </div>
        </section>

        <section id="capabilities" className={styles.capabilities}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Capabilities" title="Turn camera feeds into operational evidence.">
              Move beyond manual monitoring with tools that detect safety exceptions, track assets and vehicles, and record the evidence behind each event.
            </SolutionSectionIntro>
            <section id="interactive-demo" aria-label="Interactive computer vision demo"><VisionDemo /></section>
            <div className={styles.capabilityGrid}>
              <figure className={styles.console + " " + styles.consoleSticky}>
                <Image
                  src={workflowImages + "/" + steps[2].image + ".webp"}
                  alt={steps[2].alt}
                  width={1440}
                  height={810}
                  sizes="(max-width: 850px) 100vw, 50vw"
                />
                <figcaption>Illustrative object detection view</figcaption>
              </figure>
              <div className={styles.accordion}>
                {modules.map((item, index) => (
                  <details key={item.title} name="computer-vision-capability" open={index === 0 ? true : undefined}>
                    <summary>{item.title}<span aria-hidden="true" /></summary>
                    <p>{item.desc}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="architecture" className={styles.section}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Architecture & deployment" title="Connect existing cameras to your operations.">
              Use compatible camera infrastructure and enterprise systems to connect detection, alerts, evidence, and reporting.
            </SolutionSectionIntro>
            <ScrollSteps track={layerTrack} count={architectureLayers.length}>
              <div className={styles.architecture}>
                <div className={styles.layerList} role="group" aria-label="Computer vision system layers">
                  {architectureLayers.map((item, index) => (
                    <button
                      key={item.layer}
                      type="button"
                      aria-pressed={activeLayer === index}
                      aria-controls="computer-vision-layer"
                      onClick={() => setActiveLayer(index)}
                    >
                      {item.layer}
                    </button>
                  ))}
                </div>
                <div className={styles.layerDetail} id="computer-vision-layer" aria-live="polite">
                  <div className={styles.swap} key={layer.layer}>
                    <h3>{layer.layer}</h3>
                    <ul>{layer.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                </div>
              </div>
            </ScrollSteps>
            <div className={styles.accordion + " " + styles.diagram}>
              <details>
                <summary>View the system diagram<span aria-hidden="true" /></summary>
                <Image
                  src="/solutions/computer-vision-architecture.webp"
                  alt="System diagram showing camera inputs, vision analysis, operational workflows, and dashboard oversight"
                  width={1376}
                  height={768}
                  sizes="(max-width: 850px) 100vw, 832px"
                />
              </details>
            </div>
            <div className={styles.deployment}>
              {deployments.map((item) => (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              ))}
            </div>
            <p className={styles.deploymentNote}>Final architecture depends on site conditions, data policy, integrations, and performance requirements.</p>
          </div>
        </section>

        <section id="demo" className={styles.demo}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Product preview" title="From an alert to an audit trail.">
              Explore how supervisors can review an alert, inspect camera evidence, and revisit a recorded event.
            </SolutionSectionIntro>
            <ScrollSteps track={previewTrack} count={previewOptions.length}>
              <div className={styles.demoControls} role="group" aria-label="Product preview examples">
                {previewOptions.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    aria-pressed={activePreview === index}
                    aria-controls="computer-vision-preview"
                    onClick={() => setActivePreview(index)}
                  >
                    {item.label}
                  </button>
                ))}
                <Link href="/contact">Request a live demo</Link>
              </div>
              <figure id="computer-vision-preview" className={styles.demoMedia} aria-live="polite">
                <Image
                  key={preview.step.image}
                  src={workflowImages + "/" + preview.step.image + ".webp"}
                  alt={preview.step.alt}
                  width={1440}
                  height={810}
                  sizes="(max-width: 1100px) 100vw, 1056px"
                />
                <figcaption>Illustrative example. {preview.caption}</figcaption>
              </figure>
            </ScrollSteps>
          </div>
        </section>

        <SolutionResources
          useCases={industries}
          faqs={faqs}
          faqName="computer-vision-faq"
          featured={{
            label: "Case studies",
            title: "Computer vision in industrial operations.",
            description: "Explore applications in operational monitoring, safety, and asset visibility.",
          }}
          closing={{
            title: "Planning a computer vision deployment?",
            description: "Discuss your camera coverage, site requirements, and enterprise integrations with our team.",
          }}
        />
      </main>
      <Footer />
    </>
  );
}
