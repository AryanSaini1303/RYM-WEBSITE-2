"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { officeAddress, officeMapUrl, officePhones } from "../data/office";

const pathways = [
  { type: "Sales Enquiry", title: "Talk to sales", description: "Discuss your operational needs and the solutions that could fit." },
  { type: "Request a Demo", title: "Request a demo", description: "See DivyaDrishti AI 360 in action." },
  { type: "Technical Consultation", title: "Technical consultation", description: "Discuss architecture, integration, and deployment." },
  { type: "Partnership", title: "Partnerships", description: "Explore technology and integration opportunities." },
  { type: "Careers", title: "Careers", description: "Get in touch about working at RYM Grenergy." },
];

const enquiryTypes = ["General Enquiry", ...pathways.map(({ type }) => type)];

const industries = [
  "Mining & Minerals",
  "Railways & Logistics",
  "Ports, ICDs & MMLPs",
  "Manufacturing",
  "Warehousing",
  "Infrastructure & Utilities",
  "Government",
  "Other",
];

const solutions = [
  "DivyaDrishti AI 360",
  "Computer Vision & Video Analytics",
  "Weighbridge AI",
  "Rail Yard Management",
  "YardWise",
  "Intellexa AI",
  "Intelligent SLA / AI Business Analyst",
  "MMLP & Spatial Operations",
  "Platform & Integration Services",
  "Not Sure Yet",
];

const primaryButton = "inline-flex min-h-11 items-center justify-center rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60";
const contactLink = "break-words text-sm font-semibold text-[#1D4ED8] underline-offset-4 hover:underline";

export default function ContactPage() {
  const router = useRouter();
  const formSection = useRef(null);
  const formHeading = useRef(null);
  const [enquiryType, setEnquiryType] = useState("General Enquiry");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [confirmationHref, setConfirmationHref] = useState(null);

  function selectPathway(type) {
    setEnquiryType(type);
    formHeading.current?.focus({ preventScroll: true });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    formSection.current?.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting || confirmationHref) return;

    setSubmitError("");
    setSubmitting(true);
    const fields = Object.fromEntries(new FormData(event.currentTarget));

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, consent: fields.consent === "on" }),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.ok || typeof result.referenceId !== "string" || !result.referenceId) {
        setSubmitError(result?.error || "Unable to submit your enquiry. Please try again.");
        return;
      }

      const params = new URLSearchParams({ type: fields.enquiryType });
      const href = "/contact/thank-you?" + params.toString();
      setConfirmationHref(href);
      router.push(href);
    } catch {
      setSubmitError("Unable to submit your enquiry right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="bg-[#F0F5FA] text-navy">
        <header className="bg-[radial-gradient(ellipse_at_top_right,#17396B,#0A192F_65%)] px-5 py-12 text-white sm:px-8 sm:py-16 lg:py-20">
          <div className="mx-auto grid max-w-[76rem] items-center gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
            <div>
              <h1 className="heading-on-dark font-heading text-5xl leading-[1.02] font-bold tracking-[-0.045em] text-balance sm:text-6xl">
                Contact RYM Grenergy
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
                Tell us what you want to improve. We can help you explore industrial automation, enterprise integration, or a DivyaDrishti AI 360 demo.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button id="request-demo" type="button" onClick={() => selectPathway("Request a Demo")} className="inline-flex min-h-11 scroll-mt-24 items-center rounded-lg bg-[#A9F3E5] px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  Request a demo
                </button>
                <button type="button" onClick={() => selectPathway("Sales Enquiry")} className="inline-flex min-h-11 items-center rounded-lg border border-white/40 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  Talk to sales
                </button>
              </div>
            </div>

            <section aria-labelledby="direct-contact-heading" className="rounded-2xl border border-white/20 bg-white/8 p-5 sm:p-6">
              <h2 id="direct-contact-heading" className="heading-on-dark font-heading text-2xl font-semibold">Reach us directly</h2>
              <dl className="mt-4 text-sm leading-6">
                <div>
                  <dt className="font-semibold text-slate-300">General enquiries</dt>
                  <dd><a href="mailto:contact@rym-grenergy.com" className="break-words text-white underline-offset-4 hover:underline">contact@rym-grenergy.com</a></dd>
                </div>
              </dl>
            </section>
          </div>
        </header>

        <div className="mx-auto grid max-w-[80rem] items-start gap-6 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <section id="contact-form" ref={formSection} aria-labelledby="contact-form-heading" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <h2 id="contact-form-heading" ref={formHeading} tabIndex={-1} className="font-heading text-3xl leading-tight font-bold sm:text-4xl">
              Send an enquiry
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Required fields are marked with an asterisk (*).</p>

            {confirmationHref ? (
              <div role="status" className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm leading-6 text-navy">
                <p>We received your enquiry.</p>
                <Link href={confirmationHref} className={contactLink}>View confirmation</Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} aria-busy={submitting} className="mt-6">
                <fieldset disabled={submitting} className="min-w-0 space-y-7">
                  <div>
                    <h3 className="border-b border-slate-200 pb-2 font-heading text-xl font-semibold">Your details</h3>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <Field label="Full name *">
                        <input required name="fullName" autoComplete="name" className="input bg-white" />
                      </Field>
                      <Field label="Work email *">
                        <input required name="email" type="email" autoComplete="email" className="input bg-white" />
                      </Field>
                      <Field label="Phone number">
                        <input name="phone" type="tel" autoComplete="tel" className="input bg-white" />
                      </Field>
                      <Field label="Designation">
                        <input name="designation" autoComplete="organization-title" className="input bg-white" />
                      </Field>
                      <div className="sm:col-span-2">
                        <Field label="Organisation name *">
                          <input required name="organisation" autoComplete="organization" className="input bg-white" />
                        </Field>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="border-b border-slate-200 pb-2 font-heading text-xl font-semibold">Enquiry details</h3>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <SelectField label="Enquiry type" name="enquiryType" options={enquiryTypes} value={enquiryType} onChange={(event) => setEnquiryType(event.target.value)} />
                      <SelectField label="Industry" name="industry" options={industries} defaultValue="" placeholder="Select an industry" />
                      <div className="sm:col-span-2">
                        <SelectField label="Solution of interest" name="solution" options={solutions} defaultValue="Not Sure Yet" />
                      </div>
                      <div className="sm:col-span-2">
                        <Field label="Project scope or operational challenge *">
                          <textarea required name="requirements" rows={5} className="input resize-y bg-white" placeholder="Describe your use case, current process, or integration needs." />
                        </Field>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 border-t border-slate-200 pt-5">
                    <label className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                      <input required name="consent" type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#1D4ED8]" />
                      <span>I consent to RYM Grenergy contacting me about this enquiry. *</span>
                    </label>
                    {submitError && (
                      <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{submitError}</p>
                    )}
                    <button type="submit" className={primaryButton}>
                      {submitting ? "Sending enquiry…" : "Submit enquiry"}
                    </button>
                  </div>
                </fieldset>
              </form>
            )}
          </section>

          <aside className="min-w-0 space-y-6">
            <section aria-labelledby="pathways-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 id="pathways-heading" className="font-heading text-2xl font-semibold">Choose an enquiry type</h2>
              <ul className="mt-4 space-y-2">
                {pathways.map(({ type, title, description }) => (
                  <li key={type}>
                    <button
                      type="button"
                      aria-pressed={enquiryType === type}
                      onClick={() => selectPathway(type)}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-left transition-colors hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] aria-pressed:border-[#1D4ED8] aria-pressed:bg-blue-50"
                    >
                      <span className="block text-sm font-bold">{title}</span>
                      <span className="mt-1 block text-sm leading-5 text-slate-600">{description}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="office-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 id="office-heading" className="font-heading text-2xl font-semibold">Gurugram office</h2>
              <p className="mt-3 text-sm font-semibold">RYM Grenergy Solution Pvt. Ltd.</p>
              <address className="mt-1 text-sm leading-6 text-slate-600 not-italic">{officeAddress}</address>
              <a href={officeMapUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center rounded-lg border border-slate-300 px-3 text-sm font-bold text-[#1D4ED8] transition-colors hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]">
                Get directions
              </a>
              <dl className="mt-4 grid gap-3 border-t border-slate-200 pt-4 text-sm leading-6">
                <div>
                  <dt className="text-base font-semibold">Phone</dt>
                  {officePhones.map(({ number, label }) => (
                    <dd key={number} className="mt-2">
                      <a
                        href={`tel:${number}`}
                        className="inline-flex min-h-11 w-full items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-base font-semibold whitespace-nowrap text-[#1D4ED8] tabular-nums transition-colors hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                      >
                        {label}
                      </a>
                    </dd>
                  ))}
                </div>
                <div>
                  <dt className="font-semibold">Careers</dt>
                  <dd><a href="mailto:hr@rym-grenergy.com" className={contactLink}>hr@rym-grenergy.com</a></dd>
                </div>
              </dl>
            </section>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}

function Field({ label, children }) {
  return (
    <label className="block min-w-0 text-sm font-semibold text-slate-700">
      <span className="mb-2 block">{label}</span>
      {children}
    </label>
  );
}

function SelectField({ label, options, placeholder, ...props }) {
  return (
    <Field label={label}>
      <span className="relative block">
        <select {...props} className="input appearance-none bg-white pr-8">
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
        <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 h-2 w-2 -translate-y-2/3 rotate-45 border-r-2 border-b-2 border-slate-500" />
      </span>
    </Field>
  );
}
