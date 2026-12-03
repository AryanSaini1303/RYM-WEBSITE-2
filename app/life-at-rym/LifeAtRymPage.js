import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import EmployeeDirectory from "./EmployeeDirectory";
import LifeAtRymGallery from "./LifeAtRymGallery";
import { officeAddress, officeMapUrl } from "../data/office";
import { employeeBenefits, lifePillars } from "../data/team";

const sectionLinks = [
  { href: "#culture", label: "How we work" },
  { href: "#workspaces", label: "Office" },
  { href: "#photos", label: "Photos" },
  { href: "#growth", label: "Growth" },
  { href: "#team", label: "Team" },
  { href: "#careers", label: "Careers" },
];

export default function LifeAtRymPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-navy">
        <header className="border-b border-slate-200 bg-[#F0F5FA]">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.94fr_1.06fr] lg:gap-14 lg:py-20">
            <div>
              <p className="flex items-center gap-3 text-sm font-bold text-[#1D4ED8]">
                <span aria-hidden="true" className="h-0.5 w-7 bg-primary-blue" />
                Life at RYM
              </p>
              <h1 className="mt-5 max-w-xl font-heading text-5xl leading-[0.99] font-bold tracking-[-0.05em] text-balance sm:text-6xl xl:text-7xl">
                Building AI for the real world
              </h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                At RYM Grenergy, engineers, researchers, and field teams build physical AI for active rail sidings, weighbridges, and multimodal logistics yards.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#team"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                >
                  Meet the team
                </a>
                <a
                  href="#culture"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                >
                  How we work
                </a>
              </div>
            </div>

            <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_50px_-30px_rgba(10,25,47,0.4)]">
              <Image
                src="/life-at-rym/ism-india-team.webp"
                width={1920}
                height={1440}
                sizes="(min-width: 1280px) 615px, (min-width: 1024px) 50vw, calc(100vw - 40px)"
                alt="The RYM team poses together at the ISM-India Conference and Awards"
                preload
                className="block h-auto w-full"
              />
              <figcaption className="border-t border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 sm:px-5">
                The RYM team at ISM-India 2026
              </figcaption>
            </figure>
          </div>
        </header>

        <nav aria-label="On this page" className="border-b border-slate-200 bg-white">
          <ul className="mx-auto flex max-w-7xl flex-wrap gap-x-5 gap-y-1 px-5 py-2 sm:gap-x-8 sm:px-8">
            {sectionLinks.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-slate-700 transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section
          id="culture"
          aria-labelledby="culture-heading"
          className="mx-auto grid max-w-7xl scroll-mt-24 gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.66fr_1.34fr] lg:gap-14"
        >
          <ScrollReveal>
            <h2 id="culture-heading" className="font-heading text-4xl leading-tight font-bold sm:text-5xl">
              How we work
            </h2>
            <p className="mt-4 max-w-lg text-base leading-7 text-slate-600">
              Our teams stay close to the sites our software serves, pairing fast engineering cycles with practical industrial reliability.
            </p>
          </ScrollReveal>

          <ul className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2">
            {lifePillars.map(({ title, copy }, index) => (
              <ScrollReveal as="li" key={title} delay={(index % 2) * 0.06} className="bg-white p-5 sm:p-6">
                <h3 className="font-heading text-xl leading-snug font-semibold">{title}</h3>
                <p className="mt-2 text-base leading-7 text-slate-600">{copy}</p>
              </ScrollReveal>
            ))}
          </ul>
        </section>

        <section
          id="workspaces"
          aria-labelledby="workspaces-heading"
          className="scroll-mt-24 border-y border-slate-200 bg-navy px-5 py-14 text-white sm:px-8 sm:py-20"
        >
          <div className="mx-auto grid max-w-[76rem] items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <ScrollReveal>
              <h2 id="workspaces-heading" className="heading-on-dark font-heading text-4xl leading-tight font-bold sm:text-5xl">
                Where we work
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">
                Our Gurugram headquarters is home to product engineering, enterprise delivery, and commercial leadership.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="rounded-2xl border border-white/15 bg-[#10233E] p-5 sm:p-7">
              <h3 className="heading-on-dark font-heading text-2xl leading-tight font-semibold">Office address</h3>
              <address className="mt-2 text-base leading-7 text-slate-200 not-italic">{officeAddress}</address>
              <a
                href={officeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center rounded-lg border border-white/35 px-4 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Get directions
              </a>
            </ScrollReveal>
          </div>
        </section>

        <LifeAtRymGallery />

        <section id="growth" aria-labelledby="growth-heading" className="scroll-mt-24 border-y border-slate-200 bg-[#F7F9FC] px-5 py-14 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-[76rem]">
            <ScrollReveal>
              <h2 id="growth-heading" className="font-heading text-4xl leading-tight font-bold sm:text-5xl">
                Growing at RYM
              </h2>
            </ScrollReveal>
            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {employeeBenefits.map(({ title, copy }, index) => (
                <ScrollReveal as="li" key={title} delay={(index % 3) * 0.06} className="border-t border-slate-300 py-5">
                  <h3 className="font-heading text-xl leading-snug font-semibold">{title}</h3>
                  <p className="mt-2 text-base leading-7 text-slate-600">{copy}</p>
                </ScrollReveal>
              ))}
            </ul>
          </div>
        </section>

        <EmployeeDirectory />

        <section id="careers" aria-labelledby="careers-heading" className="scroll-mt-24 px-5 pb-14 sm:px-8 sm:pb-20">
          <ScrollReveal className="mx-auto grid max-w-[76rem] gap-6 rounded-2xl bg-navy px-5 py-8 text-white sm:px-9 sm:py-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 id="careers-heading" className="heading-on-dark font-heading text-3xl leading-tight font-bold sm:text-4xl">
                Careers at RYM Grenergy
              </h2>
              <p className="mt-3 max-w-xl text-base leading-7 text-slate-300">
                Interested in computer vision, edge systems, full-stack engineering, or field operations? Reach out to our team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:hr@rym-grenergy.com"
                className="inline-flex min-h-11 items-center rounded-lg bg-[#A9F3E5] px-4 py-2 text-sm font-bold text-navy transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Email careers
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center rounded-lg border border-white/35 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Contact us
              </Link>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <Footer />
    </>
  );
}
