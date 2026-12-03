"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WorkflowPanel from "../../components/WorkflowPanel";
import ScrollSteps, { useScrollSteps } from "../../components/ScrollSteps";
import SolutionSectionIntro from "../../components/SolutionSectionIntro";
import SolutionResources from "../../components/SolutionResources";
import MmlpReplay from "./MmlpReplay";
import styles from "../../components/SolutionDetail.module.css";

const Mmlp3DExplorer = dynamic(() => import("./Mmlp3DExplorer"), {
  ssr: false,
  loading: () => (
    <div role="status" className="grid min-h-[26rem] place-items-center rounded-xl bg-[#071224] p-6 text-slate-300">
      Loading the 3D concept model…
    </div>
  ),
});

const heroImage = "/solutions/mmlp-spatial-operations.webp";
const workflowImages = "/solutions/mmlp-workflow";

const steps = [
  {
    step: "01", process: "Arrive", heading: "Verify vehicles and containers at the gate", image: "01-arrive",
    alt: "A container truck passing beneath monitoring cameras at a logistics park entrance.",
    detail: "Use gate cameras and access records to verify vehicles and containers and record entry or exit events.",
  },
  {
    step: "02", process: "Weigh", heading: "Connect weighment to the vehicle record", image: "02-weigh",
    alt: "A container truck stopped on a platform weighbridge beneath a camera gantry.",
    detail: "Where Weighbridge AI is integrated, associate vehicles, position checks, and weighment transactions.",
  },
  {
    step: "03", process: "Route", heading: "Follow traffic through roads and holding areas", image: "03-route",
    alt: "A logistics park from above showing marked roads, vehicle bays, and a highlighted route.",
    detail: "Review movement on internal roads, use of holding areas, and vehicle dwell before dispatch.",
  },
  {
    step: "04", process: "Transfer", heading: "Monitor rail and equipment activity", image: "04-transfer",
    alt: "A gantry crane transferring a shipping container near terminal rail tracks.",
    detail: "Bring together track occupancy, rake movements, and crane or forklift activity during transfers.",
  },
  {
    step: "05", process: "Store", heading: "Find containers and inventory", image: "05-store",
    alt: "Container stacks beside a warehouse with a highlighted storage bay.",
    detail: "Review container stack positions and occupancy alongside warehouse dock, bay, and inventory activity.",
  },
  {
    step: "06", process: "Review", heading: "Inspect events from the command view", image: "06-review",
    alt: "A supervisor reviewing an alert and spatial overview at a logistics park workstation.",
    detail: "Use spatial overlays and role-based dashboards to review alerts and operational activity across the park.",
  },
];

const hotspots = [
  {
    id: "01",
    name: "Gates",
    fn: "Entry/exit vehicle and container verification, access coordination, and gate event logging.",
    inputs: "Gate CCTV, ANPR cameras, boom barrier status, and access records.",
    status: "Concept Model — Gate Lanes Active",
    modules: "Computer Vision & Video Analytics, YardWise",
  },
  {
    id: "02",
    name: "Roads",
    fn: "Internal haulage corridor visibility, congestion monitoring, and route compliance.",
    inputs: "Corridor cameras, vehicle movement feeds, and GPS telemetry.",
    status: "Concept Model — Corridor Flow Nominal",
    modules: "Computer Vision & Video Analytics, YardWise",
  },
  {
    id: "03",
    name: "Rail tracks",
    fn: "Rake arrival/departure tracking, siding occupancy, and wagon-level verification.",
    inputs: "Optical line-scan cameras, FOIS updates, and track sensors.",
    status: "Concept Model — Siding Occupancy Monitored",
    modules: "Rail Yard Management, Computer Vision",
  },
  {
    id: "04",
    name: "Container stacks",
    fn: "Row, bay, and tier container mapping, stack occupancy, and re-handling visibility.",
    inputs: "Yard overview cameras, crane telemetry, and GIS coordinates.",
    status: "Concept Model — Stack Map Synced",
    modules: "YardWise, Computer Vision & Video Analytics",
  },
  {
    id: "05",
    name: "Warehouses",
    fn: "Dock and bay monitoring, inventory location visibility, and indoor movement analytics.",
    inputs: "Dock cameras, warehouse WMS/ERP feeds, and indoor sensors.",
    status: "Concept Model — Bay Operations Active",
    modules: "YardWise, Computer Vision & Video Analytics",
  },
  {
    id: "06",
    name: "Weighbridge",
    fn: "Vehicle identification, axle alignment validation, and weighment transaction correlation.",
    inputs: "Dual-angle ANPR cameras, weighbridge controllers, and permit APIs.",
    status: "Concept Model — Validation Ready",
    modules: "Weighbridge AI, Computer Vision",
  },
  {
    id: "07",
    name: "Cranes",
    fn: "Crane activity monitoring, lift cycle tracking, and safety-zone compliance.",
    inputs: "GPS/IMU/IoT telemetry and boom/yard camera feeds.",
    status: "Concept Model — Telemetry Streaming",
    modules: "Rail Yard Management, YardWise, Computer Vision",
  },
  {
    id: "08",
    name: "Forklifts",
    fn: "Mobile equipment tracking, utilisation visibility, and pedestrian safety monitoring.",
    inputs: "IoT/IMU trackers and warehouse/yard CCTV feeds.",
    status: "Concept Model — Asset Tracked",
    modules: "YardWise, Computer Vision & Video Analytics",
  },
  {
    id: "09",
    name: "Parking and holding zones",
    fn: "Buffer capacity visibility, vehicle dwell monitoring, and dispatch sequencing.",
    inputs: "Zone cameras and gate entry timestamps.",
    status: "Concept Model — Holding Capacity Monitored",
    modules: "YardWise, Computer Vision & Video Analytics",
  },
  {
    id: "10",
    name: "Administration buildings",
    fn: "Central command oversight, exception review, and role-based operational reporting.",
    inputs: "Aggregated DivyaDrishti AI 360 feeds and enterprise systems.",
    status: "Concept Model — Command Oversight",
    modules: "DivyaDrishti AI 360, Intelligent SLA",
  },
];

const capabilities = [
  {
    title: "Vehicle Movement Intelligence",
    desc: "Visualisation of vehicle movement across logistics infrastructure.",
  },
  {
    title: "Container Location Intelligence",
    desc: "Container identification and location visibility.",
  },
  {
    title: "Track Occupancy",
    desc: "Visualisation of rail-track occupancy.",
  },
  {
    title: "Crane Activity Monitoring",
    desc: "Monitoring and visualisation of crane activity.",
  },
  {
    title: "Gate Operations",
    desc: "Gate event monitoring and operational visibility.",
  },
  {
    title: "Weighment Intelligence",
    desc: "Weighment event monitoring and visualisation.",
  },
  {
    title: "Operational Alerts",
    desc: "Visualisation of operational alerts across the spatial environment.",
  },
  {
    title: "Spatial Asset Visibility",
    desc: "Connected visibility of physical infrastructure, assets and operational movement.",
  },
];

const layerDefinitions = [
  {
    key: "layout",
    title: "Physical Layout",
    desc: "Visualise the physical layout of the Multi-Modal Logistics Park.",
  },
  {
    key: "assets",
    title: "Assets",
    desc: "Display assets across the spatial environment.",
  },
  {
    key: "movement",
    title: "Movement",
    desc: "Visualise operational and vehicle movements.",
  },
  {
    key: "safety",
    title: "Safety Zones",
    desc: "Display designated operational safety zones.",
  },
  {
    key: "occupancy",
    title: "Occupancy",
    desc: "Visualise occupancy across the logistics park.",
  },
  {
    key: "analytics",
    title: "Analytics",
    desc: "Display operational analytics within the spatial environment.",
  },
];

const connectedModules = [
  {
    title: "Computer Vision & Video Analytics",
    desc: "Camera-based identification, tracking and operational monitoring.",
    href: "/solutions/computer-vision",
  },
  {
    title: "Weighbridge AI",
    desc: "Weighbridge validation and vehicle movement intelligence.",
    href: "/solutions/weighbridge-ai",
  },
  {
    title: "Rail Yard Management",
    desc: "Train and rake visibility, wagon intelligence, yard planning and asset monitoring.",
    href: "/solutions/rail-yard-management",
  },
  {
    title: "YardWise",
    desc: "Spatial yard and warehouse management, asset positioning, occupancy visualisation and movement history.",
    href: "/solutions/yardwise",
  },
];

const deployments = [
  {
    title: "Cloud / SaaS",
    desc: "Managed deployments with standard enterprise connectivity.",
    points: [
      "Managed cloud infrastructure",
      "Multi-site spatial oversight",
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
      "Resilient sync with 3D spatial twin",
    ],
  },
];

const architectureLayers = [
  { label: "Site inputs", title: "Connect operational and spatial data", items: ["Cameras and operational records", "GPS, IoT, and asset monitoring", "GIS and site layout"] },
  { label: "Processing", title: "Process feeds on site or in the cloud", items: ["Edge and cloud processing", "Integrations with site systems"] },
  { label: "Intelligence", title: "DivyaDrishti AI 360", items: ["Computer Vision and Weighbridge AI", "Rail Yard Management and YardWise"] },
  { label: "Spatial model", title: "Show activity in its physical context", items: ["Interactive 3D site model", "Asset positions, safety zones, and occupancy overlays"] },
  { label: "Oversight", title: "Bring site activity into one operational view", items: ["Operational alerts and analytics", "Role-based dashboards"] },
];

const useCases = [
  { sector: "Ports and ICDs", items: ["Gate verification and weighment", "Container stack location and occupancy", "Crane and trailer movement visibility"] },
  { sector: "Multi-modal logistics parks", items: ["Coordinate movements across road and rail", "Monitor warehouse and holding-area activity", "Review alerts and events in a single spatial view"] },
  { sector: "Railways and logistics", items: ["Rake arrival and departure monitoring", "Siding occupancy and wagon verification", "Crane and mobile equipment activity"] },
];

const faqs = [
  { q: "What can I explore in the concept model?", a: "The sample model includes ten infrastructure and asset hotspots, plus six layers for inspecting the layout, assets, movement, safety zones, occupancy, and analytics." },
  { q: "Can I use the preview without loading 3D?", a: "Yes. The low-bandwidth overview uses a static image, and all ten hotspots remain available through the buttons." },
  { q: "Which solution modules can connect to a site?", a: "Computer Vision, Weighbridge AI, Rail Yard Management, and YardWise can contribute data for the operations they cover. The exact scope depends on the site." },
  { q: "Does the concept model show live operations?", a: "The model on this page uses illustrative site data. A deployment can connect authorised data sources according to the agreed site and integration scope." },
  { q: "What deployment options are available?", a: "Cloud, on-premises, and hybrid or edge options can be evaluated based on camera volume, connectivity, data residency, and enterprise requirements." },
];

function ExplorerPreview() {
  const [selectedHotspotId, setSelectedHotspotId] = useState(hotspots[0].id);
  const [show3D, setShow3D] = useState(true);
  const [activeLayers, setActiveLayers] = useState(() => Object.fromEntries(
    layerDefinitions.map(({ key }) => [key, true]),
  ));
  const selectedHotspot = hotspots.find((item) => item.id === selectedHotspotId) ?? hotspots[0];

  return (
    <div id="interactive-mmlp" className="scroll-mt-24">
      <div className={styles.demoControls} role="group" aria-label="MMLP preview mode">
        <button type="button" aria-pressed={show3D} aria-controls="mmlp-preview" onClick={() => setShow3D(true)}>Interactive 3D explorer</button>
        <button type="button" aria-pressed={!show3D} aria-controls="mmlp-preview" onClick={() => setShow3D(false)}>Low-bandwidth overview</button>
        <Link href="/contact">Request a live demo</Link>
      </div>
      {show3D && (
        <div className={styles.demoControls} role="group" aria-label="Visible spatial layers">
          {layerDefinitions.map((item) => (
            <button
              key={item.key}
              type="button"
              title={item.desc}
              aria-pressed={activeLayers[item.key]}
              onClick={() => setActiveLayers((previous) => ({ ...previous, [item.key]: !previous[item.key] }))}
            >
              {item.title}
            </button>
          ))}
        </div>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div>
          <div id="mmlp-preview" className={styles.demoMedia}>
            {show3D ? (
              <Mmlp3DExplorer
                hotspots={hotspots}
                selectedHotspot={selectedHotspotId}
                onSelectHotspot={setSelectedHotspotId}
                activeLayers={activeLayers}
              />
            ) : (
              <figure>
                <Image
                  src={heroImage}
                  width={1672}
                  height={941}
                  alt="Overview of the model logistics park showing roads, tracks, and operating areas"
                  sizes="(max-width: 1023px) 100vw, 800px"
                />
                <figcaption>Select a hotspot below to inspect its role in the concept model.</figcaption>
              </figure>
            )}
          </div>
          <div className={styles.demoControls + " mt-4"} role="group" aria-label="Infrastructure and asset hotspots">
            {hotspots.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={selectedHotspotId === item.id}
                aria-controls="mmlp-hotspot"
                onClick={() => setSelectedHotspotId(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div id="mmlp-hotspot" className="rounded-xl border border-[#385365] bg-[#102538] p-5 sm:p-6" aria-live="polite">
          <p className={styles.eyebrow}>Concept model hotspot</p>
          <h3>{selectedHotspot.name}</h3>
          <dl className="mt-5 space-y-4 text-sm leading-relaxed">
            <div><dt className="font-bold text-white">Operational function</dt><dd className="mt-1 text-slate-300">{selectedHotspot.fn}</dd></div>
            <div><dt className="font-bold text-white">Data inputs</dt><dd className="mt-1 text-slate-300">{selectedHotspot.inputs}</dd></div>
            <div><dt className="font-bold text-white">Example status</dt><dd className="mt-1 text-[#6af4cb]">{selectedHotspot.status}</dd></div>
            <div><dt className="font-bold text-white">Connected modules</dt><dd className="mt-1 text-slate-300">{selectedHotspot.modules}</dd></div>
          </dl>
        </div>
      </div>
    </div>
  );
}

export default function MmlpSpatialOperationsPage() {
  const [activeLayer, setActiveLayer, layerTrack] = useScrollSteps(architectureLayers.length);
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
                <h1 className={styles.heroTitleLong}>MMLP <span>Spatial Operations</span></h1>
                <p className={styles.heroLead}>See how road, rail, and yard operations connect.</p>
                <p>Explore a multi-modal logistics park and see how gate events, weighment, track occupancy, container locations, and equipment activity come together.</p>
                <div className={styles.actions}>
                  <a className={styles.primary} href="#interactive-mmlp">Explore the 3D model</a>
                  <Link className={styles.secondary} href="/contact">Book a demo</Link>
                </div>
                <ul className={styles.industries} aria-label="Example industries">
                  <li>Ports &amp; ICDs</li><li>MMLPs</li><li>Railways &amp; Logistics</li>
                </ul>
              </div>
              <figure className={styles.heroFigure}>
                <div className={styles.heroPhoto}>
                  <Image src={heroImage} alt="Aerial view of a logistics park with rail sidings, yard roads, and container stacks" fill sizes="(max-width: 850px) 100vw, (max-width: 1264px) 57vw, 650px" preload />
                  <span className={styles.scan} aria-hidden="true" />
                </div>
                <figcaption><span>Illustrative logistics park</span><span>Gate · Rail · Yard</span></figcaption>
              </figure>
            </div>
            <nav className={styles.sectionNav} aria-label="MMLP Spatial Operations sections">
              <a href="#workflow">Workflow</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#architecture">Architecture</a>
              <a href="#demo">Product preview</a>
            </nav>
          </div>
        </section>

        <section id="workflow" className={styles.section}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="How it works" title="From gate arrival to command review.">
              Follow a typical movement through the logistics park. Choose a stage to see which events, assets, and records it brings into view.
            </SolutionSectionIntro>
            <WorkflowPanel steps={steps} label="MMLP operational stages" imageDirectory={workflowImages} />
          </div>
        </section>

        <section id="capabilities" className={styles.capabilities}>
          <div className={styles.shell}>
            <SolutionSectionIntro label="Capabilities" title="See what moves, where it is, and what needs attention.">
              Combine vehicle movement, track occupancy, equipment activity, and operating events in a spatial view of the park.
            </SolutionSectionIntro>
            <section id="interactive-demo" aria-label="Logistics park operations replay"><MmlpReplay /></section>
            <div className={styles.capabilityGrid}>
              <figure className={styles.console + " " + styles.consoleSticky}>
                <Image src={workflowImages + "/06-review.webp"} alt={steps[5].alt} width={1440} height={810} sizes="(max-width: 850px) 100vw, 50vw" />
                <figcaption>Illustrative logistics command view</figcaption>
              </figure>
              <div className={styles.accordion}>
                {capabilities.map((item, index) => (
                  <details key={item.title} name="mmlp-capability" open={index === 0 ? true : undefined}>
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
            <SolutionSectionIntro label="Architecture & deployment" title="Connect site systems to the spatial model.">
              Bring approved camera, asset, and operational data into a 3D site view with live overlays and role-based reporting when configured.
            </SolutionSectionIntro>
            <ScrollSteps track={layerTrack} count={architectureLayers.length}>
              <div className={styles.architecture}>
                <div className={styles.layerList} role="group" aria-label="MMLP system layers">
                  {architectureLayers.map((item, index) => (
                    <button key={item.label} type="button" aria-pressed={activeLayer === index} aria-controls="mmlp-layer" onClick={() => setActiveLayer(index)}>
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className={styles.layerDetail} id="mmlp-layer" aria-live="polite">
                  <div key={layer.label} className={styles.swap}>
                    <h3>{layer.title}</h3>
                    <ul>{layer.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                </div>
              </div>
            </ScrollSteps>
            <div className={styles.accordion + " " + styles.diagram}>
              <details>
                <summary>View connected solution modules<span aria-hidden="true" /></summary>
                <ul className="grid gap-4 pb-4 sm:grid-cols-2">
                  {connectedModules.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="font-bold text-[#11665a] underline underline-offset-4">{item.title}</Link>
                      <p>{item.desc}</p>
                    </li>
                  ))}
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
            <SolutionSectionIntro label="Product preview" title="Explore the logistics park in 3D.">
              Switch between the interactive concept model and the low-bandwidth overview. Select a hotspot to see its function, data inputs, and connected modules.
            </SolutionSectionIntro>
            <ExplorerPreview />
          </div>
        </section>

        <SolutionResources
          useCases={useCases}
          faqs={faqs}
          faqName="mmlp-faq"
          featured={{
            label: "Site configuration",
            title: "Build the spatial view around your operations.",
            description: "Scope the zones, asset feeds, and connected modules that fit your logistics park.",
            href: "/contact",
            linkLabel: "Discuss configuration",
          }}
          closing={{
            title: "Planning a logistics park deployment?",
            description: "Discuss your infrastructure, data sources, deployment options, and operational workflows.",
          }}
        />
      </main>
      <Footer />
    </>
  );
}
