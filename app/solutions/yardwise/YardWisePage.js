"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WorkflowPanel from "../../components/WorkflowPanel";
import ScrollSteps, { useScrollSteps } from "../../components/ScrollSteps";
import SolutionSectionIntro from "../../components/SolutionSectionIntro";
import SolutionResources from "../../components/SolutionResources";
import YardWiseDemo from "./YardWiseDemo";
import styles from "../../components/SolutionDetail.module.css";

const workflowImages = "/solutions/yardwise-workflow";
const dashboardImage = "/solutions/yardwise-dashboard.webp";

const steps = [
  {
    step: "01",
    process: "Gate",
    heading: "Capture the arriving vehicle",
    image: "01-gate",
    alt: "A container trailer approaching a camera-equipped terminal gate.",
    detail: "Capture a gate event as a trailer or vehicle enters the yard. Connect it to the relevant gate or weighbridge workflow where integrated.",
  },
  {
    step: "02",
    process: "Identify",
    heading: "Identify the container or asset",
    image: "02-identify",
    alt: "A tracking outline around a container code on the rear doors of a trailer.",
    detail: "Use camera-based identification to associate the container, vehicle, or equipment with its movement record.",
  },
  {
    step: "03",
    process: "Locate",
    heading: "Find the assigned yard location",
    image: "03-locate",
    alt: "An overhead container yard view with one storage bay highlighted.",
    detail: "Use the GIS yard view to see occupied blocks and locate a container by its stack position.",
  },
  {
    step: "04",
    process: "Move",
    heading: "Update the record as assets move",
    image: "04-move",
    alt: "A reach stacker carrying a shipping container between yard stacks.",
    detail: "Track trailer, crane, and forklift activity to update asset locations and build a movement history.",
  },
  {
    step: "05",
    process: "Store",
    heading: "Connect yard moves to warehouse inventory",
    image: "05-store",
    alt: "A marked storage bay and forklift inside a logistics warehouse.",
    detail: "Use warehouse inventory and location records to find stock and track activity at docks, bays, and storage locations.",
  },
  {
    step: "06",
    process: "Review",
    heading: "Review occupancy and movement history",
    image: "06-review",
    alt: "A supervisor reviewing a spatial operations dashboard and movement timeline.",
    detail: "Use the digital twin to review occupancy, asset locations, and operational events across connected sites.",
  },
];

const capabilities = [
  {
    title: "Camera-Based Identification & Tracking",
    desc: "Camera-based identification and tracking of containers, vehicles and assets.",
  },
  {
    title: "Precise Positioning",
    desc: "Precise positioning of containers, vehicles and operational assets.",
  },
  {
    title: "Occupancy Visualisation",
    desc: "Visualisation of yard occupancy and asset locations.",
  },
  {
    title: "Yard & Stack Mapping",
    desc: "Spatial mapping of yards and container stacks.",
  },
  {
    title: "Movement History",
    desc: "Tracking and visibility of asset and vehicle movement history.",
  },
  {
    title: "Digital Twin & GIS",
    desc: "Digital twin and GIS layer with live status and operational events.",
  },
  {
    title: "Multi-Site Visibility",
    desc: "Operational visibility across multiple sites.",
  },
  {
    title: "Inventory & Location Intelligence",
    desc: "Search, inventory visibility and location intelligence.",
  },
  {
    title: "Existing-System Integration",
    desc: "Integration with existing operational and enterprise systems.",
  },
];

const deployments = [
  {
    title: "Cloud / SaaS",
    desc: "Managed deployments with standard enterprise connectivity.",
    points: [
      "Managed cloud infrastructure",
      "Multi-site spatial visibility",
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
      "Resilient sync with central digital twin",
    ],
  },
];

const architectureLayers = [
  { label: "Inputs", title: "Cameras and operational data", items: ["Camera feeds", "Gate and weighbridge events", "Warehouse and asset records"] },
  { label: "Processing", title: "Edge and cloud compute", items: ["Local video processing", "Managed cloud or on-site deployments"] },
  { label: "Intelligence", title: "DivyaDrishti AI 360", items: ["Asset identification", "Position and movement tracking"] },
  { label: "Spatial", title: "Digital twin and GIS", items: ["Yard blocks and container stacks", "Warehouse bays and asset positions"] },
  { label: "Systems", title: "Operational system integrations", items: ["Compatible gate and weighbridge systems", "Warehouse and enterprise systems"] },
  { label: "Oversight", title: "Dashboards for site teams", items: ["Occupancy and inventory visibility", "Movement history and multi-site monitoring"] },
];

const useCases = [
  {
    sector: "Ports & ICDs",
    items: ["Container identification and stack mapping", "Trailer, crane, and forklift movement", "Yard occupancy and weighbridge operations"],
  },
  {
    sector: "Multi-modal logistics parks (MMLPs)",
    items: ["Connected gate, weighbridge, and yard operations", "Container handling and warehouse visibility", "Drone survey and site mapping"],
  },
  {
    sector: "Warehousing",
    items: ["Inventory search and location visibility", "Dock and bay monitoring", "Counting, movement analytics, and warehouse automation"],
  },
];

const faqs = [
  {
    q: "What can YardWise help us locate?",
    a: "YardWise helps teams locate containers, vehicles, mobile equipment, and warehouse inventory using configured camera and operational data sources.",
  },
  {
    q: "Can I view multiple yards from one place?",
    a: "Connected sites can be viewed from a central dashboard, including their asset positions, occupancy, and recorded movement.",
  },
  {
    q: "Can it connect to our gate and weighbridge systems?",
    a: "YardWise can integrate with compatible gate, weighbridge, warehouse, and enterprise systems. Available data and interfaces depend on the site.",
  },
  {
    q: "How do operators find a container in a stack?",
    a: "Operators can use the spatial view to review the container’s recorded block, row, bay, and tier where those positions are configured.",
  },
  {
    q: "What deployment options are available?",
    a: "Cloud, on-premises, and hybrid or edge options are available. The choice depends on connectivity, data residency, and site requirements.",
  },
];

const previews = [
  {
    label: "Spatial dashboard",
    image: dashboardImage,
    width: 1376,
    height: 768,
    alt: "Illustrative YardWise dashboard showing spatial yard and warehouse operations.",
    caption: "Review yard blocks, asset positions, and warehouse activity from a single spatial view.",
  },
  {
    label: "Yard occupancy",
    image: workflowImages + "/03-locate.webp",
    width: 1440,
    height: 810,
    alt: steps[2].alt,
    caption: "See occupied storage bays and find a container within the yard layout.",
  },
];

export default function YardWisePage() {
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
                <h1>Yard<span>Wise</span></h1>
                <p className={styles.heroLead}>Know where assets are across your yards and warehouses.</p>
                <p>Identify containers and vehicles, track their movement, and see yard occupancy and warehouse inventory in one spatial view.</p>
                <div className={styles.actions}>
                  <Link className={styles.primary} href="/contact">Book a demo</Link>
                  <a className={styles.secondary} href="#workflow">Explore the workflow</a>
                </div>
                <ul className={styles.industries} aria-label="Example industries">
                  <li>Ports &amp; ICDs</li>
                  <li>MMLPs</li>
                  <li>Warehousing</li>
                </ul>
              </div>
              <figure className={styles.heroFigure}>
                <div className={styles.heroPhoto}>
                  <Image
                    src="/solutions/yardwise-hero.webp"
                    alt="An industrial container yard with container stacks, vehicles, and marked operating lanes"
                    fill
                    sizes="(max-width: 850px) 100vw, (max-width: 1264px) 57vw, 650px"
                    preload
                  />
                  <span className={styles.scan} aria-hidden="true" />
                </div>
                <figcaption><span>Illustrative yard view</span><span>Asset location · Yard occupancy</span></figcaption>
              </figure>
            </div>
            <nav className={styles.sectionNav} aria-label="YardWise sections">
              <a href="#workflow">Workflow</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#architecture">Architecture</a>
              <a href="#demo">Product preview</a>
            </nav>
          </div>
        </section>

        <section id="workflow" className={styles.section}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="How it works" title="From the gate to the inventory record.">
              Follow an asset from arrival through yard movement and storage. Choose a stage to see what YardWise captures.
            </SolutionSectionIntro>
            <WorkflowPanel steps={steps} label="YardWise stages" imageDirectory={workflowImages} />
          </div>
        </section>

        <section id="capabilities" className={styles.capabilities}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Capabilities" title="See what’s in the yard and where it’s going.">
              Bring asset identification, yard occupancy, and warehouse inventory into one view so teams can find stock and coordinate moves.
            </SolutionSectionIntro>
            <section id="interactive-demo" aria-label="YardWise container yard animation"><YardWiseDemo /></section>
            <div className={styles.capabilityGrid}>
              <figure className={styles.console + " " + styles.consoleSticky}>
                <Image
                  src={dashboardImage}
                  alt={previews[0].alt}
                  width={1376}
                  height={768}
                  sizes="(max-width: 850px) 100vw, 50vw"
                />
                <figcaption>Illustrative YardWise dashboard</figcaption>
              </figure>
              <div className={styles.accordion}>
                {capabilities.map((item, index) => (
                  <details key={item.title} name="yardwise-capability" open={index === 0 ? true : undefined}>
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
            <SolutionSectionIntro label="Architecture & deployment" title="Connect site data to a spatial view.">
              Combine camera feeds and operational records with the DivyaDrishti AI 360 platform, digital twin, and dashboards.
            </SolutionSectionIntro>
            <ScrollSteps track={layerTrack} count={architectureLayers.length}>
              <div className={styles.architecture}>
                <div className={styles.layerList} role="group" aria-label="YardWise system layers">
                  {architectureLayers.map((item, index) => (
                    <button
                      key={item.label}
                      type="button"
                      aria-pressed={activeLayer === index}
                      aria-controls="yardwise-layer"
                      onClick={() => setActiveLayer(index)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className={styles.layerDetail} id="yardwise-layer" aria-live="polite">
                  <div className={styles.swap} key={layer.label}>
                    <h3>{layer.title}</h3>
                    <ul>{layer.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                </div>
              </div>
            </ScrollSteps>
            <div className={styles.accordion + " " + styles.diagram}>
              <details>
                <summary>View the system diagram<span aria-hidden="true" /></summary>
                <Image
                  src="/solutions/yardwise-architecture.webp"
                  alt="YardWise system diagram showing inputs, processing, the AI platform, the spatial layer, integrations, and dashboards"
                  width={896}
                  height={1200}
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
            <SolutionSectionIntro label="Product preview" title="See the yard from the operator’s desk.">
              Explore a spatial dashboard and an example of how operators use yard occupancy to locate containers.
            </SolutionSectionIntro>
            <ScrollSteps track={previewTrack} count={previews.length}>
              <div className={styles.demoControls} role="group" aria-label="YardWise product previews">
                {previews.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    aria-pressed={activePreview === index}
                    aria-controls="yardwise-preview"
                    onClick={() => setActivePreview(index)}
                  >
                    {item.label}
                  </button>
                ))}
                <Link href="/contact">Request a live demo</Link>
              </div>
              <figure id="yardwise-preview" className={styles.demoMedia} aria-live="polite">
                <Image
                  key={preview.image}
                  src={preview.image}
                  alt={preview.alt}
                  width={preview.width}
                  height={preview.height}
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
          faqName="yardwise-faq"
          featured={{
            label: "Case study",
            title: "YardWise Spatial Twin",
            description: "See how container location visibility can help reduce unnecessary re-handling in a freight yard.",
          }}
          closing={{
            title: "Planning a yard or warehouse deployment?",
            description: "Discuss your site layout, camera coverage, inventory workflows, and system integrations.",
          }}
        />
      </main>
      <Footer />
    </>
  );
}
