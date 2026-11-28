import Link from "next/link";

const solutionLinks = [
  { label: "Computer Vision & Video Analytics", href: "/solutions/computer-vision" },
  { label: "Weighbridge AI", href: "/solutions/weighbridge-ai" },
  { label: "Rail Yard Management", href: "/solutions/rail-yard-management" },
  { label: "YardWise Spatial Operations", href: "/solutions/yardwise" },
  { label: "Intellexa AI", href: "/solutions/intellexa-ai" },
  { label: "Nexora One", href: "/solutions/nexora-one" },
  { label: "Intelligent SLA / AI Analyst", href: "/solutions/intelligent-analyst" },
  { label: "MMLP & Spatial Operations", href: "/solutions/mmlp-spatial-operations" },
  { label: "Platform & Integration Services", href: "/solutions/platform-integration-services" },
];

const companyLinks = [
  { label: "DivyaDrishti AI 360", href: "/platform/divyadrishti-ai-360" },
  { label: "Platform Overview", href: "/platform" },
  { label: "Industries We Serve", href: "/industries" },
  { label: "Case Studies & Proofs", href: "/case-studies" },
  { label: "About RYM Grenergy", href: "/company" },
  { label: "Leadership Team", href: "/company#leadership" },
  { label: "Milestones & Awards", href: "/company#milestones" },
  { label: "Insights & Newsroom", href: "/insights" },
  { label: "Contact & Consultation", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#071224] text-white">
      {/* Top gradient accent hairline */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#00CBA7]/50 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(37,99,232,0.16),transparent_40%),radial-gradient(circle_at_85%_85%,rgba(0,203,167,0.12),transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Company Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3.5" aria-label="RYM Grenergy home">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#2563E8] to-[#00CBA7] font-heading text-lg font-black text-white shadow-lg shadow-[#2563E8]/25"
              >
                R
              </span>
              <div>
                <span className="block font-heading text-lg font-black leading-none tracking-tight text-white">
                  RYM GRENERGY
                </span>
                <span className="mt-1.5 block font-mono text-[9px] font-bold tracking-[0.22em] text-[#00CBA7]">
                  INDUSTRIAL INTELLIGENCE
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-300">
              AI-first industrial intelligence and enterprise automation systems. Modular intelligence connecting vision, IoT/SCADA, documents, logistics, and enterprise systems.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-slate-200">
                Incubated at TIDES IIT Roorkee
              </span>
              <span className="inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-[#00CBA7]">
                DPIIT Recognized
              </span>
              <span className="inline-flex items-center rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-amber-300">
                KPIT Sparkle Gold Winner
              </span>
            </div>
          </div>

          {/* Solutions Column */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00CBA7]">
              Solutions
            </p>
            <ul className="mt-5 space-y-2.5 text-xs font-semibold text-slate-300">
              {solutionLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 transition hover:text-[#00CBA7]"
                  >
                    <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-[#2563E8]" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Platform Column */}
          <div className="lg:col-span-2">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00CBA7]">
              Company
            </p>
            <ul className="mt-5 space-y-2.5 text-xs font-semibold text-slate-300">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center transition hover:text-[#00CBA7]"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Headquarters & Operations Card */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00CBA7]">
                Headquarters
              </p>

              <div className="mt-4 space-y-3 text-xs leading-5 text-slate-300">
                <div>
                  <p className="font-heading text-sm font-bold text-white">
                    RYM Grenergy Solution Pvt. Ltd.
                  </p>
                  <p className="mt-0.5 text-slate-300">
                    Gurugram / NCR, Haryana, India
                  </p>
                </div>

                <div className="space-y-1 border-t border-white/10 pt-3 font-mono text-[11px] text-slate-200">
                  <a href="tel:+918200055645" className="block transition hover:text-[#00CBA7]">
                    +91 820 005 5645
                  </a>
                  <a href="tel:+919928927887" className="block transition hover:text-[#00CBA7]">
                    +91 99289 27887
                  </a>
                </div>

                <div className="border-t border-white/10 pt-3">
                  <span className="block font-mono text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    Incubation Node
                  </span>
                  <p className="mt-1 text-slate-300">
                    TIDES Business Incubator, IIT Roorkee, Uttarakhand, India
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center rounded-full bg-[#00CBA7] px-5 py-2.5 text-xs font-extrabold text-[#0A192F] transition hover:bg-[#3EDE9F]"
                  >
                    Schedule Consultation →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <p>© 2026 RYM Grenergy Solution Pvt. Ltd. All rights reserved.</p>
            <span aria-hidden="true" className="hidden text-slate-600 sm:inline">
              •
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#00CBA7]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#00CBA7]" />
              DIVYADRISHTI AI 360
            </span>
          </div>

          <div className="flex flex-wrap gap-6 font-medium text-slate-300">
            <Link href="/company" className="transition hover:text-[#00CBA7]">
              About
            </Link>
            <Link href="/platform" className="transition hover:text-[#00CBA7]">
              Platform
            </Link>
            <Link href="/insights" className="transition hover:text-[#00CBA7]">
              Insights
            </Link>
            <Link href="/#solutions" className="transition hover:text-[#00CBA7]">
              Solutions
            </Link>
            <Link href="/contact" className="transition hover:text-[#00CBA7]">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
