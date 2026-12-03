import Link from "next/link";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Case Studies & Operational Proofs | RYM Grenergy",
  description:
    "Documented field studies across high-tonnage weighbridges, industrial rail sidings, container freight stations, and heavy manufacturing facilities.",
};

const caseStudies = [
  {
    num: "01",
    sector: "Mining & Minerals",
    title: "Eliminating Multi-Crore Revenue Leakage at High-Tonnage Weighbridges",
    summary:
      "A high-volume mineral transit checkpoint faced recurrent revenue leakage due to off-deck axle hanging, double weighment, and registration plate swapping.",
    solution: "Weighbridge AI Deployment",
    metrics: [
      { label: "Validation Cycle", value: "< 2.4 s" },
      { label: "Tamper Detection", value: "99.8%" },
      { label: "Audit Evidence", value: "100% Photographic" },
    ],
    image: "/solutions/weighbridge-ai.webp",
    link: "/solutions/weighbridge-ai",
  },
  {
    num: "02",
    sector: "Rail Logistics & Freight Sidings",
    title: "Line-Scan Optical Recognition for 58-Wagon Rakes in Under 120 Seconds",
    summary:
      "Manual yard personnel walked along slow trains with clipboards in extreme weather to record wagon numbers, resulting in delayed turnaround and heavy demurrage fines.",
    solution: "Rail Yard Management Deployment",
    metrics: [
      { label: "58-Wagon Scan Time", value: "< 2 mins" },
      { label: "Demurrage Reduction", value: "40%" },
      { label: "System Sync", value: "Live FOIS API" },
    ],
    image: "/solutions/rail-yard-management.webp",
    link: "/solutions/rail-yard-management",
  },
  {
    num: "03",
    sector: "Multimodal Logistics & ICDs",
    title: "YardWise Spatial Twin Eliminating Unnecessary Container Re-Handling",
    summary:
      "Container locations recorded on paper caused reach stackers to perform dozens of unproductive container lifts per shift looking for buried cargo.",
    solution: "YardWise Spatial Operations",
    metrics: [
      { label: "Re-Handling Reduction", value: "42%" },
      { label: "Slot Allocation", value: "Instantaneous" },
      { label: "Digital Twin", value: "3D Coordinate Map" },
    ],
    image: "/solutions/yardwise.webp",
    link: "/solutions/yardwise",
  },
  {
    num: "04",
    sector: "Power Generation & Utilities",
    title: "Intellexa AI: Extracting Verified Ground Truth from 5,000+ Page Archives",
    summary:
      "Plant technicians faced hours of downtime searching vendor manuals during equipment trips, risking incorrect actions from generic AI hallucinations.",
    solution: "Intellexa Document Intelligence",
    metrics: [
      { label: "Answer Latency", value: "< 3 s" },
      { label: "Citation Precision", value: "Clause & Page Anchors" },
      { label: "Data Exposure", value: "0% (Air-gapped)" },
    ],
    image: "/solutions/intellexa-ai.webp",
    link: "/solutions/intellexa-ai",
  },
  {
    num: "05",
    sector: "Heavy Manufacturing & Steel",
    title: "Sub-100ms Computer Vision Triggers for Overhead Crane Clearance Zones",
    summary:
      "Preventing worker entry into high-risk red zones beneath ladle cars and active overhead cranes without shutting down unaffected production lines.",
    solution: "Computer Vision & Video Analytics",
    metrics: [
      { label: "Event Trigger Latency", value: "< 100 ms" },
      { label: "Relay Control", value: "Direct PLC Hardware" },
      { label: "Camera Support", value: "Legacy RTSP/ONVIF" },
    ],
    image: "/solutions/computer-vision.webp",
    link: "/solutions/computer-vision",
  },
];

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-[#F7F9FC] text-[#0A192F]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#071224] text-white py-20 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(37,99,232,0.28),transparent_40%),radial-gradient(circle_at_75%_75%,rgba(0,203,167,0.16),transparent_35%)]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00CBA7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00CBA7]" />
              05 · Field Deployment Proofs
            </div>

            <h1 className="heading-on-dark mt-6 font-heading text-4xl font-black leading-[1.04] sm:text-5xl lg:text-7xl">
              Intelligence Proven in the Real World.
            </h1>

            <p className="mt-5 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Documented operational outcomes across heavy mining, freight rail yards, multimodal container depots, and high-stakes industrial plants.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-[#00CBA7] px-7 py-3.5 text-xs font-extrabold text-[#071224] shadow-md transition hover:bg-[#3EDE9F]"
              >
                Schedule Technical Case Review →
              </Link>
              <Link
                href="/#solutions"
                className="rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-xs font-extrabold text-white backdrop-blur transition hover:bg-white/10"
              >
                Explore Solutions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Showcase */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="space-y-12">
          {caseStudies.map((study) => (
            <article
              key={study.title}
              className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl lg:grid-cols-12"
            >
              <div className="relative min-h-72 lg:col-span-5 bg-slate-100">
                <Image
                  src={study.image}
                  alt={study.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-black text-[#2563E8]">
                      CASE {study.num} · {study.sector}
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-[9px] font-bold text-slate-600">
                      {study.solution}
                    </span>
                  </div>

                  <h2 className="mt-4 font-heading text-2xl font-black text-[#0A192F]">
                    {study.title}
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {study.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5">
                    {study.metrics.map((metric) => (
                      <div key={metric.label} className="rounded-2xl bg-[#F7F9FC] p-3 text-center border border-slate-100">
                        <p className="font-heading text-base sm:text-lg font-black text-[#0A192F]">
                          {metric.value}
                        </p>
                        <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-slate-400">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={study.link}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#2563E8] hover:underline"
                  >
                    <span>View Solution Architecture</span>
                    <span>→</span>
                  </Link>

                  <Link
                    href="/contact"
                    className="rounded-full bg-[#0A192F] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#2563E8] transition"
                  >
                    Discuss Similar Use Case
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#2563E8] px-5 py-20 text-white sm:px-8 lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="heading-on-dark font-heading text-3xl font-black sm:text-4xl text-white">
              Ready to achieve measurable operational impact?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100">
              Start with a focused pilot on one weighbridge, freight siding, or production zone.
            </p>
          </div>
          <Link
            href="/contact"
            className="w-fit rounded-full bg-white px-7 py-3.5 text-xs font-extrabold text-[#0A192F] shadow-sm transition hover:bg-slate-100"
          >
            Book a Technical Consultation →
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
