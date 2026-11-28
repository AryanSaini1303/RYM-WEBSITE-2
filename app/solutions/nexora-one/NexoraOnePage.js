"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WorkflowPanel from "../../components/WorkflowPanel";
import ScrollSteps, { useScrollSteps } from "../../components/ScrollSteps";
import SolutionSectionIntro from "../../components/SolutionSectionIntro";
import SolutionResources from "../../components/SolutionResources";
import NexoraDemo from "./NexoraDemo";
import styles from "../../components/SolutionDetail.module.css";

const workflowImages = "/solutions/nexora-workflow";

const steps = [
  {
    step: "01",
    process: "Connect",
    heading: "Bring business records into one view",
    image: "01-connect",
    alt: "An operations analyst looking at connected customer, workforce, and order records.",
    detail: "Connect supported CRM, HRM, ERP, and operational data sources through enterprise integrations.",
  },
  {
    step: "02",
    process: "Manage",
    heading: "Move leads through the sales pipeline",
    image: "02-manage",
    alt: "A sales manager reviewing opportunity cards in a visual sales pipeline.",
    detail: "Track leads, customer records, pipeline stages, and follow-ups in context.",
  },
  {
    step: "03",
    process: "Coordinate",
    heading: "Plan team capacity and delivery",
    image: "03-coordinate",
    alt: "A team lead viewing a project board and workforce schedule.",
    detail: "Use workforce and attendance information alongside tasks, owners, and project milestones.",
  },
  {
    step: "04",
    process: "Procure",
    heading: "Connect stock visibility with purchasing",
    image: "04-procure",
    alt: "An inventory coordinator checking stock and purchase information on a tablet.",
    detail: "Review inventory records, coordinate purchase requests, and track procurement activity.",
  },
  {
    step: "05",
    process: "Analyse",
    heading: "Spot trends across departments",
    image: "05-analyse",
    alt: "An analyst reviewing a trend chart and an operational summary.",
    detail: "Use AI-assisted summaries and performance analysis to surface trends in connected business data.",
  },
  {
    step: "06",
    process: "Review",
    heading: "Review performance and agree on follow-ups",
    image: "06-review",
    alt: "Two managers reviewing an operational scorecard and a next action.",
    detail: "Use role-based dashboards, reporting, and workflow assistance to prioritise the next action.",
  },
];

const capabilities = [
  {
    title: "CRM & Sales Pipeline",
    desc: "Customer relationship management and sales pipeline management.",
  },
  {
    title: "Lead & Customer Management",
    desc: "Connected lead and customer management workflows.",
  },
  {
    title: "Human Resource Management (HRM)",
    desc: "Human resource management and employee attendance.",
  },
  {
    title: "Task & Project Management",
    desc: "Task management and project workflows.",
  },
  {
    title: "Inventory & Procurement",
    desc: "Inventory and procurement management workflows.",
  },
  {
    title: "Operational Dashboards",
    desc: "Operational dashboards, notifications and reporting.",
  },
  {
    title: "AI-Powered Summaries",
    desc: "AI-assisted summaries of connected business operations.",
  },
  {
    title: "Performance Analysis",
    desc: "AI-assisted business performance analysis.",
  },
  {
    title: "Trend Detection",
    desc: "Identification of trends across connected business data.",
  },
  {
    title: "Workflow Assistance",
    desc: "AI-assisted management and operational workflows.",
  },
  {
    title: "Role-Based Business Intelligence",
    desc: "Role-based business intelligence and operational insights.",
  },
];

const deployments = [
  {
    title: "Cloud / SaaS",
    desc: "Managed deployments with standard enterprise connectivity.",
    points: [
      "Managed cloud infrastructure",
      "Centralised multi-department access",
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
    desc: "Deployment architecture based on customer requirements and operational conditions.",
    points: [
      "Flexible module placement",
      "Resilient enterprise synchronisation",
      "Role-based access governance",
    ],
  },
];

const architectureLayers = [
  { label: "Business systems", title: "Bring together operational records", items: ["CRM and sales records", "HRM and attendance data", "ERP, inventory, and procurement records"] },
  { label: "Integrations", title: "Connect approved data sources", items: ["Enterprise APIs", "Supported business and operational systems"] },
  { label: "Intelligence", title: "DivyaDrishti AI 360", items: ["AI-assisted operational summaries", "Performance analysis and trend detection"] },
  { label: "Workflows", title: "Coordinate work across teams", items: ["Task and project workflows", "Management and operational workflow assistance"] },
  { label: "Reporting", title: "Give teams the views they need", items: ["Role-based dashboards and reporting", "Operational notifications"] },
];

const useCases = [
  {
    sector: "Sales and account teams",
    items: ["Lead and customer management", "Pipeline stage and follow-up visibility", "Sales performance reporting"],
  },
  {
    sector: "People and delivery teams",
    items: ["Employee and attendance management", "Task assignment and project coordination", "Role-based operational dashboards"],
  },
  {
    sector: "Inventory and procurement teams",
    items: ["Stock visibility and purchase workflows", "Procurement coordination", "AI-assisted summaries across connected records"],
  },
];

const faqs = [
  {
    q: "Can Nexora One connect to our existing business systems?",
    a: "Nexora One can connect compatible CRM, HRM, ERP, and other business systems through enterprise integrations. Available interfaces depend on the systems in use.",
  },
  {
    q: "Do we need to configure every module?",
    a: "Module configuration depends on your enterprise requirements. The CRM, HRM, ERP, and management workflows can be scoped around the teams involved.",
  },
  {
    q: "How does AI assist management teams?",
    a: "AI-assisted summaries and analysis can help teams identify trends and review performance across connected business data.",
  },
  {
    q: "Can teams see different dashboards?",
    a: "Role-based dashboards and reporting can provide different operational views for executives, sales, HR, procurement, and other teams.",
  },
  {
    q: "What deployment options are available?",
    a: "Cloud, on-premises, and hybrid or edge options can be evaluated based on connectivity, access governance, data residency, and enterprise requirements.",
  },
];

const previews = [
  { label: "Sales pipeline", step: steps[1], caption: "Review lead stages, opportunities, and commercial follow-ups in one view." },
  { label: "Performance analysis", step: steps[4], caption: "Inspect a sample trend alongside an AI-assisted operational summary." },
];

export default function NexoraOnePage() {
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
                <h1>Nexora <span>One</span></h1>
                <p className={styles.heroLead}>Connect the teams that run your business.</p>
                <p>Bring CRM, HRM, ERP, and management workflows together with AI-assisted summaries, analytics, and role-based reporting.</p>
                <div className={styles.actions}>
                  <Link className={styles.primary} href="/contact">Book a demo</Link>
                  <a className={styles.secondary} href="#workflow">Explore the workflow</a>
                </div>
                <ul className={styles.industries} aria-label="Example use cases">
                  <li>Sales</li>
                  <li>People operations</li>
                  <li>Procurement</li>
                </ul>
              </div>
              <figure className={styles.heroFigure}>
                <div className={styles.heroPhoto}>
                  <Image
                    src="/solutions/nexora-one.png"
                    alt="Illustrative Nexora One enterprise operations workspace"
                    fill
                    sizes="(max-width: 850px) 100vw, (max-width: 1264px) 57vw, 650px"
                    preload
                  />
                  <span className={styles.scan} aria-hidden="true" />
                </div>
                <figcaption><span>Illustrative enterprise workspace</span><span>CRM · HRM · ERP</span></figcaption>
              </figure>
            </div>
            <nav className={styles.sectionNav} aria-label="Nexora One sections">
              <a href="#workflow">Workflow</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#architecture">Architecture</a>
              <a href="#demo">Product preview</a>
            </nav>
          </div>
        </section>

        <section id="workflow" className={styles.section}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="How it works" title="From connected records to operational decisions.">
              Follow the work from connecting business systems to reviewing performance. Choose a stage to see how teams use Nexora One.
            </SolutionSectionIntro>
            <WorkflowPanel steps={steps} label="Nexora One stages" imageDirectory={workflowImages} />
          </div>
        </section>

        <section id="capabilities" className={styles.capabilities}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Capabilities" title="Bring fragmented business workflows together.">
              Coordinate customer records, workforce activity, projects, and procurement, then review the results through shared reporting.
            </SolutionSectionIntro>
            <section id="interactive-demo" aria-label="Nexora One business workflow"><NexoraDemo /></section>
            <div className={styles.capabilityGrid}>
              <figure className={styles.console + " " + styles.consoleSticky}>
                <Image
                  src={workflowImages + "/06-review.webp"}
                  alt={steps[5].alt}
                  width={1440}
                  height={810}
                  sizes="(max-width: 850px) 100vw, 50vw"
                />
                <figcaption>Illustrative role-based dashboard</figcaption>
              </figure>
              <div className={styles.accordion}>
                {capabilities.map((item, index) => (
                  <details key={item.title} name="nexora-capability" open={index === 0 ? true : undefined}>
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
            <SolutionSectionIntro label="Architecture & deployment" title="Connect existing systems to business intelligence.">
              Connect approved CRM, HRM, ERP, and enterprise data sources with reporting and workflow tools that fit your infrastructure.
            </SolutionSectionIntro>
            <ScrollSteps track={layerTrack} count={architectureLayers.length}>
              <div className={styles.architecture}>
                <div className={styles.layerList} role="group" aria-label="Nexora One system layers">
                  {architectureLayers.map((item, index) => (
                    <button
                      key={item.label}
                      type="button"
                      aria-pressed={activeLayer === index}
                      aria-controls="nexora-layer"
                      onClick={() => setActiveLayer(index)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className={styles.layerDetail} id="nexora-layer" aria-live="polite">
                  <div className={styles.swap} key={layer.label}>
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
            <p className={styles.deploymentNote}>Module configuration and deployment depend on enterprise systems, access requirements, and data policy.</p>
          </div>
        </section>

        <section id="demo" className={styles.demo}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Product preview" title="See how teams move from records to decisions.">
              Explore illustrated sales and performance views, or request a live demo for your enterprise workflows.
            </SolutionSectionIntro>
            <ScrollSteps track={previewTrack} count={previews.length}>
              <div className={styles.demoControls} role="group" aria-label="Nexora One product previews">
                {previews.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    aria-pressed={activePreview === index}
                    aria-controls="nexora-preview"
                    onClick={() => setActivePreview(index)}
                  >
                    {item.label}
                  </button>
                ))}
                <Link href="/contact">Request a live demo</Link>
              </div>
              <figure id="nexora-preview" className={styles.demoMedia} aria-live="polite">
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
          faqName="nexora-faq"
          featured={{
            label: "Configurable enterprise suite",
            title: "Configure Nexora One around your teams.",
            description: "Scope CRM, HRM, ERP, and AI-assisted reporting around the workflows your organisation needs.",
            href: "/contact",
            linkLabel: "Discuss configuration",
          }}
          closing={{
            title: "Planning a connected business operations deployment?",
            description: "Discuss your existing systems, team workflows, role-based access, and deployment requirements.",
          }}
        />
      </main>
      <Footer />
    </>
  );
}
