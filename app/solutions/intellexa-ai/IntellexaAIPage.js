"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WorkflowPanel from "../../components/WorkflowPanel";
import ScrollSteps, { useScrollSteps } from "../../components/ScrollSteps";
import SolutionSectionIntro from "../../components/SolutionSectionIntro";
import SolutionResources from "../../components/SolutionResources";
import IntellexaDemo from "./IntellexaDemo";
import styles from "../../components/SolutionDetail.module.css";

const workflowImages = "/solutions/intellexa-workflow";

const steps = [
  {
    step: "01",
    process: "Ingest",
    heading: "Bring document collections together",
    image: "01-ingest",
    alt: "A document specialist feeding printed forms into a scanner.",
    detail: "Collect documents and scans from configured sources, then classify them to support later processing and search.",
  },
  {
    step: "02",
    process: "Extract",
    heading: "Turn scans into searchable information",
    image: "02-extract",
    alt: "OCR outlines highlighting fields on a scanned form beside structured records.",
    detail: "Use optical character recognition to recognise text in scanned pages and extract relevant fields for downstream indexing.",
  },
  {
    step: "03",
    process: "Index",
    heading: "Organise files with metadata",
    image: "03-index",
    alt: "A document analyst reviewing indexed files grouped by category.",
    detail: "Index document text and metadata so users can locate relevant records and retrieve them within the available access controls.",
  },
  {
    step: "04",
    process: "Search",
    heading: "Find relevant passages with a question",
    image: "04-search",
    alt: "A workstation showing a document search query and matching source previews.",
    detail: "Use semantic search and conversational retrieval to find relevant information across indexed documents, including follow-up questions.",
  },
  {
    step: "05",
    process: "Verify",
    heading: "Check the answer against its source",
    image: "05-verify",
    alt: "A source reference connecting an answer to a highlighted paragraph in a scanned document.",
    detail: "Follow the source links in an answer to inspect the original document and verify the relevant passage.",
  },
  {
    step: "06",
    process: "Approve",
    heading: "Route records for review and approval",
    image: "06-approve",
    alt: "A reviewer using a document preview and approval queue on a laptop.",
    detail: "Send document work to the appropriate reviewers and retain a record of workflow activity for audit.",
  },
];

const capabilities = [
  {
    title: "Document Ingestion & Classification",
    desc: "Ingestion and classification of document collections.",
  },
  {
    title: "OCR & Data Extraction",
    desc: "Optical Character Recognition (OCR) and extraction of information from documents.",
  },
  {
    title: "Metadata & Indexing",
    desc: "Document metadata management and indexing for information retrieval.",
  },
  {
    title: "Semantic Search",
    desc: "Context-based search across document collections.",
  },
  {
    title: "Conversational Retrieval",
    desc: "Retrieve relevant information through conversational interactions.",
  },
  {
    title: "Source-Linked Answers",
    desc: "Generate answers with page- and clause-linked references to the original documents.",
  },
  {
    title: "Workflow & Approval Support",
    desc: "Support document-related workflows and approval processes.",
  },
  {
    title: "Role-Based Retrieval & Access Control",
    desc: "Role-based information retrieval, access control and auditability.",
  },
];

const deployments = [
  {
    title: "Cloud / SaaS",
    desc: "Managed deployments with standard enterprise connectivity.",
    points: [
      "Managed cloud infrastructure",
      "Centralised document indexing",
      "Standard enterprise API connectivity",
    ],
  },
  {
    title: "On-Premises",
    desc: "Strict data-residency, security or air-gapped connectivity requirements.",
    points: [
      "100% on-site data residency",
      "Air-gapped operation support",
      "Zero external document exposure",
    ],
  },
  {
    title: "Hybrid / Edge",
    desc: "Deployment architecture based on customer requirements and operational conditions.",
    points: [
      "Local ingestion & sensitive processing",
      "Configurable enterprise sync",
      "Role-based access governance",
    ],
  },
];

const architectureLayers = [
  { label: "Document sources", title: "Collect and classify documents", items: ["Document collections and configured data sources", "Ingestion and classification"] },
  { label: "Extraction & indexing", title: "Prepare documents for retrieval", items: ["OCR and information extraction", "Document metadata and indexing"] },
  { label: "Intelligence", title: "DivyaDrishti AI 360", items: ["Semantic search across indexed collections", "Conversational retrieval and follow-up questions"] },
  { label: "Answers & workflows", title: "Connect retrieved information to action", items: ["Source-linked answers", "Document review, workflows, and approvals"] },
  { label: "Access & audit", title: "Manage access and review activity", items: ["Role-based access and retrieval", "Document workflow audit records"] },
];

const useCases = [
  {
    sector: "Enterprise archives",
    items: ["Classify large document collections", "Retrieve information by meaning", "Reference source passages in answers"],
  },
  {
    sector: "Document operations",
    items: ["Recognise text in scanned forms", "Extract and organise document fields", "Route records for approval"],
  },
  {
    sector: "Governed knowledge access",
    items: ["Find internal information with natural-language questions", "Control document access by role", "Review document workflow activity"],
  },
];

const faqs = [
  {
    q: "Can Intellexa AI process scanned documents?",
    a: "Yes. OCR makes scanned text available for search and can help extract fields from supported documents. Results depend on the scan and document format.",
  },
  {
    q: "How can I verify an answer?",
    a: "Source-linked answers allow you to open the underlying document and review the passage used in the response.",
  },
  {
    q: "Can users ask follow-up questions?",
    a: "Conversational retrieval supports follow-up questions across indexed documents that the user is authorised to access.",
  },
  {
    q: "Can Intellexa AI support document approvals?",
    a: "Document workflows can route records for review and approval, with role-based access and records of workflow activity.",
  },
  {
    q: "What deployment options are available?",
    a: "Cloud, on-premises, and hybrid or edge options can be evaluated against connectivity, data residency, and enterprise integration needs.",
  },
];

const previews = [
  { label: "OCR extraction", step: steps[1], caption: "Inspect a sample scan alongside the information extracted from it." },
  { label: "Source-linked answers", step: steps[4], caption: "Trace an answer to the corresponding passage in its source document." },
];

export default function IntellexaAIPage() {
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
                <h1>Intellexa <span>AI</span></h1>
                <p className={styles.heroLead}>Find answers you can trace to the original document.</p>
                <p>Ask questions across engineering manuals, tenders, contracts and compliance archives. Every answer links to the page and clause it came from, and only to documents the user is allowed to see.</p>
                <div className={styles.actions}>
                  <Link className={styles.primary} href="/contact">Book a demo</Link>
                  <a className={styles.secondary} href="#workflow">Explore the workflow</a>
                </div>
                <ul className={styles.industries} aria-label="Example use cases">
                  <li>Engineering manuals</li>
                  <li>Tenders &amp; contracts</li>
                  <li>Compliance archives</li>
                </ul>
              </div>
              <figure className={styles.heroFigure}>
                <div className={styles.heroPhoto}>
                  <Image
                    src="/solutions/intellexa-ai-hero.webp"
                    alt="Illustrative Intellexa AI document intelligence workspace"
                    fill
                    sizes="(max-width: 850px) 100vw, (max-width: 1264px) 57vw, 650px"
                    preload
                  />
                  <span className={styles.scan} aria-hidden="true" />
                </div>
                <figcaption><span>Illustrative document workspace</span><span>Semantic search · Source links</span></figcaption>
              </figure>
            </div>
            <nav className={styles.sectionNav} aria-label="Intellexa AI sections">
              <a href="#workflow">Workflow</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#architecture">Architecture</a>
              <a href="#demo">Product preview</a>
            </nav>
          </div>
        </section>

        <section id="workflow" className={styles.section}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="How it works" title="From document intake to approval.">
              Follow a record through ingestion, extraction, search, and review. Choose a stage to see what happens.
            </SolutionSectionIntro>
            <WorkflowPanel steps={steps} label="Intellexa AI stages" imageDirectory={workflowImages} />
          </div>
        </section>

        <section id="capabilities" className={styles.capabilities}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Capabilities" title="Make document collections easier to use.">
              Watch six sample plant documents go from intake to a sourced answer: read, indexed, searched by role, checked against the original page, and reviewed by a person.
            </SolutionSectionIntro>
            <section id="interactive-demo" aria-label="Intellexa AI document workflow"><IntellexaDemo /></section>
            <div className={styles.capabilityGrid}>
              <figure className={styles.console + " " + styles.consoleSticky}>
                <Image
                  src={workflowImages + "/03-index.webp"}
                  alt={steps[2].alt}
                  width={1440}
                  height={810}
                  sizes="(max-width: 850px) 100vw, 50vw"
                />
                <figcaption>Illustrative document index</figcaption>
              </figure>
              <div className={styles.accordion}>
                {capabilities.map((item, index) => (
                  <details key={item.title} name="intellexa-capability" open={index === 0 ? true : undefined}>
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
            <SolutionSectionIntro label="Architecture & deployment" title="Connect document sources to governed retrieval.">
              Bring processing, indexing, retrieval, and role-based access together in a deployment that fits your infrastructure.
            </SolutionSectionIntro>
            <ScrollSteps track={layerTrack} count={architectureLayers.length}>
              <div className={styles.architecture}>
                <div className={styles.layerList} role="group" aria-label="Intellexa AI system layers">
                  {architectureLayers.map((item, index) => (
                    <button
                      key={item.label}
                      type="button"
                      aria-pressed={activeLayer === index}
                      aria-controls="intellexa-layer"
                      onClick={() => setActiveLayer(index)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className={styles.layerDetail} id="intellexa-layer" aria-live="polite">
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
            <p className={styles.deploymentNote}>Final architecture depends on document sources, data policy, integrations, and performance requirements.</p>
          </div>
        </section>

        <section id="demo" className={styles.demo}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Product preview" title="See the scan, the fields, and the source.">
              Explore illustrated OCR and source-verification examples, or request a live demo for your document workflows.
            </SolutionSectionIntro>
            <ScrollSteps track={previewTrack} count={previews.length}>
              <div className={styles.demoControls} role="group" aria-label="Intellexa AI product previews">
                {previews.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    aria-pressed={activePreview === index}
                    aria-controls="intellexa-preview"
                    onClick={() => setActivePreview(index)}
                  >
                    {item.label}
                  </button>
                ))}
                <Link href="/contact">Request a live demo</Link>
              </div>
              <figure id="intellexa-preview" className={styles.demoMedia} aria-live="polite">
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
          faqName="intellexa-faq"
          featured={{
            label: "Case study",
            title: "Intellexa AI / DamChat",
            description: "Explore an implementation focused on document processing and source-linked retrieval across a large archive.",
          }}
          closing={{
            title: "Planning a document intelligence deployment?",
            description: "Discuss your document types, access rules, approval workflows, and deployment requirements.",
          }}
        />
      </main>
      <Footer />
    </>
  );
}
