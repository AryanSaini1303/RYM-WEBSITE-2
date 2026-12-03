"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WorkflowPanel from "../../components/WorkflowPanel";
import ScrollSteps, { useScrollSteps } from "../../components/ScrollSteps";
import SolutionSectionIntro from "../../components/SolutionSectionIntro";
import SolutionResources from "../../components/SolutionResources";
import AnalystDemo from "./AnalystDemo";
import styles from "../../components/SolutionDetail.module.css";

const workflowImages = "/solutions/analyst-workflow";

const steps = [
  {
    step: "01",
    process: "Connect Data",
    heading: "Link operational and BI sources",
    image: "01-connect",
    alt: "An analyst viewing separate business data sources connected to a central database.",
    detail: "Connect ERP, CRM, operational databases, and BI repositories through governed APIs.",
  },
  {
    step: "02",
    process: "Ask a Question",
    heading: "Ask about your operations in plain language",
    image: "02-ask",
    alt: "An analyst entering a business question in a query field.",
    detail: "Submit questions in plain language or schedule recurring KPI and SLA summary prompts.",
  },
  {
    step: "03",
    process: "Retrieve Context",
    heading: "Retrieve metrics and their baselines",
    image: "03-retrieve",
    alt: "An analyst comparing business metrics and a historical baseline.",
    detail: "Fetch verified operational metrics and historical baselines scoped to user permissions.",
  },
  {
    step: "04",
    process: "Explain Results",
    heading: "Explain what changed and what contributed",
    image: "04-explain",
    alt: "An analyst reviewing a trend chart with a highlighted deviation and context panel.",
    detail: "Summarise anomalies, performance shifts, and contributing factors in a clear explanation.",
  },
  {
    step: "05",
    process: "Recommend",
    heading: "Review possible actions before deciding",
    image: "05-recommend",
    alt: "Two managers reviewing a proposed action in a recommendation queue.",
    detail: "Propose candidate operational actions for human review, approval, and progress tracking.",
  },
];

const capabilities = [
  {
    title: "Conversational Business Intelligence",
    desc: "Ask conversational questions over connected business data.",
  },
  {
    title: "Scheduled Summaries",
    desc: "Generate scheduled summaries of operational and business data.",
  },
  {
    title: "KPI Analysis",
    desc: "Analyse key performance indicators across connected business operations.",
  },
  {
    title: "Anomaly Identification",
    desc: "Identify anomalies within operational and business data.",
  },
  {
    title: "Trend Analysis",
    desc: "Interpret business trends and provide contextual explanations.",
  },
  {
    title: "Role-Based Insights",
    desc: "Deliver business and operational insights based on user roles.",
  },
  {
    title: "Actionable Recommendations",
    desc: "Translate business data and analytical insights into actionable recommendations.",
  },
  {
    title: "Action Tracking",
    desc: "Track operational and business actions.",
  },
];

const deployments = [
  {
    title: "Cloud / SaaS",
    desc: "Managed deployments with standard enterprise connectivity.",
    points: [
      "Managed cloud infrastructure",
      "Scheduled management summaries",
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
      "Flexible enterprise data connectors",
      "Role-based access governance",
      "Configurable sync policies",
    ],
  },
];

const architectureLayers = [
  { label: "Data sources", title: "Connect operational and business data", items: ["ERP, CRM, and operational databases", "Connected business intelligence systems"] },
  { label: "Integrations", title: "Bring data in through governed connections", items: ["Enterprise data connectors and APIs", "Data access scoped to user permissions"] },
  { label: "Intelligence", title: "DivyaDrishti AI 360", items: ["Natural-language query processing", "Context retrieval and verified metrics"] },
  { label: "Analysis", title: "Interpret how performance changes", items: ["KPI and SLA analysis", "Anomaly, trend, and variance explanations"] },
  { label: "Decision support", title: "Deliver role-based insights", items: ["Scheduled summaries and candidate recommendations", "Action review, approval, and follow-through"] },
];

const useCases = [
  {
    sector: "SLA and operations teams",
    items: ["Review service-level adherence and KPI variance", "Surface anomalies and compare sites or shifts", "Ask follow-up questions about performance"],
  },
  {
    sector: "Management reporting",
    items: ["Schedule management summaries", "Review trends over time", "Deliver insights through role-based views"],
  },
  {
    sector: "Operational follow-through",
    items: ["Review candidate recommendations", "Track approved actions and owners", "Monitor action progress"],
  },
];

const faqs = [
  {
    q: "What data sources can Intelligent SLA use?",
    a: "It can use compatible ERP, CRM, operational databases, and business intelligence systems through governed integrations.",
  },
  {
    q: "Can users ask questions in plain language?",
    a: "Yes. Users can ask about connected KPIs and business metrics in plain language. Results are scoped to the data available to their role.",
  },
  {
    q: "Can summaries be scheduled?",
    a: "Recurring KPI and SLA summaries can be configured for the cadence and audience your team needs.",
  },
  {
    q: "Who approves recommendations?",
    a: "Authorised people review candidate actions and decide which ones to approve. Approved actions can then be tracked.",
  },
  {
    q: "What deployment options are available?",
    a: "Cloud, on-premises, and hybrid or edge options can be evaluated based on integration, security, data residency, and access requirements.",
  },
];

const previews = [
  { label: "Conversational analysis", step: steps[1], caption: "Sample question. “Summarise SLA exceptions and trend shifts across sites this week.”" },
  { label: "Action review", step: steps[4], caption: "Review a candidate action, such as adjusting gate lane allocation at shift change, before assigning or approving it." },
];

export default function IntelligentAnalystPage() {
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
                <h1>Intelligent <span>SLA</span></h1>
                <p className={styles.heroLead}>Ask what changed and decide what to do next.</p>
                <p>Use an AI business analyst to turn connected operational data into KPI summaries, trend explanations, and recommendations for human review.</p>
                <div className={styles.actions}>
                  <Link className={styles.primary} href="/contact">Book a demo</Link>
                  <a className={styles.secondary} href="#workflow">Explore the workflow</a>
                </div>
                <ul className={styles.industries} aria-label="Example use cases">
                  <li>KPI &amp; SLA analysis</li>
                  <li>Operational reporting</li>
                </ul>
              </div>
              <figure className={styles.heroFigure}>
                <div className={styles.heroPhoto}>
                  <Image
                    src="/solutions/intelligent-analyst.webp"
                    alt="Illustrative Intelligent SLA business analytics workspace"
                    fill
                    sizes="(max-width: 850px) 100vw, (max-width: 1264px) 57vw, 650px"
                    preload
                  />
                  <span className={styles.scan} aria-hidden="true" />
                </div>
                <figcaption><span>Illustrative analyst workspace</span><span>KPI trends · Decision support</span></figcaption>
              </figure>
            </div>
            <nav className={styles.sectionNav} aria-label="Intelligent SLA sections">
              <a href="#workflow">Workflow</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#architecture">Architecture</a>
              <a href="#demo">Product preview</a>
            </nav>
          </div>
        </section>

        <section id="workflow" className={styles.section}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="How it works" title="From operational data to a recommended action.">
              Follow a question from connected data through analysis and human review. Choose a stage to see how it works.
            </SolutionSectionIntro>
            <WorkflowPanel steps={steps} label="Intelligent SLA stages" imageDirectory={workflowImages} />
          </div>
        </section>

        <section id="capabilities" className={styles.capabilities}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Capabilities" title="Understand performance without manual reporting.">
              Review KPIs, anomalies, and trends in context. Schedule recurring summaries and track the actions your teams approve.
            </SolutionSectionIntro>
            <section id="interactive-demo" aria-label="Intelligent Analyst replay"><AnalystDemo /></section>
            <div className={styles.capabilityGrid}>
              <figure className={styles.console + " " + styles.consoleSticky}>
                <Image
                  src={workflowImages + "/04-explain.webp"}
                  alt={steps[3].alt}
                  width={1440}
                  height={810}
                  sizes="(max-width: 850px) 100vw, 50vw"
                />
                <figcaption>Illustrative KPI analysis view</figcaption>
              </figure>
              <div className={styles.accordion}>
                {capabilities.map((item, index) => (
                  <details key={item.title} name="analyst-capability" open={index === 0 ? true : undefined}>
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
            <SolutionSectionIntro label="Architecture & deployment" title="Connect existing data to governed analysis.">
              Bring approved operational and BI sources together with context retrieval, analysis, and role-based reporting.
            </SolutionSectionIntro>
            <ScrollSteps track={layerTrack} count={architectureLayers.length}>
              <div className={styles.architecture}>
                <div className={styles.layerList} role="group" aria-label="Intelligent SLA system layers">
                  {architectureLayers.map((item, index) => (
                    <button
                      key={item.label}
                      type="button"
                      aria-pressed={activeLayer === index}
                      aria-controls="analyst-layer"
                      onClick={() => setActiveLayer(index)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className={styles.layerDetail} id="analyst-layer" aria-live="polite">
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
            <p className={styles.deploymentNote}>Deployment depends on data sources, integration requirements, access policies, and site conditions.</p>
          </div>
        </section>

        <section id="demo" className={styles.demo}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Product preview" title="See the question and the proposed next step.">
              Explore a sample business question and an example of a recommendation awaiting human review.
            </SolutionSectionIntro>
            <ScrollSteps track={previewTrack} count={previews.length}>
              <div className={styles.demoControls} role="group" aria-label="Intelligent SLA product previews">
                {previews.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    aria-pressed={activePreview === index}
                    aria-controls="analyst-preview"
                    onClick={() => setActivePreview(index)}
                  >
                    {item.label}
                  </button>
                ))}
                <Link href="/contact">Request a live demo</Link>
              </div>
              <figure id="analyst-preview" className={styles.demoMedia} aria-live="polite">
                <Image
                  key={preview.step.image}
                  src={workflowImages + "/" + preview.step.image + ".webp"}
                  alt={preview.step.alt}
                  width={1440}
                  height={810}
                  sizes="(max-width: 1100px) 100vw, 1056px"
                />
                <figcaption>Illustrative example using synthetic data. {preview.caption}</figcaption>
              </figure>
            </ScrollSteps>
          </div>
        </section>

        <SolutionResources
          useCases={useCases}
          faqs={faqs}
          faqName="analyst-faq"
          featured={{
            label: "AI-assisted decision support",
            title: "Keep people in charge of operational decisions.",
            description: "Use AI-generated explanations and recommendations to inform human review and approval.",
            href: "/contact",
            linkLabel: "Discuss decision workflows",
          }}
          closing={{
            title: "Planning an operational analytics deployment?",
            description: "Discuss your data sources, reporting cadence, access rules, and review workflows.",
          }}
        />
      </main>
      <Footer />
    </>
  );
}
