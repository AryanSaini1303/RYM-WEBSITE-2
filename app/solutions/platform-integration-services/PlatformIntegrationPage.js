"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WorkflowPanel from "../../components/WorkflowPanel";
import ScrollSteps, { useScrollSteps } from "../../components/ScrollSteps";
import SolutionSectionIntro from "../../components/SolutionSectionIntro";
import SolutionResources from "../../components/SolutionResources";
import IntegrationReplay from "./IntegrationReplay";
import styles from "../../components/SolutionDetail.module.css";

const workflowImages = "/solutions/integration-workflow";

const steps = [
  {
    step: "01",
    process: "Assess",
    heading: "Map the site and agree on the first use case",
    image: "01-assess",
    alt: "Integration engineers reviewing a site plan beside the plant floor.",
    detail: "Review existing operational and enterprise systems, available data, and the workflow the first integration needs to support.",
  },
  {
    step: "02",
    process: "Connect",
    heading: "Connect approved systems and data feeds",
    image: "02-connect",
    alt: "An engineer checking connections in an industrial network cabinet.",
    detail: "Connect approved APIs, enterprise systems, industrial controls, or camera feeds according to the agreed integration scope.",
  },
  {
    step: "03",
    process: "Configure",
    heading: "Configure models, dashboards, and workflows",
    image: "03-configure",
    alt: "An integration engineer reviewing a workflow diagram beside a camera feed.",
    detail: "Adapt AI models where needed and configure dashboards, alerts, escalations, approvals, and task assignments to suit the operation.",
  },
  {
    step: "04",
    process: "Validate",
    heading: "Check the integration against the site workflow",
    image: "04-validate",
    alt: "Commissioning engineers comparing an industrial sensor feed with an enterprise record.",
    detail: "Verify that records and signals flow between systems and that the configured workflow supports the intended operating scenario.",
  },
  {
    step: "05",
    process: "Deploy",
    heading: "Deploy in the environment that fits the site",
    image: "05-deploy",
    alt: "A rugged edge server installed alongside industrial plant equipment.",
    detail: "Use cloud, on-premises, hybrid, or edge deployment based on connectivity, processing, and security requirements.",
  },
  {
    step: "06",
    process: "Support",
    heading: "Monitor and maintain the deployment",
    image: "06-support",
    alt: "A supervisor reviewing a monitoring dashboard in an industrial control room.",
    detail: "Support and maintain the platform after deployment, and evaluate additional modules as operational needs change.",
  },
];

const capabilities = [
  {
    title: "Edge Appliance Commissioning",
    desc: "Install and commission edge appliances on site, and configure CCTV and IP cameras over RTSP/ONVIF so video is processed locally.",
  },
  {
    title: "PLC & SCADA Integration",
    desc: "Send PLC relay triggers (for example to a boom barrier) and exchange data with SCADA in both directions through tags.",
  },
  {
    title: "Custom Enterprise Connectors",
    desc: "Build connectors to SAP, Oracle and other ERP systems, and to FOIS where authorised and available.",
  },
  {
    title: "Field Hardware Integration",
    desc: "Connect weighbridges and load-cells, optical scanners, CCTV networks and proprietary hardware controllers.",
  },
  {
    title: "Air-Gapped Security & Network Hardening",
    desc: "Deploy on-premises or fully air-gapped, with local network hardening so video, models and records stay on site.",
  },
  {
    title: "Custom AI Model Adaptation",
    desc: "Adapt AI models to specific operational requirements and use cases.",
  },
  {
    title: "Dashboard & Workflow Configuration",
    desc: "Configure operational dashboards, alerts, escalations, approvals and task assignments.",
  },
  {
    title: "Support & Maintenance",
    desc: "Platform support and maintenance services after deployment.",
  },
];

const connectedSystems = [
  "Enterprise APIs.",
  "ERP systems (SAP, Oracle).",
  "CRM systems.",
  "SCADA systems.",
  "PLCs and relay I/O.",
  "Weighbridges and load-cells.",
  "Optical scanners.",
  "IoT platforms.",
  "CCTV and video systems.",
  "Cameras and sensors.",
  "GPS and telematics.",
  "Machine signals.",
  "FOIS, where authorised.",
  "Proprietary hardware controllers.",
];

const deployments = [
  {
    title: "Cloud / SaaS",
    desc: "Managed deployments with standard enterprise connectivity.",
    points: [
      "Managed cloud infrastructure",
      "Centralised multi-site governance",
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
      "Bandwidth-optimised video processing",
      "Resilient sync with enterprise systems",
    ],
  },
];

const architectureLayers = [
  { label: "Perception", title: "Capture activity in the field", items: ["Cameras, CCTV, and sensors", "GPS, telematics, and machine signals"] },
  { label: "Data & integration", title: "Connect operational and enterprise systems", items: ["Enterprise APIs, ERP, and CRM", "SCADA, IoT, and other approved integrations"] },
  { label: "Intelligence", title: "Interpret events, documents, and patterns", items: ["Computer vision, classification, and anomaly detection", "OCR, intelligent document processing, and AI analytics"] },
  { label: "Workflow & action", title: "Route insight into operational workflows", items: ["Alerts and escalations", "Approvals, task assignments, and workflow automation"] },
  { label: "Command & visibility", title: "Give teams the operational view they need", items: ["Role-based dashboards, maps, and asset views", "Reports and audit trails"] },
  { label: "Deployment & governance", title: "Run the platform within the agreed environment", items: ["Cloud, on-premises, hybrid, and edge options", "Access control and monitoring"] },
];

const useCases = [
  { sector: "Industrial operations", items: ["Trigger PLC relays and sync SCADA tags", "Bring camera events into operating workflows", "Support site or edge deployments"] },
  { sector: "Enterprise systems", items: ["Connect ERP and CRM records through APIs", "Configure workflow approvals and task assignments", "Build role-based operational dashboards"] },
  { sector: "Logistics and multi-site oversight", items: ["Connect GPS, telematics, and asset feeds", "Evaluate FOIS where authorised and available", "Review connected sites through shared reporting"] },
];

const faqs = [
  { q: "Can the platform connect to systems we already use?", a: "Compatible enterprise and operational systems can be integrated through approved APIs or interfaces. Scope depends on the systems, data, and permissions available at the site." },
  { q: "Can we start with a single use case?", a: "Yes. DivyaDrishti AI 360 is modular, so the first deployment can focus on one workflow and expand as requirements change." },
  { q: "Can models, dashboards, and workflows be adapted?", a: "The service can adapt AI models and configure dashboards, alerts, approvals, and task assignments around agreed operating requirements." },
  { q: "Where can the platform run?", a: "Cloud, on-premises, hybrid, and edge deployment options can be evaluated based on latency, connectivity, security, and data residency requirements." },
  { q: "Can it run without internet access?", a: "Yes. On-premises and air-gapped deployments are supported, with local processing and a hardened local network. Links to outside systems such as FOIS are set up only where authorised." },
  { q: "Which industrial interfaces do you work with?", a: "Typical scopes include CCTV over RTSP/ONVIF, PLC relay triggers, bidirectional SCADA integration, weighbridges, and custom connectors for SAP, Oracle and FOIS. The final list depends on the systems at your site." },
  { q: "Is support available after implementation?", a: "RYM provides platform support and maintenance services. The support scope can be agreed as part of the implementation." },
];

const previews = [
  { label: "Workflow configuration", step: steps[2], caption: "See how a site event can be routed through a rule, alert, or approval." },
  { label: "Integration validation", step: steps[3], caption: "See how a plant signal can be checked against the corresponding record before deployment." },
];

export default function PlatformIntegrationPage() {
  const [activeLayer, setActiveLayer, layerTrack] = useScrollSteps(architectureLayers.length);
  const [activePreview, setActivePreview, previewTrack] = useScrollSteps(previews.length);
  const layer = architectureLayers[activeLayer];
  const preview = previews[activePreview];

  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.shell}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.eyebrow}>Powered by DivyaDrishti AI 360</p>
                <h1 className={styles.heroTitleLong}>Platform &amp; <span>Integration Services</span></h1>
                <p className={styles.heroLead}>Connect cameras, PLCs, SCADA and ERP to one AI platform, on your site.</p>
                <p>Enterprise engineering and edge deployment that connects legacy industrial systems, SCADA, PLCs and CCTV with DivyaDrishti AI 360 and your ERP, including on-premises and air-gapped deployments.</p>
                <div className={styles.actions}>
                  <Link className={styles.primary} href="/contact">Request a technical consultation</Link>
                  <a className={styles.secondary} href="#workflow">Explore the workflow</a>
                </div>
                <ul className={styles.industries} aria-label="Example integrations">
                  <li>CCTV · RTSP/ONVIF</li>
                  <li>PLCs &amp; SCADA</li>
                  <li>SAP, Oracle &amp; FOIS</li>
                  <li>Air-gapped ready</li>
                </ul>
              </div>
              <figure className={styles.heroFigure}>
                <div className={styles.heroPhoto}>
                  <Image
                    src="/solutions/platform-integration-services.webp"
                    alt="Illustrative industrial platform integration workspace"
                    fill
                    sizes="(max-width: 850px) 100vw, (max-width: 1264px) 57vw, 650px"
                    preload
                  />
                  <span className={styles.scan} aria-hidden="true" />
                </div>
                <figcaption><span>Illustrative integration workspace</span><span>Field systems · Edge · AI · ERP</span></figcaption>
              </figure>
            </div>
            <nav className={styles.sectionNav} aria-label="Platform Integration Services sections">
              <a href="#workflow">Workflow</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#architecture">Architecture</a>
              <a href="#demo">Product preview</a>
            </nav>
          </div>
        </section>

        <section id="workflow" className={styles.section}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="How it works" title="From site assessment to live operations.">
              Follow a typical implementation from the first use case through deployment and support.
            </SolutionSectionIntro>
            <WorkflowPanel steps={steps} label="Platform Integration Services stages" imageDirectory={workflowImages} />
          </div>
        </section>

        <section id="capabilities" className={styles.capabilities}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Capabilities" title="One site event, every system in step.">
              Follow one truck through the gate: the camera and weighbridge feed an on-site edge appliance, the AI pipeline checks the ERP record, the PLC opens the barrier, SCADA is updated, and the ERP receipt is reconciled, all inside an air-gapped site network.
            </SolutionSectionIntro>
            <section id="interactive-demo" aria-label="Platform integration workflow replay"><IntegrationReplay /></section>
            <div className={styles.capabilityGrid}>
              <figure className={styles.console + " " + styles.consoleSticky}>
                <Image
                  src={workflowImages + "/03-configure.webp"}
                  alt={steps[2].alt}
                  width={1440}
                  height={810}
                  sizes="(max-width: 850px) 100vw, 50vw"
                />
                <figcaption>Illustrative integration configuration view</figcaption>
              </figure>
              <div className={styles.accordion}>
                {capabilities.map((item, index) => (
                  <details key={item.title} name="integration-capability" open={index === 0 ? true : undefined}>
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
            <SolutionSectionIntro label="Architecture & deployment" title="From field signals to operational decisions.">
              Connect physical activity, enterprise records, and AI workflows in an architecture that fits your infrastructure.
            </SolutionSectionIntro>
            <ScrollSteps track={layerTrack} count={architectureLayers.length}>
              <div className={styles.architecture}>
                <div className={styles.layerList} role="group" aria-label="Platform Integration Services system layers">
                  {architectureLayers.map((item, index) => (
                    <button
                      key={item.label}
                      type="button"
                      aria-pressed={activeLayer === index}
                      aria-controls="integration-layer"
                      onClick={() => setActiveLayer(index)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className={styles.layerDetail} id="integration-layer" aria-live="polite">
                  <div className={styles.swap} key={layer.label}>
                    <h3>{layer.title}</h3>
                    <ul>{layer.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                </div>
              </div>
            </ScrollSteps>
            <div className={styles.accordion + " " + styles.diagram}>
              <details>
                <summary>View connected systems<span aria-hidden="true" /></summary>
                <ul className="grid gap-2 pb-4 pl-6 text-[#506174] sm:grid-cols-2">
                  {connectedSystems.map((system) => <li key={system} className="list-disc">{system.replace(/\.$/, "")}</li>)}
                </ul>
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
            <SolutionSectionIntro label="Product preview" title="See how an integration takes shape.">
              Compare illustrated examples of workflow configuration and integration validation, or discuss your own systems with the team.
            </SolutionSectionIntro>
            <ScrollSteps track={previewTrack} count={previews.length}>
              <div className={styles.demoControls} role="group" aria-label="Platform Integration Services product previews">
                {previews.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    aria-pressed={activePreview === index}
                    aria-controls="integration-preview"
                    onClick={() => setActivePreview(index)}
                  >
                    {item.label}
                  </button>
                ))}
                <Link href="/contact">Discuss an integration</Link>
              </div>
              <figure id="integration-preview" className={styles.demoMedia} aria-live="polite">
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
          useCases={useCases}
          faqs={faqs}
          faqName="integration-faq"
          featured={{
            label: "Modular platform adoption",
            title: "Start with one use case and expand.",
            description: "Start with an agreed operational problem, then add connected systems or intelligence modules as the work expands.",
            href: "/contact",
            linkLabel: "Scope an integration",
          }}
          closing={{
            title: "Planning a platform integration?",
            description: "Discuss your existing systems, site requirements, deployment options, and implementation support.",
          }}
        />
      </main>
      <Footer />
    </>
  );
}
