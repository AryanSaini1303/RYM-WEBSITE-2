"use client";

import Image from "next/image";
import { BentoCard, BentoGrid } from "./BentoGrid";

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

function CardMedia({ src, alt, dark = false, wide = false, objectPos = "object-center" }) {
  const sizes = wide ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw";

  if (dark) {
    return (
      <div className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className={`object-cover ${objectPos} opacity-75 transition duration-500 group-hover:scale-105`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071224] via-[#071224]/70 to-transparent" />
      </div>
    );
  }

  return (
    <div className="absolute inset-x-0 top-0 h-52 overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={`object-cover ${objectPos} opacity-100 transition duration-500 group-hover:scale-105`}
      />
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}

const bentoFeatures = [
  {
    num: "01",
    category: "Industrial Vision",
    name: "Computer Vision & Video Analytics",
    description: "Real-time safety, PPE, perimeter, and compliance monitoring.",
    proof: "Sub-100 ms triggers",
    href: "/solutions/computer-vision",
    cta: "Explore",
    Icon: EyeIcon,
    dark: true,
    className: "md:col-span-2",
    background: (
      <CardMedia
        src="/solutions/computer-vision.webp"
        alt="Computer Vision & Video Analytics"
        dark
        wide
      />
    ),
  },
  {
    num: "02",
    category: "Revenue Protection",
    name: "Weighbridge AI",
    description: "Dual-angle vehicle, axle, and weighment fraud validation.",
    proof: "Sub-2.4 s validation",
    href: "/solutions/weighbridge-ai",
    cta: "Explore",
    Icon: ScaleIcon,
    className: "md:col-span-1",
    background: (
      <CardMedia src="/solutions/weighbridge-ai-hero.webp" alt="Weighbridge AI" />
    ),
  },
  {
    num: "03",
    category: "Rail Logistics",
    name: "Rail Yard Management",
    description: "Automated wagon OCR, rake tracking, and FOIS sync.",
    proof: "58 wagons in < 2 min",
    href: "/solutions/rail-yard-management",
    cta: "Explore",
    Icon: TrainIcon,
    className: "md:col-span-1",
    background: (
      <CardMedia src="/solutions/rail-yard-hero.webp" alt="Rail Yard Management" />
    ),
  },
  {
    num: "04",
    category: "Spatial Operations",
    name: "YardWise Spatial Operations",
    description: "Live 3D asset, container, and slot visibility for yards.",
    proof: "Unified spatial view",
    href: "/solutions/yardwise",
    cta: "Explore",
    Icon: MapIcon,
    className: "md:col-span-2",
    background: (
      <CardMedia
        src="/solutions/yardwise-hero.webp"
        alt="YardWise Spatial Operations"
        wide
      />
    ),
  },
  {
    num: "05",
    category: "Document Intelligence",
    name: "Intellexa AI",
    description: "Searchable manuals, tenders, and archives with citations.",
    proof: "Source-linked answers",
    href: "/solutions/intellexa-ai",
    cta: "Explore",
    Icon: DocIcon,
    dark: true,
    className: "md:col-span-2",
    background: (
      <CardMedia
        src="/solutions/intellexa-ai-hero.webp"
        alt="Intellexa AI Document Intelligence"
        dark
        wide
      />
    ),
  },
  {
    num: "06",
    category: "Decision Intelligence",
    name: "Intelligent SLA / AI Business Analyst",
    description: "Automated KPI summaries, SLA alerts, and shift insights.",
    proof: "Plain-language analysis",
    href: "/solutions/intelligent-analyst",
    cta: "Explore",
    Icon: ChartIcon,
    className: "md:col-span-1",
    background: (
      <CardMedia
        src="/solutions/intelligent-analyst.webp"
        alt="Intelligent SLA / AI Business Analyst"
        objectPos="object-top"
      />
    ),
  },
  {
    num: "07",
    category: "Multimodal Logistics",
    name: "MMLP & Spatial Operations",
    description: "End-to-end orchestration for MMLPs, ICDs, and hubs.",
    proof: "Sub-minute allocation",
    href: "/solutions/mmlp-spatial-operations",
    cta: "Explore",
    Icon: CubeIcon,
    dark: true,
    className: "md:col-span-2",
    background: (
      <CardMedia
        src="/solutions/mmlp-spatial-operations.webp"
        alt="MMLP & Spatial Operations 3D Digital Twin"
        dark
        wide
      />
    ),
  },
  {
    num: "08",
    category: "System Integration",
    name: "Platform & Integration Services",
    description: "Edge deployment connecting CCTV, SCADA, PLCs, and ERP.",
    proof: "Air-gapped ready",
    href: "/solutions/platform-integration-services",
    cta: "Explore",
    Icon: PlugIcon,
    className: "md:col-span-1",
    background: (
      <CardMedia
        src="/solutions/platform-integration-hero.webp"
        alt="Platform & Integration Services edge server and SCADA hardware"
      />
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
