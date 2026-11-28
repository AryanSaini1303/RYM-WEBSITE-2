"use client";

import Image from "next/image";
import { BentoCard, BentoGrid, Marquee } from "./BentoGrid";

const docFiles = [
  { name: "Operations_Manual.pdf", body: "Equipment tolerances, SOPs & inspection intervals indexed." },
  { name: "Safety_Compliance.pdf", body: "Clause-linked regulatory standards & site audit rules." },
  { name: "Dam_Hydrology.pdf", body: "Historical telemetry & schematic extraction records." },
  { name: "Tender_Specs.xlsx", body: "Structured BOQ tables & vendor compliance matrices." },
];

const nexoraEvents = [
  { tag: "CRM", text: "Enterprise lead assigned to Solutions", time: "2m ago" },
  { tag: "HRM", text: "Shift roster & attendance verified", time: "8m ago" },
  { tag: "ERP", text: "Dispatch & procurement order synced", time: "14m ago" },
];

function EyeIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  );
}

function ScaleIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
    </svg>
  );
}

function TrainIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h8m-8 4h8m-4 4v3m-5-3h10a2 2 0 002-2V6a2 2 0 00-2-2H7a2 2 0 00-2 2v7a2 2 0 002 2zm1 4l-2 2m10-2l2 2" />
    </svg>
  );
}

function MapIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
    </svg>
  );
}

function DocIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );
}

function LayersIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  );
}

function ChartIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );
}

function CubeIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  );
}

function PlugIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
  );
}

const bentoFeatures = [
  {
    num: "01",
    category: "Industrial Vision",
    name: "Computer Vision & Video Analytics",
    description:
      "AI-powered visual intelligence for safety, security, compliance, asset visibility and operational monitoring.",
    proof: "Sub-100 ms event triggers",
    href: "/solutions/computer-vision",
    cta: "View solution",
    Icon: EyeIcon,
    dark: true,
    className: "md:col-span-2",
    background: (
      <div className="absolute inset-0">
        <Image
          src="/solutions/computer-vision.png"
          alt="Computer Vision & Video Analytics"
          fill
          sizes="(max-width: 768px) 100vw, 66vw"
          className="object-cover opacity-55 transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071224] via-[#071224]/30 to-transparent" />
      </div>
    ),
  },
  {
    num: "02",
    category: "Revenue Protection",
    name: "Weighbridge AI",
    description:
      "AI-assisted weighbridge validation and vehicle movement intelligence for stronger transaction integrity.",
    proof: "Sub-2.4 s validation",
    href: "/solutions/weighbridge-ai",
    cta: "View solution",
    Icon: ScaleIcon,
    className: "md:col-span-1",
    background: (
      <div className="absolute inset-x-0 top-0 h-56 overflow-hidden [mask-image:linear-gradient(to_top,transparent_15%,#000_100%)]">
        <Image
          src="/solutions/weighbridge-ai-hero.jpg"
          alt="Weighbridge AI"
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover opacity-80 transition duration-500 group-hover:scale-105"
        />
      </div>
    ),
  },
  {
    num: "03",
    category: "Rail Logistics",
    name: "Rail Yard Management",
    description:
      "Connected rail-yard operations combining rake visibility, wagon intelligence, yard planning and dashboards.",
    proof: "58-wagon scan in under 2 min",
    href: "/solutions/rail-yard-management",
    cta: "View solution",
    Icon: TrainIcon,
    className: "md:col-span-1",
    background: (
      <div className="absolute inset-x-0 top-0 h-56 overflow-hidden [mask-image:linear-gradient(to_top,transparent_15%,#000_100%)]">
        <Image
          src="/solutions/rail-yard-hero.jpg"
          alt="Rail Yard Management"
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover opacity-80 transition duration-500 group-hover:scale-105"
        />
      </div>
    ),
  },
  {
    num: "04",
    category: "Spatial Operations",
    name: "YardWise Spatial Operations",
    description:
      "A spatial operations platform for yards, ICDs, container depots and warehouses.",
    proof: "Unified spatial visibility",
    href: "/solutions/yardwise",
    cta: "View solution",
    Icon: MapIcon,
    className: "md:col-span-2",
    background: (
      <div className="absolute inset-x-0 top-0 h-64 overflow-hidden [mask-image:linear-gradient(to_top,transparent_15%,#000_100%)]">
        <Image
          src="/solutions/yardwise-hero.jpg"
          alt="YardWise Spatial Operations"
          fill
          sizes="(max-width: 768px) 100vw, 66vw"
          className="object-cover opacity-75 transition duration-500 group-hover:scale-105"
        />
      </div>
    ),
  },
  {
    num: "05",
    category: "Document Intelligence",
    name: "Intellexa AI",
    description:
      "Transform large document collections into searchable, contextual and actionable knowledge.",
    proof: "Source-linked answers",
    href: "/solutions/intellexa-ai",
    cta: "View solution",
    Icon: DocIcon,
    className: "md:col-span-1",
    background: (
      <Marquee className="absolute top-14 [mask-image:linear-gradient(to_top,transparent_30%,#000_100%)]">
        {docFiles.map((f) => (
          <figure
            key={f.name}
            className="w-40 shrink-0 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 blur-[0.6px] transition-all duration-300 group-hover:blur-none"
          >
            <figcaption className="font-mono text-[10px] font-bold text-[#2563E8]">
              {f.name}
            </figcaption>
            <blockquote className="mt-1.5 text-[11px] leading-4 text-slate-600">
              {f.body}
            </blockquote>
          </figure>
        ))}
      </Marquee>
    ),
  },
  {
    num: "06",
    category: "Enterprise Automation",
    name: "Nexora One",
    description:
      "Connect CRM, HRM, ERP and management workflows through a configurable business operating system.",
    proof: "One connected workflow layer",
    href: "/solutions/nexora-one",
    cta: "View solution",
    Icon: LayersIcon,
    className: "md:col-span-1",
    background: (
      <div className="absolute inset-x-4 top-14 space-y-2 [mask-image:linear-gradient(to_top,transparent_25%,#000_100%)] transition duration-300 group-hover:scale-[1.02]">
        {nexoraEvents.map((ev) => (
          <div
            key={ev.tag}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs shadow-xs"
          >
            <div className="flex items-center gap-2.5">
              <span className="rounded bg-[#0A192F] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#00CBA7]">
                {ev.tag}
              </span>
              <span className="truncate font-semibold text-[#0A192F]">{ev.text}</span>
            </div>
            <span className="font-mono text-[9px] text-slate-400">{ev.time}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    num: "07",
    category: "Decision Intelligence",
    name: "Intelligent SLA / AI Business Analyst",
    description:
      "Turn operational and business data into summaries, trends, explanations and actionable recommendations.",
    proof: "Plain-language exception analysis",
    href: "/solutions/intelligent-analyst",
    cta: "View solution",
    Icon: ChartIcon,
    className: "md:col-span-1",
    background: (
      <div className="absolute inset-x-5 top-14 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 [mask-image:linear-gradient(to_top,transparent_25%,#000_100%)] transition duration-300 group-hover:scale-[1.03]">
        <p className="font-mono text-[9px] font-bold uppercase text-[#2563E8]">
          KPI Trend · Shift Variance
        </p>
        <div className="mt-3 flex h-16 items-end gap-2">
          {[42, 65, 58, 84, 72, 92, 88].map((h, idx) => (
            <div
              key={idx}
              className="flex-1 rounded-t-md bg-gradient-to-t from-[#2563E8] to-[#00CBA7]"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    num: "08",
    category: "Multimodal Logistics",
    name: "MMLP & Spatial Operations",
    description:
      "Integrated spatial orchestration for multimodal logistics parks, ICDs, container terminals, and freight hubs.",
    proof: "Sub-minute slot allocation",
    href: "/solutions/mmlp-spatial-operations",
    cta: "View solution",
    Icon: CubeIcon,
    dark: true,
    className: "md:col-span-2",
    background: (
      <div className="absolute inset-0">
        <Image
          src="/solutions/mmlp-spatial-operations.png"
          alt="MMLP & Spatial Operations 3D Digital Twin"
          fill
          sizes="(max-width: 768px) 100vw, 66vw"
          className="object-cover opacity-50 transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071224] via-[#071224]/35 to-transparent" />
      </div>
    ),
  },
  {
    num: "09",
    category: "System Integration",
    name: "Platform & Integration Services",
    description:
      "Enterprise engineering and edge deployment connecting legacy systems, SCADA, PLCs and AI pipelines.",
    proof: "100% sovereign & air-gapped compliance",
    href: "/solutions/platform-integration-services",
    cta: "View solution",
    Icon: PlugIcon,
    className: "md:col-span-1",
    background: (
      <div className="absolute inset-x-4 top-16 flex flex-wrap items-center justify-center gap-2 [mask-image:linear-gradient(to_top,transparent_25%,#000_100%)] transition duration-300 group-hover:scale-105">
        {["CCTV / RTSP", "SCADA", "PLCs", "FOIS API", "SAP / ERP", "DivyaDrishti AI"].map(
          (node, idx) => (
            <span
              key={node}
              className={`rounded-full border px-3 py-1 font-mono text-[10px] font-bold ${
                idx === 5
                  ? "border-[#2563E8] bg-[#0A192F] text-[#00CBA7]"
                  : "border-slate-200 bg-[#F8FAFC] text-slate-700"
              }`}
            >
              {node}
            </span>
          )
        )}
      </div>
    ),
  },
];

export default function SolutionsBento() {
  return (
    <BentoGrid className="mt-12">
      {bentoFeatures.map((feature) => (
        <BentoCard key={feature.num} {...feature} />
      ))}
    </BentoGrid>
  );
}
