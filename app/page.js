"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SolutionsBento from "./components/SolutionsBento";
import IndustriesOrbit from "./components/IndustriesOrbit";
import { products } from "./data/products";

const proofPoints = [
  ["/kpit.png", "KPIT Sparkle 2025", "Gold Winner"],
  ["/dPIIT.png", "DPIIT", "Recognised Startup"],
  ["/tIDES.png", "TIDES IIT Roorkee", "Incubated Venture"],
  ["/IHUB.png", "i-Hub Ahmedabad", "Innovation Ecosystem"],
];

const platformSteps = [
  ["01", "Connect", "Cameras, machines, documents and enterprise systems"],
  ["02", "Understand", "Domain-specific vision, rules and data intelligence"],
  ["03", "Act", "Alerts, approvals and automated operational workflows"],
  ["04", "Improve", "Unified visibility, evidence and measurable outcomes"],
];

const deploymentMetrics = [
  ["< 2.4 s", "Validation cycle"],
  ["Dual angle", "Vehicle identification"],
  ["Live", "Permit correlation"],
  ["Traceable", "Digital evidence"],
];

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  function submitEnquiry(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-[#F7F9FC] text-[#0A192F]">
      {/* Shared Navigation Header */}
      <Navbar />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(37,99,232,0.09),transparent_34%),radial-gradient(circle_at_90%_30%,rgba(0,203,167,0.08),transparent_28%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#2563E8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00CBA7]" /> Industrial AI built for real operations
            </div>
            <h1 className="max-w-2xl font-heading text-5xl font-black leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              See operations clearly. <span className="text-[#2563E8]">Act faster.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              RYM turns cameras, machines, documents and enterprise data into one operational intelligence layer—so teams can detect exceptions, automate workflows and make better decisions.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#platform"
                className="rounded-full bg-[#0A192F] px-6 py-3.5 text-center text-sm font-extrabold text-white transition hover:bg-[#2563E8]"
              >
                Explore the Platform <span className="ml-1 text-[#00CBA7]">→</span>
              </a>
              <a
                href="#contact"
                className="rounded-full border border-slate-300 bg-white px-6 py-3.5 text-center text-sm font-extrabold transition hover:border-[#2563E8] hover:text-[#2563E8]"
              >
                Discuss Your Use Case
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2 font-mono text-[10px] font-bold uppercase text-slate-600">
              {["Existing infrastructure", "Private deployment", "Modular rollout"].map((item) => (
                <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-2">✓ {item}</span>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-[#0A192F] shadow-2xl shadow-slate-300/60">
            <Image
              src="/hero-industrial-ai.jpg"
              width={1400}
              height={900}
              priority
              alt="Connected rail and logistics operations"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071224] via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 text-white sm:flex-row sm:items-end sm:justify-between sm:p-7">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00CBA7]">Live operational intelligence</p>
                <p className="mt-1 font-heading text-xl font-bold text-white">From physical activity to verified action</p>
              </div>
              <span className="w-fit rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-[10px]">ON-PREMISE READY</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust & Recognition */}
      <section aria-label="Trust and recognition" className="border-b border-slate-200 bg-[#0A192F] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-white/10 px-5 sm:px-8 lg:grid-cols-4">
          {proofPoints.map(([logo, title, detail]) => (
            <div key={title} className="flex items-center gap-4 bg-[#0A192F] px-4 py-6 sm:px-6">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white p-1.5 shadow-sm">
                <Image
                  src={logo}
                  alt={title}
                  width={56}
                  height={56}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="font-heading text-sm font-extrabold text-white sm:text-base">{title}</p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-[#00CBA7] sm:text-[10px]">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. DivyaDrishti AI 360 */}
      <section id="platform" className="scroll-mt-20 border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <SectionHeading
            eyebrow="DivyaDrishti AI 360"
            title="One platform. Every operational signal."
            copy="Connect the systems already in use, apply domain intelligence and deliver evidence directly into frontline workflows."
          />
          <div className="mt-12 grid overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-4">
            {platformSteps.map(([num, title, copy]) => (
              <div key={num} className="bg-white p-6 lg:p-7">
                <span className="font-mono text-xs font-black text-[#2563E8]">{num}</span>
                <h3 className="mt-7 font-heading text-xl font-black">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-4 rounded-2xl bg-[#0A192F] px-6 py-5 text-white md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="font-heading text-lg font-bold text-white">Built around your infrastructure and security model.</p>
              <p className="mt-1 text-sm text-slate-300">Deploy on-premise, air-gapped, private cloud or hybrid edge—and expand from one proven outcome.</p>
            </div>
            <Link href="/platform/divyadrishti-ai-360" className="text-sm font-extrabold text-[#00CBA7]">
              Explore Platform Architecture →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Solutions */}
      <section id="solutions" className="scroll-mt-20 mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Solutions"
          title="Purpose-built intelligence for complex operations."
          copy="Each solution translates the DivyaDrishti platform into a defined operational workflow, with dedicated capabilities, integrations, deployment options and a technical consultation path."
        />
        <SolutionsBento />
      </section>

      {/* 5. Industries */}
      <section id="industries" className="scroll-mt-20 border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Industries"
            title="Designed for complex physical operations."
            copy="A common intelligence platform, configured for the workflows, systems and security constraints of each sector."
          />
          <IndustriesOrbit />
        </div>
      </section>

      {/* 6. Featured Deployment */}
      <section id="deployment" className="scroll-mt-20 bg-[#0A192F] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00CBA7]">
              Featured deployment · Mining & minerals
            </p>
            <h2 className="heading-on-dark mt-4 font-heading text-4xl font-black leading-tight sm:text-5xl">
              AI-assisted weighbridge validation.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
              Vehicle identity, positioning and weighbridge transactions are correlated in one operational workflow to strengthen checks and create traceable evidence.
            </p>
            <Link
              href="/solutions/weighbridge-ai"
              className="mt-7 inline-flex rounded-full bg-[#00CBA7] px-6 py-3 text-sm font-extrabold text-[#0A192F] transition hover:bg-[#3EDE9F]"
            >
              Explore Weighbridge AI →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {deploymentMetrics.map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
                <p className="font-heading text-2xl font-black text-white sm:text-3xl">{value}</p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Conversion CTA */}
      <section id="contact" className="scroll-mt-20 px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-[#0A192F] text-white shadow-2xl shadow-slate-300/40 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="p-7 sm:p-10 lg:p-12">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00CBA7]">
              Start with one operational challenge
            </p>
            <h2 className="mt-4 font-heading text-4xl font-black text-white sm:text-5xl">
              Let&apos;s identify the first measurable outcome.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-6 text-slate-300">
              Share the site, systems and workflow you want to improve. The next step is a focused technical discussion—not a generic sales presentation.
            </p>
            <div className="mt-8 space-y-3 font-mono text-[11px] text-slate-300">
              <p>✓ Site and use-case review</p>
              <p>✓ Integration feasibility</p>
              <p>✓ Pilot scope and success criteria</p>
            </div>
          </div>
          <div className="bg-white p-7 text-[#0A192F] sm:p-10 lg:p-12">
            {submitted ? (
              <div className="grid min-h-72 place-items-center text-center">
                <div>
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-50 text-xl text-emerald-700">✓</span>
                  <h3 className="mt-4 font-heading text-2xl font-black">Request received</h3>
                  <p className="mt-2 text-sm text-slate-600">The engineering team will review your requirement and contact you.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={submitEnquiry} className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name">
                  <input required name="name" autoComplete="name" className="input" placeholder="Your name" />
                </Field>
                <Field label="Work email">
                  <input required name="email" type="email" autoComplete="email" className="input" placeholder="name@company.com" />
                </Field>
                <Field label="Organisation">
                  <input required name="organisation" autoComplete="organization" className="input" placeholder="Company or site" />
                </Field>
                <Field label="Primary interest">
                  <select name="interest" className="input bg-white">
                    {products.map((product) => (
                      <option key={product.slug}>{product.shortName}</option>
                    ))}
                  </select>
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Operational challenge">
                    <textarea name="challenge" rows={3} className="input resize-none" placeholder="What do you want to monitor, prevent or improve?" />
                  </Field>
                </div>
                <button className="rounded-xl bg-[#0A192F] px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#2563E8] sm:col-span-2">
                  Book a Technical Consultation →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Shared Footer */}
      <Footer />
    </main>
  );
}

function SectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
      <div>
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">{eyebrow}</p>
        <h2 className="mt-3 max-w-2xl font-heading text-4xl font-black leading-tight sm:text-5xl">{title}</h2>
      </div>
      <p className="max-w-2xl text-sm leading-7 text-slate-600 lg:justify-self-end lg:text-base">{copy}</p>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block text-xs font-bold text-slate-700">
      <span className="mb-2 block">{label}</span>
      {children}
    </label>
  );
}
