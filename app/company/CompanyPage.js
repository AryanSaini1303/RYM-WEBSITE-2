import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { currentEmployees } from "../data/team";
import Reveal from "../components/ScrollReveal";
import { PlatformFlow } from "./CompanyMotion";

const platformHref = "/platform/divyadrishti-ai-360";
const demoHref = "/contact#request-demo";

const sections = [
  { id: "capabilities", label: "Capabilities" },
  { id: "technology", label: "Platform" },
  { id: "leadership", label: "Leadership" },
  { id: "recognition", label: "Recognition" },
  { id: "milestones", label: "Milestones" },
  { id: "newsroom", label: "Newsroom" },
];

const expertise = [
  { title: "Computer vision", copy: "Edge cameras and vision models make physical operations observable in real time." },
  { title: "AI and machine learning", copy: "Domain-trained models interpret events, detect anomalies, and identify patterns in operational data." },
  { title: "Internet of Things", copy: "Connect machine signals, PLCs, and environmental sensors to a shared operating context." },
  { title: "Enterprise integration", copy: "Route operational events into SAP, Oracle, FOIS, and approved business workflows." },
  { title: "Document intelligence", copy: "Search manuals, tenders, and institutional archives to find information that supports decisions." },
  { title: "Spatial technologies", copy: "Track assets, yard occupancy, and container movements in a live 2D or 3D view." },
];

const leaders = currentEmployees.filter((employee) => employee.isLeadership);

const recognitions = [
  {
    logo: "/kpit.webp",
    title: "KPIT Sparkle 2025",
    copy: "Team RYM won Gold for Project Ultron, an energy storage prototype.",
    href: "https://www.kpit.com/news/next-gen-mobility-solutions-take-center-stage-at-innovation-contest-kpit-sparkle-2025-students-present-1300-ideas/",
    linkLabel: "View award announcement",
  },
  { logo: "/tIDES.webp", title: "TIDES IIT Roorkee", copy: "Incubated venture" },
  { logo: "/IHUB.webp", title: "i-Hub Ahmedabad", copy: "Innovation ecosystem" },
  {
    logo: "/dPIIT.webp",
    title: "Startup India",
    copy: "DPIIT-recognised startup · MSME / Udyam registered",
  },
];

const achievementPhotos = [
  {
    src: "/achievement_kpit_gold_award.webp",
    caption: "KPIT Sparkle Gold Award ceremony",
    alt: "Team RYM accepts the Gold Award on stage at KPIT Sparkle",
  },
  {
    src: "/Achievement_Image.webp",
    caption: "Team RYM at KPIT Sparkle",
    alt: "Team RYM poses with their certificates and Gold Award cheque",
  },
  {
    src: "/achievement_nrl_award_ceremony%20(1).webp",
    caption: "NRL award ceremony",
    alt: "Award recipients and presenters gather on stage at the NRL ceremony",
  },
  {
    src: "/achievement_nrl_group_photo.webp",
    caption: "NRL group photo",
    alt: "Participants pose together on stage with award cheques",
  },
  {
    src: "/achievement_iit_roorkee_grant.webp",
    caption: "TIDES IIT Roorkee grant announcement",
    alt: "TIDES IIT Roorkee announces RYM Grenergy’s selection for an INR 5 lakh DST-NIDHI PRAYAS grant",
    contain: true,
  },
];

const milestones = [
  { year: "2023", title: "Company incorporation", copy: "RYM Grenergy was incorporated in Gurugram." },
  { year: "2025", title: "KPIT Sparkle Gold Award", copy: "Team RYM received Gold for its work on Project Ultron." },
  { year: "2026", title: "Rajasthan International Youth Conclave", copy: "RYM was recognised among the Top 30 Youth Startups." },
  { year: "Today", title: "Industrial intelligence deployments", copy: "RYM builds modular systems for mining sidings, freight yards, logistics terminals, and factories." },
];

const previewResources = [
  { title: "Case studies", href: "/case-studies", copy: "Field deployment stories and operational outcomes." },
  { title: "Insights", href: "/insights", copy: "Technical perspectives, research updates, and company news." },
];

const contentWidth = "mx-auto max-w-7xl px-5 sm:px-8";
const sectionPadding = "py-14 sm:py-20";
const sectionHeading = "font-heading text-4xl leading-tight font-bold tracking-[-0.04em] sm:text-5xl";
const primaryOnDark = "inline-flex min-h-11 items-center justify-center rounded-lg bg-[#A9F3E5] px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";
const secondaryOnDark = "inline-flex min-h-11 items-center justify-center rounded-lg border border-white/35 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";
const textLink = "inline-flex min-h-11 w-fit items-center rounded-sm text-sm font-bold text-[#1D4ED8] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]";

export default function CompanyPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white text-navy">
        <header className="overflow-hidden bg-[radial-gradient(ellipse_at_top_right,#233C57,#09182E_68%)] text-white">
          <div className={`${contentWidth} grid items-center gap-9 py-12 sm:py-16 lg:grid-cols-[1fr_1.02fr] lg:gap-12 lg:py-20`}>
            <Reveal>
              <p className="flex items-center gap-3 text-sm font-semibold text-[#A9F3E5]">
                <span aria-hidden="true" className="h-px w-8 bg-current" />
                Deep-tech industrial systems
              </p>
              <h1 className="heading-on-dark mt-5 max-w-2xl font-heading text-[clamp(2.65rem,6vw,5.3rem)] leading-[0.98] font-bold tracking-[-0.05em] text-balance">
                Industrial AI for real operations
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
                Based in Gurugram, RYM Grenergy builds modular AI and automation systems for industrial, enterprise, infrastructure, and freight operations.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={platformHref} className={primaryOnDark}>Explore the platform</Link>
                <Link href="/contact" className={secondaryOnDark}>Schedule a consultation</Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="min-w-0">
              <figure className="overflow-hidden rounded-2xl border border-white/20 bg-[#112642] shadow-2xl shadow-black/25">
                <Image
                  src="/company/industrial-freight-yard.webp"
                  alt="Illustration of an industrial freight yard with rail wagons and a gantry crane"
                  width={1536}
                  height={1024}
                  sizes="(min-width: 1280px) 590px, (min-width: 1024px) 46vw, calc(100vw - 40px)"
                  preload
                  className="block h-auto w-full"
                />
                <figcaption className="border-t border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 sm:px-5">
                  Industrial freight yard illustration
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </header>

        <nav aria-label="On this page" className="border-b border-slate-200 bg-white">
          <ul className={`${contentWidth} flex flex-wrap gap-x-5 gap-y-1 py-2 sm:gap-x-8`}>
            {sections.map(({ id, label }) => (
              <li key={id}><a href={"#" + id} className={textLink}>{label}</a></li>
            ))}
          </ul>
        </nav>

        <section id="capabilities" aria-labelledby="capabilities-heading" className={`${contentWidth} ${sectionPadding} scroll-mt-24`}>
          <Reveal className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-12">
            <h2 id="capabilities-heading" className={sectionHeading}>Core capabilities</h2>
            <p className="max-w-xl text-base leading-7 text-slate-600">
              Six engineering disciplines connect what happens on the ground with the systems that manage the operation.
            </p>
          </Reveal>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map(({ title, copy }, index) => (
              <Reveal as="li" key={title} delay={(index % 3) * 0.07} className="bg-white p-5 transition-colors hover:bg-[#F2F7FD] sm:p-7">
                <span aria-hidden="true" className="mb-4 block h-0.5 w-7 bg-primary-blue" />
                <h3 className="font-heading text-2xl leading-tight font-semibold">{title}</h3>
                <p className="mt-3 text-base leading-7 text-slate-600">{copy}</p>
              </Reveal>
            ))}
          </ul>
        </section>

        <section id="technology" aria-labelledby="platform-heading" className="scroll-mt-24 bg-[#EDF4FC] py-12 sm:py-16">
          <div className={contentWidth}>
            <Reveal className="grid items-center gap-7 rounded-2xl bg-navy p-5 text-white sm:p-9 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
              <div>
                <p className="text-sm font-semibold text-[#A9F3E5]">Flagship platform</p>
                <h2 id="platform-heading" className={`heading-on-dark mt-3 ${sectionHeading}`}>DivyaDrishti AI 360</h2>
                <p className="mt-4 max-w-lg text-base leading-7 text-slate-200">
                  Connect edge cameras, weight sensors, PLCs, documents, and enterprise systems so teams can act on the same operational events.
                </p>
                <Link href={platformHref} className={`mt-6 ${primaryOnDark}`}>Explore platform architecture</Link>
              </div>
              <PlatformFlow />
            </Reveal>
          </div>
        </section>

        <section id="leadership" aria-labelledby="leadership-heading" className={`${contentWidth} ${sectionPadding} scroll-mt-24`}>
          <Reveal className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="leadership-heading" className={sectionHeading}>Leadership</h2>
            <Link href="/life-at-rym#team" className={textLink}>Meet the wider team</Link>
          </Reveal>
          <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {leaders.map(({ id, name, role, image, imageClassName, focus }, index) => (
              <Reveal as="li" key={id} delay={index * 0.07} className="group overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#EDF4FC]">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 290px, (min-width: 1024px) 24vw, (min-width: 640px) 48vw, calc(100vw - 40px)"
                    className={`object-cover ${imageClassName} motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]`}
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="font-heading text-2xl leading-tight font-semibold">{name}</h3>
                  <p className="mt-1.5 text-sm leading-5 font-bold text-[#1D4ED8]">{role}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{focus}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </section>

        <section id="recognition" aria-labelledby="recognition-heading" className={`scroll-mt-24 border-y border-slate-200 bg-[#F4F8FC] ${sectionPadding}`}>
          <div className={contentWidth}>
            <Reveal>
              <h2 id="recognition-heading" className={sectionHeading}>Recognition and incubation</h2>
            </Reveal>
            <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {recognitions.map(({ logo, title, copy, href, linkLabel }, index) => (
                <Reveal as="li" key={title} delay={index * 0.06} className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="relative h-12 w-20">
                    <Image src={logo} alt="" fill sizes="80px" className="object-contain object-left" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl leading-tight font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
                  {href && <a href={href} className={textLink}>{linkLabel}</a>}
                </Reveal>
              ))}
            </ul>
            <h3 className="mt-10 font-heading text-2xl leading-tight font-semibold sm:text-3xl">Achievement photos</h3>
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
              {achievementPhotos.map(({ src, caption, alt, contain }, index) => (
                <li key={src} className={`overflow-hidden rounded-xl border border-slate-200 bg-white ${index < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}>
                  <figure>
                    <a href={src} aria-label={`View full image — ${caption}`} className="relative block aspect-[3/2] bg-[#EDF4FC] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1D4ED8]">
                      <Image
                        src={src}
                        alt={alt}
                        fill
                        sizes={`(min-width: 1280px) ${index < 2 ? "598px" : "392px"}, (min-width: 1024px) ${index < 2 ? "46vw" : "30vw"}, (min-width: 640px) 46vw, calc(100vw - 40px)`}
                        className={contain ? "object-contain" : "object-cover"}
                      />
                    </a>
                    <figcaption className="border-t border-slate-200 px-4 py-3 text-sm font-semibold">{caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="milestones" aria-labelledby="milestones-heading" className={`${contentWidth} ${sectionPadding} scroll-mt-24`}>
          <Reveal>
            <h2 id="milestones-heading" className={sectionHeading}>Company milestones</h2>
          </Reveal>
          <ol className="mt-8 grid gap-y-6 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
            {milestones.map(({ year, title, copy }, index) => (
              <Reveal as="li" key={year} delay={index * 0.08} className="relative border-l border-slate-300 pl-5 lg:border-t lg:border-l-0 lg:pt-5 lg:pl-0">
                <span aria-hidden="true" className="absolute top-2 -left-1 h-2 w-2 rounded-full bg-primary-blue lg:-top-1 lg:left-0" />
                <p className="font-heading text-3xl leading-none font-semibold text-[#1D4ED8]">{year}</p>
                <h3 className="mt-3 font-heading text-xl leading-tight font-semibold">{title}</h3>
                <p className="mt-2 text-base leading-7 text-slate-600">{copy}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        <section id="newsroom" aria-labelledby="newsroom-heading" className={`scroll-mt-24 border-y border-slate-200 bg-[#F4F8FC] ${sectionPadding}`}>
          <div className={contentWidth}>
            <Reveal>
              <h2 id="newsroom-heading" className={sectionHeading}>Newsroom and research</h2>
            </Reveal>
            <div className="mt-7 grid items-stretch gap-5 lg:grid-cols-[1.22fr_0.78fr]">
              <Reveal className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <figure>
                  <Image
                    src="/company/weighbridge-field-systems.webp"
                    alt="Illustration of a freight truck in a weighbridge lane with a mounted industrial camera"
                    width={1536}
                    height={1024}
                    sizes="(min-width: 1280px) 660px, (min-width: 1024px) 55vw, calc(100vw - 40px)"
                    className="block h-auto w-full"
                  />
                  <figcaption className="border-t border-slate-200 p-5 sm:px-6">
                    <p className="text-sm font-semibold text-[#1D4ED8]">Industrial weighbridge illustration</p>
                    <h3 className="mt-2 font-heading text-2xl leading-tight font-semibold">Explore Weighbridge AI</h3>
                    <Link href="/solutions/weighbridge-ai" className={textLink}>View the solution</Link>
                  </figcaption>
                </figure>
              </Reveal>
              <ul className="grid gap-5">
                {previewResources.map(({ title, href, copy }, index) => (
                  <Reveal as="li" key={href} delay={0.08 + index * 0.07} className="flex flex-col justify-center rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
                    <p className="text-sm font-semibold text-[#1D4ED8]">Coming soon</p>
                    <h3 className="mt-2 font-heading text-2xl leading-tight font-semibold">{title}</h3>
                    <p className="mt-2 text-base leading-7 text-slate-600">{copy}</p>
                    <Link href={href} className={textLink}>View {title.toLowerCase()}</Link>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="company-contact-heading" className={`${contentWidth} py-12 sm:py-16`}>
          <Reveal className="grid items-center gap-6 rounded-2xl bg-navy p-6 text-white sm:p-9 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 id="company-contact-heading" className="heading-on-dark font-heading text-3xl leading-tight font-bold sm:text-4xl">Discuss your operation with RYM</h2>
              <p className="mt-3 max-w-xl text-base leading-7 text-slate-200">
                Tell us about your site, existing equipment, and what you want to automate.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className={primaryOnDark}>Discuss your use case</Link>
              <Link href={demoHref} className={secondaryOnDark}>Book a demo</Link>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </>
  );
}
