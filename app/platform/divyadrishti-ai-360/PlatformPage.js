"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScrollSteps, { useScrollSteps } from "../../components/ScrollSteps";

const architectureSteps = [
  {
    step: "01",
    title: "Connect & Ingest",
    subtitle: "Existing Cameras & Sensors",
    summary:
      "Connects to the CCTV cameras, weighbridge load-cells, and optical scanners already installed at your facility. No rip-and-replace required.",
    inputs: ["RTSP & ONVIF IP Cameras", "Weighbridge Indicators", "Optical Wagon Scanners", "Factory PLC Relays"],
    outcome: "Unified digital input stream feeding the local edge processing server.",
  },
  {
    step: "02",
    title: "On-Site Analysis",
    subtitle: "Local Computer Vision Models",
    summary:
      "Custom-trained models run on local hardware to recognize vehicle registration plates, check wheel boundaries, read wagon numbers, and detect safety hazards.",
    inputs: ["Dual-Angle License Plate Recognition", "Tire Deck Positioning", "11-Digit Wagon OCR", "Restricted Zone PPE Detection"],
    outcome: "Sub-second physical event identification with zero cloud roundtrips.",
  },
  {
    step: "03",
    title: "Business Verification",
    subtitle: "Rules & Permit Matching",
    summary:
      "Every physical event is instantly cross-referenced against approved electronic transit permits, e-Waybills, FOIS manifests, and site operating rules.",
    inputs: ["e-Waybill State Portals", "FOIS Freight Manifests", "Allowed Weight Tolerances", "Authorized Shift Schedules"],
    outcome: "Immediate detection of overhangs, weight tampering, or unauthorized vehicles.",
  },
  {
    step: "04",
    title: "Automated Action",
    subtitle: "Interlocks & System Records",
    summary:
      "The system controls boom barriers, triggers audible alerts, logs photographic evidence, and automatically syncs data into your SAP, Oracle, or ERP.",
    inputs: ["Boom Barrier Relays", "Supervisor Dashboard Alerts", "ERP Transaction Sync", "Photo-Verified Audit Logs"],
    outcome: "Automated gate dispatch, zero manual paperwork delays, and tamper-proof records.",
  },
];

const operationsScenarios = [
  {
    id: "weighbridge",
    name: "Weighbridge Validation",
    tag: "Revenue Protection",
    headline: "AI-Assisted Gross & Tare Verification",
    details: "Correlates front and rear vehicle number plates, validates wheel positioning on the deck, and matches net tonnage against the e-Waybill permit.",
    metrics: [
      { label: "Verification Time", value: "< 2.4 sec" },
      { label: "Deck Positioning", value: "100% Verified" },
      { label: "e-Waybill Match", value: "Automatic" },
    ],
    mockLogs: [
      { time: "14:28:02", event: "Vehicle approach detected on Scale 01", status: "INFO" },
      { time: "14:28:03", event: "Dual ANPR: Plate [HR-26-DK-4819] matched", status: "SUCCESS" },
      { time: "14:28:04", event: "Wheel boundary check: All axles safely on deck", status: "SUCCESS" },
      { time: "14:28:04", event: "Weight 42.18 MT matches transit permit #92018", status: "VERIFIED" },
      { time: "14:28:05", event: "Barrier raised. Transaction logged to SAP ERP", status: "DISPATCHED" },
    ],
  },
  {
    id: "railyard",
    name: "Rail Siding Operations",
    tag: "Demurrage Control",
    headline: "Automated 58-Wagon Line-Scan & FOIS Sync",
    details: "High-speed trackside cameras capture and transcribe 11-digit wagon numbers on moving freight trains and match them to the FOIS manifest.",
    metrics: [
      { label: "Rake Scan Speed", value: "58 wagons < 2 min" },
      { label: "Optical Accuracy", value: "99.4%" },
      { label: "Demurrage Reduction", value: "40%" },
    ],
    mockLogs: [
      { time: "11:15:20", event: "Locomotive entered siding tracking threshold", status: "INFO" },
      { time: "11:16:04", event: "Line-scan active at 12 km/h entry speed", status: "ACTIVE" },
      { time: "11:17:12", event: "58 wagons transcribed. 1 wagon flagged damaged stencil", status: "ALERT" },
      { time: "11:17:15", event: "Electronic rake manifest synchronized with FOIS", status: "SUCCESS" },
      { time: "11:17:18", event: "Siding operator notified for unloading sequence", status: "CONFIRMED" },
    ],
  },
  {
    id: "safety",
    name: "Plant Safety & Zones",
    tag: "Workforce Assurance",
    headline: "Real-Time Overhead Crane & Red-Zone Protection",
    details: "Continuously monitors hazardous zones around heavy machinery, ladle cars, and conveyor belts to prevent accidents before they occur.",
    metrics: [
      { label: "Trigger Latency", value: "< 100 ms" },
      { label: "Hardware Relay", value: "Direct PLC Interlock" },
      { label: "False Alarms", value: "< 0.1%" },
    ],
    mockLogs: [
      { time: "09:42:11", event: "Gantry crane 03 hoist cycle initiated", status: "INFO" },
      { time: "09:42:15", event: "Personnel boundary alert: Worker entering red zone", status: "WARNING" },
      { time: "09:42:15", event: "Local strobe and audio warning triggered via PLC relay", status: "TRIGGERED" },
      { time: "09:42:18", event: "Worker cleared zone. Safe status restored", status: "RESOLVED" },
      { time: "09:42:20", event: "Incident recorded to safety compliance log", status: "LOGGED" },
    ],
  },
];

const technicalSpecs = [
  {
    category: "Camera & Sensor Inputs",
    items: [
      "Standard IP CCTV cameras (RTSP, ONVIF Profile S/G/T)",
      "Brands supported: Hikvision, Dahua, Axis, CP Plus, FLIR",
      "Weighbridge digital indicators (RS-232, RS-485, Modbus)",
      "Line-scan optical rail wagon scanners",
      "Thermal inspection and laser positioning sensors",
    ],
  },
  {
    category: "Hardware & On-Site Deployment",
    items: [
      "Industrial edge computing appliances (NVIDIA Jetson / Industrial PCs)",
      "On-premise rackmount servers (Dell, HPE, Supermicro)",
      "100% air-gapped operation with zero mandatory internet egress",
      "Ruggedized enclosures rated IP66 for dust and heat tolerance",
      "Low power consumption with local battery backup support",
    ],
  },
  {
    category: "Enterprise System Integration",
    items: [
      "Direct API and database connectors for SAP S/4HANA & ECC",
      "Oracle Fusion & legacy warehouse management systems (WMS)",
      "Indian Railways FOIS (Freight Operations Information System)",
      "National e-Waybill and state mining transit permit portals",
      "Export formats: JSON, XML, REST API, MQTT, automated CSV/PDF",
    ],
  },
  {
    category: "Compliance & Security",
    items: [
      "Role-based access control (RBAC) with audit logging",
      "Encrypted photographic evidence storage",
      "DPIIT recognized and Startup India certified architecture",
      "No customer data sent to third-party public AI providers",
      "Compatible with strict industrial cybersecurity policies",
    ],
  },
];

export default function PlatformPage() {
  const [activeStep, setActiveStep, stepTrack] = useScrollSteps(architectureSteps.length);
  const [activeScenarioIdx, setActiveScenarioIdx, scenarioTrack] = useScrollSteps(operationsScenarios.length);
  const reduceMotion = useReducedMotion();

  const currentScenario = operationsScenarios[activeScenarioIdx] || operationsScenarios[0];

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0A192F]">
      <Navbar />

      {/* 1. Hero Section - Crisp, Modern & Grounded */}
      <section className="relative overflow-hidden bg-[#0A192F] text-white py-20 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(37,99,232,0.22),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(0,203,167,0.12),transparent_40%)]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-white/5 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00CBA7]">
              OPERATIONAL INTELLIGENCE PLATFORM
            </div>

            <h1 className="heading-on-dark mt-5 font-heading text-4xl font-black leading-tight sm:text-5xl lg:text-6xl text-white">
              DivyaDrishti AI 360
            </h1>

            <p className="mt-5 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              A unified operating intelligence layer connecting cameras, weighbridge load-cells, optical scanners, and enterprise systems. Monitor physical activities in real time, prevent exceptions, and automate frontline workflows.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-[#00CBA7] px-7 py-3.5 text-xs font-extrabold text-[#0A192F] transition hover:bg-[#3EDE9F] shadow-sm"
              >
                Request Architecture Walkthrough →
              </Link>
              <Link
                href="/#solutions"
                className="rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-xs font-extrabold text-white transition hover:bg-white/10"
              >
                Explore Specialized Modules
              </Link>
            </div>
          </motion.div>

          {/* Core Practical Highlights */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/10 pt-10 text-xs text-slate-300">
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <span className="font-mono text-[10px] font-bold text-[#00CBA7] uppercase">Zero Rip & Replace</span>
              <p className="mt-1 font-bold text-white text-sm">Uses Existing Cameras</p>
              <p className="mt-1 text-slate-400 leading-5">Compatible with your existing CCTV network, load-cells, and PLC controllers.</p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <span className="font-mono text-[10px] font-bold text-[#00CBA7] uppercase">Local Reliability</span>
              <p className="mt-1 font-bold text-white text-sm">Runs On-Premise</p>
              <p className="mt-1 text-slate-400 leading-5">Operates 100% locally on site. Works continuously without internet connectivity.</p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <span className="font-mono text-[10px] font-bold text-[#00CBA7] uppercase">Frontline Speed</span>
              <p className="mt-1 font-bold text-white text-sm">Sub-2.4s Validation</p>
              <p className="mt-1 text-slate-400 leading-5">Instantaneous plate reading, boundary checks, and boom barrier trigger control.</p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <span className="font-mono text-[10px] font-bold text-[#00CBA7] uppercase">Enterprise Ready</span>
              <p className="mt-1 font-bold text-white text-sm">SAP, FOIS & e-Waybill</p>
              <p className="mt-1 text-slate-400 leading-5">Automated synchronization with electronic manifests and enterprise ERPs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive End-to-End Architecture Walkthrough */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
            Platform Architecture
          </p>
          <h2 className="mt-2 font-heading text-3xl font-black text-[#0A192F] sm:text-4xl">
            How DivyaDrishti AI 360 Works in Practice
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            A reliable 4-step data pipeline that translates raw physical activity into verified business records.
          </p>
        </div>

        {/* 4 Interactive Steps */}
        <div className="mt-12">
          <ScrollSteps track={stepTrack} count={architectureSteps.length}>
            <div className="grid gap-4 md:grid-cols-4">
          {architectureSteps.map((item, idx) => {
            const isActive = activeStep === idx;
            return (
              <div
                key={item.step}
                onClick={() => setActiveStep(idx)}
                className={`cursor-pointer rounded-2xl p-6 border transition-all duration-200 ${
                  isActive
                    ? "border-[#2563E8] bg-white shadow-md ring-2 ring-blue-500/10"
                    : "border-slate-200 bg-white hover:border-slate-300 shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-xs font-black ${isActive ? "text-[#2563E8]" : "text-slate-400"}`}>
                    STEP {item.step}
                  </span>
                  {isActive && <span className="h-2 w-2 rounded-full bg-[#2563E8]" />}
                </div>

                <h3 className="mt-4 font-heading text-lg font-bold text-[#0A192F]">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-[10px] text-slate-500 uppercase">
                  {item.subtitle}
                </p>

                <p className="mt-3 text-xs leading-5 text-slate-600">
                  {item.summary}
                </p>
              </div>
            );
          })}
        </div>

        {/* Active Step Deep-Dive Card */}
        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-7 sm:p-10 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="font-mono text-[10px] font-bold text-[#2563E8] uppercase tracking-wider">
                Detailed Workflow · Step {architectureSteps[activeStep].step}
              </span>
              <h3 className="mt-2 font-heading text-2xl font-black text-[#0A192F]">
                {architectureSteps[activeStep].title} — {architectureSteps[activeStep].subtitle}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {architectureSteps[activeStep].summary}
              </p>

              <div className="mt-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Key Ingestion / Integration Points
                </p>
                <ul className="grid gap-2 sm:grid-cols-2 text-xs font-semibold text-slate-700">
                  {architectureSteps[activeStep].inputs.map((inp) => (
                    <li key={inp} className="flex items-center gap-2">
                      <span className="text-[#00CBA7] font-bold">✓</span>
                      <span>{inp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0A192F] p-6 text-white border border-slate-800">
              <span className="font-mono text-[9px] font-bold uppercase text-[#00CBA7] tracking-wider">
                Delivered Operational Outcome
              </span>
              <p className="mt-2 font-heading text-lg font-bold text-white">
                {architectureSteps[activeStep].outcome}
              </p>
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>Deterministic latency: &lt; 100 ms</span>
                <span className="text-[#00CBA7] font-bold">Audit-Ready</span>
              </div>
            </div>
          </div>
            </div>
          </ScrollSteps>
        </div>
      </section>

      {/* 3. Live Operational Console Mockup (Interactive UI Showcase) */}
      <section className="border-y border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ScrollSteps track={scenarioTrack} count={operationsScenarios.length}>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
                Console Simulation
              </p>
              <h2 className="mt-2 font-heading text-3xl font-black text-[#0A192F] sm:text-4xl">
                What Site Operators & Supervisors See
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Intuitive, clean interface designed for high-stress frontline environments.
              </p>
            </div>

            {/* Scenario Switcher Tabs */}
            <div className="flex flex-wrap gap-2">
              {operationsScenarios.map((sc, scIdx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setActiveScenarioIdx(scIdx)}
                  className={`rounded-full px-4 py-2 font-mono text-xs font-bold transition-all ${
                    activeScenarioIdx === scIdx
                      ? "bg-[#0A192F] text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {sc.name}
                </button>
              ))}
            </div>
          </div>

          {/* The Console Frame */}
          <div className="overflow-hidden rounded-3xl border border-slate-300 bg-[#071224] text-white shadow-xl">
            {/* Console Header Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-6 py-4 text-xs font-mono">
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-bold text-white">DIVYADRISHTI LIVE CONSOLE</span>
                <span className="text-slate-400">·</span>
                <span className="text-[#00CBA7]">{currentScenario.headline}</span>
              </div>
              <div className="hidden sm:flex items-center gap-4 text-slate-400 text-[11px]">
                <span>STATUS: OPERATIONAL</span>
                <span>LOCAL LATENCY: 34ms</span>
                <span className="bg-white/10 px-2 py-0.5 rounded text-white">AIR-GAPPED MODE</span>
              </div>
            </div>

            {/* Console Body Grid */}
            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12">
              {/* Left Live Stream Simulation */}
              <div className="relative overflow-hidden rounded-2xl bg-black/60 border border-white/10 min-h-72 lg:col-span-7 flex flex-col justify-between p-5">
                <Image
                  src={
                    activeScenario === "weighbridge"
                      ? "/solutions/weighbridge-ai.webp"
                      : activeScenario === "railyard"
                      ? "/solutions/rail-yard-management.webp"
                      : "/solutions/computer-vision.webp"
                  }
                  alt={currentScenario.name}
                  fill
                  className="object-cover opacity-60"
                />
                
                {/* Overlay Indicators */}
                <div className="relative flex justify-between items-start text-xs font-mono">
                  <span className="rounded bg-black/80 px-2 py-1 text-emerald-400 border border-emerald-500/30">
                    CAM 01 · FEED ACTIVE
                  </span>
                  <span className="rounded bg-black/80 px-2 py-1 text-slate-300">
                    1080P @ 30 FPS
                  </span>
                </div>

                <div className="relative space-y-2 mt-auto text-xs font-mono">
                  <div className="inline-block rounded bg-black/85 px-3 py-1.5 border border-[#2563E8]">
                    <span className="text-slate-300">DETECTION: </span>
                    <span className="text-white font-bold">{currentScenario.tag}</span>
                  </div>
                  <div className="block rounded bg-black/85 p-2 border border-white/15 text-[11px] text-slate-300">
                    {currentScenario.details}
                  </div>
                </div>
              </div>

              {/* Right Telemetry & Event Log */}
              <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
                {/* Key Metrics */}
                <div className="grid grid-cols-3 gap-2">
                  {currentScenario.metrics.map((m) => (
                    <div key={m.label} className="rounded-xl bg-white/5 border border-white/5 p-3 text-center">
                      <p className="font-heading text-base font-bold text-white">{m.value}</p>
                      <p className="mt-1 font-mono text-[9px] uppercase text-slate-400">{m.label}</p>
                    </div>
                  ))}
                </div>

                {/* Event Audit Stream */}
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
                    <span className="font-mono text-[10px] font-bold text-slate-400 uppercase">
                      Live Transaction Audit Trail
                    </span>
                    <span className="font-mono text-[9px] text-[#00CBA7]">REAL-TIME</span>
                  </div>

                  <div className="space-y-2 font-mono text-xs">
                    {currentScenario.mockLogs.map((log) => (
                      <div key={log.time} className="flex items-center justify-between rounded-lg bg-black/30 p-2 border border-white/5 text-[11px]">
                        <span className="text-slate-400 mr-2 shrink-0">{log.time}</span>
                        <span className="text-slate-200 truncate flex-1">{log.event}</span>
                        <span className={`ml-2 text-[9px] font-bold px-1.5 py-0.5 rounded ${
                          log.status === "SUCCESS" || log.status === "VERIFIED"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : log.status === "WARNING" || log.status === "ALERT"
                            ? "bg-amber-500/20 text-amber-400"
                            : "bg-blue-500/20 text-blue-400"
                        }`}>
                          {log.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 text-right">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#00CBA7] hover:underline"
                  >
                    <span>Request Demo on Your Site Data</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
            </div>
          </ScrollSteps>
        </div>
      </section>

      {/* 4. Technical Integration & Hardware Compatibility Matrix */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
            System Specifications
          </p>
          <h2 className="mt-2 font-heading text-3xl font-black text-[#0A192F] sm:text-4xl">
            Compatibility & Integration Matrix
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Engineered to connect with legacy industrial field hardware, modern sensors, and enterprise databases.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {technicalSpecs.map((spec) => (
            <div key={spec.category} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-heading text-base font-bold text-[#0A192F] border-b border-slate-100 pb-3">
                {spec.category}
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-600">
                {spec.items.map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <span className="text-[#2563E8] font-bold mt-0.5">•</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Closing CTA */}
      <section className="bg-[#2563E8] px-5 py-16 text-white sm:px-8 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="heading-on-dark font-heading text-3xl font-black sm:text-4xl text-white">
              Ready to connect your physical operations?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
              Schedule a technical consultation to review your camera setup, weighbridge hardware, and operational goals.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-[#0A192F] px-7 py-3.5 text-xs font-extrabold text-white transition hover:bg-black shadow-sm"
            >
              Book a Demo
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-white px-7 py-3.5 text-xs font-extrabold text-[#0A192F] transition hover:bg-slate-100 shadow-sm"
            >
              Request Architecture Consultation →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
