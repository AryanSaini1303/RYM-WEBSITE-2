import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { officeAddress, officeMapUrl, officePhones } from "../data/office";
import styles from "./Footer.module.css";

const solutionLinks = [
  { label: "Computer Vision & Video Analytics", href: "/solutions/computer-vision" },
  { label: "Weighbridge AI", href: "/solutions/weighbridge-ai" },
  { label: "Rail Yard Management", href: "/solutions/rail-yard-management" },
  { label: "YardWise Spatial Operations", href: "/solutions/yardwise" },
  { label: "Intellexa AI", href: "/solutions/intellexa-ai" },
  { label: "Intelligent SLA / AI Analyst", href: "/solutions/intelligent-analyst" },
  { label: "MMLP & Spatial Operations", href: "/solutions/mmlp-spatial-operations" },
  { label: "Platform & Integration Services", href: "/solutions/platform-integration-services" },
];

const companyLinks = [
  { label: "Platform Overview", href: "/platform" },
  { label: "Industries We Serve", href: "/industries" },
  { label: "Case Studies & Proofs", href: "/case-studies" },
  { label: "About RYM Grenergy", href: "/company" },
  { label: "Leadership Team", href: "/company#leadership" },
  { label: "Life at RYM", href: "/life-at-rym" },
  { label: "Company Milestones", href: "/company#milestones" },
  { label: "Insights & Newsroom", href: "/insights" },
];

const footerLink = "inline-block rounded-sm py-1 text-sm leading-6 text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9F3E5]";

export default function Footer() {
  return (
    <footer id="site-footer" className="bg-[#091528] text-white">
      <section aria-labelledby="footer-heading" className={styles.intro}>
        <div className={styles.art} aria-hidden="true">
          <div className={styles.orbits}>
            <div className={styles.signals} />
          </div>
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-7 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
          <div className="max-w-2xl">
            <Link href="/" aria-label="RYM Grenergy home" className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A9F3E5]">
              <BrandLogo alt="" className="w-32" sizes="128px" onDark />
            </Link>
            <h2 id="footer-heading" className="heading-on-dark mt-6 text-4xl leading-[1.05] font-semibold text-balance sm:text-5xl">
              Industrial AI for decisions on the ground
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-200 sm:text-base">
              Connect cameras, sensors, documents, and enterprise systems so your teams can act on what&apos;s happening across sites.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#A9F3E5] px-5 text-sm font-bold text-[#091528] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Discuss your use case <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link href="/platform/divyadrishti-ai-360" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/35 bg-[#091528]/70 px-5 text-sm font-semibold text-white transition-colors hover:bg-[#233853] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Explore DivyaDrishti AI 360 <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-x-8 gap-y-9 py-10 sm:grid-cols-2 lg:grid-cols-[1.65fr_0.8fr_1fr] lg:gap-x-10 lg:py-12">
          <nav aria-labelledby="footer-solutions" className="sm:col-span-2 lg:col-span-1">
            <h3 id="footer-solutions" className="text-lg font-semibold">Solutions</h3>
            <ul className="mt-3 grid gap-x-5 sm:grid-cols-2">
              {solutionLinks.map(({ label, href }) => (
                <li key={href}><Link href={href} className={footerLink}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-company">
            <h3 id="footer-company" className="text-lg font-semibold">Company and resources</h3>
            <ul className="mt-3">
              {companyLinks.map(({ label, href }) => (
                <li key={href}><Link href={href} className={footerLink}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="footer-contact">
            <h3 id="footer-contact" className="text-lg font-semibold">Gurugram headquarters</h3>
            <address className="mt-3 text-sm leading-6 text-slate-300 not-italic">
              <p className="font-medium text-white">RYM Grenergy Solution Pvt. Ltd.</p>
              <p>{officeAddress}</p>
              <a href={officeMapUrl} target="_blank" rel="noopener noreferrer" className={footerLink}>
                Get directions <span aria-hidden="true">&#8599;</span>
              </a>
              <ul className="mt-2">
                <li><a href="mailto:contact@rym-grenergy.com" className={footerLink}>contact@rym-grenergy.com</a></li>
                {officePhones.map(({ number, label }) => (
                  <li key={number}>
                    <a href={`tel:${number}`} className={`${footerLink} whitespace-nowrap tabular-nums`}>{label}</a>
                  </li>
                ))}
              </ul>
            </address>
          </section>
        </div>

        <div className="grid items-center gap-x-8 gap-y-4 border-t border-white/10 py-6 text-xs leading-5 text-slate-300 md:grid-cols-[1fr_auto]">
          <p>&copy; 2026 RYM Grenergy Solution Pvt. Ltd. All rights reserved.</p>
          <Link href="/company#recognition" className="w-fit rounded-sm text-[#A9F3E5] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9F3E5]">
            KPIT Sparkle Gold Winner &middot; Incubated at TIDES IIT Roorkee &middot; DPIIT recognised <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
