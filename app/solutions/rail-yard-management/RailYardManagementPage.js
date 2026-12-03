"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WorkflowPanel from "../../components/WorkflowPanel";
import ScrollSteps, { useScrollSteps } from "../../components/ScrollSteps";
import SolutionSectionIntro from "../../components/SolutionSectionIntro";
import SolutionResources from "../../components/SolutionResources";
import RailYardDemo from "./RailYardDemo";
import styles from "../../components/SolutionDetail.module.css";

const workflowImages = "/solutions/rail-yard-workflow";
const dashboardImage = "/solutions/rail-yard-dashboard.webp";

const workflowSteps = [
  {
    step: "01",
    process: "Arrival",
    heading: "Track the incoming rake",
    image: "01-arrival",
    alt: "A freight locomotive and bulk wagons entering an industrial rail siding.",
    detail: "Monitor rake arrival with yard cameras and reconcile movement information with available FOIS records.",
  },
  {
    step: "02",
    process: "Allocate",
    heading: "Plan where the rake will go",
    image: "02-allocate",
    alt: "A workstation showing a yard map with the destination siding highlighted.",
    detail: "Use the GIS yard view to review occupied tracks and allocate a suitable siding for the intended operation.",
  },
  {
    step: "03",
    process: "Verify",
    heading: "Read and verify wagon numbers",
    image: "03-verify",
    alt: "A machine-vision highlight around a freight wagon’s side marking.",
    detail: "Use optical wagon-number capture to verify the consist against available rake and freight records.",
  },
  {
    step: "04",
    process: "Load / Unload",
    heading: "Follow loading and unloading progress",
    image: "04-load",
    alt: "An open freight wagon receiving bulk material from an industrial loading chute.",
    detail: "Monitor loading and unloading status and connect recorded activity to the relevant rake and siding.",
  },
  {
    step: "05",
    process: "Monitor",
    heading: "Review exceptions and equipment activity",
    image: "05-monitor",
    alt: "A supervisor reviewing an amber event marker on a camera view of a yard excavator.",
    detail: "Combine CCTV alerts with GPS, IMU, and IoT telemetry to monitor mobile equipment and review operational exceptions.",
  },
  {
    step: "06",
    process: "Departure",
    heading: "Record departure and review the shift",
    image: "06-departure",
    alt: "A freight rake leaving the sidings through an industrial rail yard at dusk.",
    detail: "Use the command dashboard to review departure status, recorded events, and the evidence gathered during yard operations.",
  },
];

const capabilities = [
  {
    title: "FOIS Integration",
    desc: "Train, rake, FNR, wagon and movement updates, subject to API availability and customer permissions.",
  },
  {
    title: "Yard Planning & Track Allocation",
    desc: "Rail-yard planning and track allocation management.",
  },
  {
    title: "Rake Movement Monitoring",
    desc: "Rake arrival and departure monitoring.",
  },
  {
    title: "Wagon Intelligence",
    desc: "Wagon verification and reading.",
  },
  {
    title: "Loading & Unloading Monitoring",
    desc: "Loading and unloading status visibility.",
  },
  {
    title: "Event Detection & Alerts",
    desc: "Operational event detection and alerts.",
  },
  {
    title: "CCTV & Video Analytics",
    desc: "Safety monitoring and activity verification through CCTV and video analytics.",
  },
  {
    title: "Asset Tracking",
    desc: "GPS, IMU and IoT-based asset tracking for cranes and mobile equipment.",
  },
  {
    title: "GIS & Digital Twin",
    desc: "GIS-based yard layout and digital-twin view.",
  },
  {
    title: "Command Dashboard",
    desc: "Role-based operational command dashboard.",
  },
];

const architectureNodes = [
  {
    badge: "Field Inputs",
    title: "Cameras, Sensors & FOIS",
    items: [
      "CCTV cameras and video feeds.",
      "GPS, IMU and IoT devices.",
      "FOIS data integration.",
    ],
  },
  {
    badge: "Processing",
    title: "Compute & Ingestion",
    items: [
      "Edge and cloud processing layer.",
    ],
  },
  {
    badge: "Intelligence",
    title: "AI Core",
    items: [
      "DivyaDrishti AI 360 intelligence platform.",
    ],
  },
  {
    badge: "Spatial & Command",
    title: "Twin & Dashboards",
    items: [
      "GIS yard layout and digital twin.",
      "Role-based command dashboards.",
    ],
  },
];

const integrations = [
  {
    name: "Freight Operations Information System (FOIS).",
    note: "FOIS integration is subject to API availability and customer permissions.",
  },
  {
    name: "CCTV and video analytics systems.",
    note: "Connects with existing site cameras for wagon reading, safety, and activity verification.",
  },
  {
    name: "GPS and IMU devices.",
    note: "Real-time location and motion telemetry for yard locomotives, cranes, and mobile assets.",
  },
  {
    name: "IoT-based asset monitoring systems.",
    note: "Ingests equipment status, operational telemetry, and sensor events.",
  },
  {
    name: "GIS and digital-twin technologies.",
    note: "Maps tracks, sidings, rakes, and mobile equipment into a live spatial yard layout.",
  },
];

const deployments = [
  {
    title: "Cloud / SaaS",
    desc: "Managed deployments with standard enterprise connectivity.",
    points: [
      "Managed cloud infrastructure",
      "Centralised multi-siding visibility",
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
      "Resilient sync with central dashboards",
    ],
  },
];

const useCases = [
  {
    sector: "Industrial sidings",
    items: ["Track allocation and occupancy", "Rake arrival and departure monitoring", "Optical wagon verification"],
  },
  {
    sector: "Bulk loading and unloading",
    items: ["Loading and unloading status", "Camera evidence for recorded activity", "Rake and siding activity review"],
  },
  {
    sector: "Yard safety and equipment",
    items: ["CCTV safety monitoring", "Crane and mobile equipment tracking", "Operational exception alerts"],
  },
];

const faqs = [
  {
    q: "Can the platform connect to FOIS?",
    a: "FOIS integration depends on API availability and customer permissions. Where available, it can provide train, rake, wagon, and movement updates.",
  },
  {
    q: "Can we use our existing yard cameras?",
    a: "Compatible cameras can supply video for wagon-number reading, activity verification, and safety monitoring. Coverage depends on the camera positions and site conditions.",
  },
  {
    q: "How does the yard map support track allocation?",
    a: "The GIS view shows tracks, sidings, and available occupancy information so the yard team can review where to place an incoming rake.",
  },
  {
    q: "Can it track cranes and mobile equipment?",
    a: "Supported GPS, IMU, and IoT devices can provide location, motion, and equipment status to the yard dashboard.",
  },
  {
    q: "What deployment options are available?",
    a: "Cloud, on-premises, and hybrid or edge options are available. The choice depends on connectivity, data residency, and site requirements.",
  },
];

const previewOptions = [
  {
    label: "Command dashboard",
    image: dashboardImage,
    width: 1376,
    height: 768,
    alt: "Illustrative rail yard dashboard with track layouts, wagon verification, and loading status.",
    caption: "Review track occupancy, rake movement, loading status, and alerts in one view.",
  },
  {
    label: "Track allocation",
    image: workflowImages + "/02-allocate.webp",
    width: 1440,
    height: 810,
    alt: workflowSteps[1].alt,
    caption: "Review the spatial yard layout and identify the siding allocated to a rake.",
  },
  {
    label: "Wagon verification",
    image: workflowImages + "/03-verify.webp",
    width: 1440,
    height: 810,
    alt: workflowSteps[2].alt,
    caption: "Read wagon markings and verify them against the available consist records.",
  },
];

export default function RailYardManagementPage() {
  const [activeLayer, setActiveLayer, layerTrack] = useScrollSteps(architectureNodes.length);
  const [activePreview, setActivePreview, previewTrack] = useScrollSteps(previewOptions.length);
  const layer = architectureNodes[activeLayer];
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
                <h1 className={styles.heroTitleLong}>Rail Yard <span>Management</span></h1>
                <p className={styles.heroLead}>See what’s moving across your sidings.</p>
                <p>Track rake movements, verify wagons, plan track allocation, and monitor loading and mobile equipment from one operational view.</p>
                <div className={styles.actions}>
                  <Link className={styles.primary} href="/contact">Book a demo</Link>
                  <a className={styles.secondary} href="#workflow">Explore the workflow</a>
                </div>
                <ul className={styles.industries} aria-label="Industries">
                  <li>Railways &amp; Logistics</li>
                </ul>
              </div>
              <figure className={styles.heroFigure}>
                <div className={styles.heroPhoto}>
                  <Image
                    src="/solutions/rail-yard-hero-v2.webp"
                    alt="A freight locomotive pulling bulk wagons beneath a camera gantry at dusk"
                    fill
                    sizes="(max-width: 850px) 100vw, (max-width: 1264px) 57vw, 650px"
                    preload
                  />
                  <span className={styles.scan} aria-hidden="true" />
                </div>
                <figcaption><span>Illustrative rail yard view</span><span>Track occupancy · Wagon verification</span></figcaption>
              </figure>
            </div>
            <nav className={styles.sectionNav} aria-label="Rail Yard Management sections">
              <a href="#workflow">Workflow</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#architecture">Architecture</a>
              <a href="#demo">Product preview</a>
            </nav>
          </div>
        </section>

        <section id="workflow" className={styles.section}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="How it works" title="From rake arrival to departure.">
              Choose a stage to see how the yard team can plan a track, verify wagons, and follow the rake through loading and departure.
            </SolutionSectionIntro>
            <WorkflowPanel steps={workflowSteps} label="Rail yard stages" imageDirectory={workflowImages} />
          </div>
        </section>

        <section id="capabilities" className={styles.capabilities}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Capabilities" title="See tracks, wagons, and equipment together.">
              Bring movement updates, camera evidence, and equipment telemetry into one view so the yard team can coordinate activity and spot exceptions.
            </SolutionSectionIntro>
            <section id="interactive-demo" aria-label="Rail yard management animation"><RailYardDemo /></section>
            <div className={styles.capabilityGrid}>
              <figure className={styles.console + " " + styles.consoleSticky}>
                <Image
                  src={dashboardImage}
                  alt={previewOptions[0].alt}
                  width={1376}
                  height={768}
                  sizes="(max-width: 850px) 100vw, 50vw"
                />
                <figcaption>Illustrative rail yard command dashboard</figcaption>
              </figure>
              <div className={styles.accordion}>
                {capabilities.map((item, index) => (
                  <details key={item.title} name="rail-yard-capability" open={index === 0 ? true : undefined}>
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
            <SolutionSectionIntro label="Architecture & deployment" title="Connect field systems to the yard dashboard.">
              Bring camera feeds, asset telemetry, yard maps, and available Freight Operations Information System (FOIS) records into DivyaDrishti AI 360.
            </SolutionSectionIntro>
            <ScrollSteps track={layerTrack} count={architectureNodes.length}>
              <div className={styles.architecture}>
                <div className={styles.layerList} role="group" aria-label="Rail yard system layers">
                  {architectureNodes.map((item, index) => (
                    <button
                      key={item.badge}
                      type="button"
                      aria-pressed={activeLayer === index}
                      aria-controls="rail-yard-layer"
                      onClick={() => setActiveLayer(index)}
                    >
                      {item.badge}
                    </button>
                  ))}
                </div>
                <div className={styles.layerDetail} id="rail-yard-layer" aria-live="polite">
                  <div className={styles.swap} key={layer.badge}>
                    <h3>{layer.title}</h3>
                    <ul>{layer.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                </div>
              </div>
            </ScrollSteps>
            <div className={styles.accordion + " " + styles.diagram}>
              <details name="rail-yard-architecture">
                <summary>View the system diagram<span aria-hidden="true" /></summary>
                <Image
                  src="/solutions/rail-yard-architecture.webp"
                  alt="System diagram showing field inputs, edge and cloud processing, the AI platform, and yard dashboards"
                  width={1200}
                  height={896}
                  sizes="(max-width: 850px) 100vw, 832px"
                />
              </details>
              <details name="rail-yard-architecture">
                <summary>Supported integrations<span aria-hidden="true" /></summary>
                <div className="grid gap-4 pb-5 sm:grid-cols-2">
                  {integrations.map((item) => (
                    <div key={item.name}>
                      <h4 className="font-bold">{item.name.replace(/\.$/, "")}</h4>
                      <p>{item.note}</p>
                    </div>
                  ))}
                </div>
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
            <SolutionSectionIntro label="Product preview" title="See the yard from the command desk.">
              Explore the command dashboard, track allocation, and wagon verification, or book a live walkthrough for your site.
            </SolutionSectionIntro>
            <ScrollSteps track={previewTrack} count={previewOptions.length}>
              <div className={styles.demoControls} role="group" aria-label="Rail yard product preview">
                {previewOptions.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    aria-pressed={activePreview === index}
                    aria-controls="rail-yard-preview"
                    onClick={() => setActivePreview(index)}
                  >
                    {item.label}
                  </button>
                ))}
                <Link href="/contact">Request a live demo</Link>
              </div>
              <figure id="rail-yard-preview" className={styles.demoMedia} aria-live="polite">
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
          faqName="rail-yard-faq"
          featured={{
            label: "Case study",
            title: "Vedanta Rail Yard Management",
            description: "FOIS and yard integrations, track and asset coverage, and implementation phases.",
          }}
          closing={{
            title: "Planning a rail yard deployment?",
            description: "Discuss your siding layout, camera coverage, equipment tracking, and integration requirements.",
          }}
        />
      </main>
      <Footer />
    </>
  );
}
