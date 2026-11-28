"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const helpCards = [
  {
    title: "Talk to Sales",
    description: "Discuss your business requirements, operational challenges and suitable technology solutions.",
    cta: "Contact Sales",
    enquiryType: "Sales Enquiry",
    icon: (
      <svg className="h-6 w-6 text-[#2563E8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "Request a Demo",
    description: "Experience DivyaDrishti AI 360 and explore relevant solutions for your operational environment.",
    cta: "Book a Demo",
    enquiryType: "Request a Demo",
    icon: (
      <svg className="h-6 w-6 text-[#00CBA7]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Technical Consultation",
    description: "Discuss system architecture, integration requirements, deployment options and site-specific challenges.",
    cta: "Speak to a Solution Architect",
    enquiryType: "Technical Consultation",
    icon: (
      <svg className="h-6 w-6 text-[#2563E8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    title: "Partnerships",
    description: "Explore technology partnerships, enterprise collaborations and system integration opportunities.",
    cta: "Become a Partner",
    enquiryType: "Partnership",
    icon: (
      <svg className="h-6 w-6 text-[#00CBA7]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Careers",
    description: "Explore opportunities to contribute to AI-powered industrial intelligence and enterprise automation.",
    cta: "Career Enquiries",
    enquiryType: "Careers",
    icon: (
      <svg className="h-6 w-6 text-[#2563E8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
];

const industriesList = [
  "Mining & Minerals",
  "Railways & Logistics",
  "Ports, ICDs & MMLPs",
  "Manufacturing",
  "Warehousing",
  "Infrastructure & Utilities",
  "Government",
  "Other",
];

const enquiryTypes = [
  "General Enquiry",
  "Sales Enquiry",
  "Request a Demo",
  "Technical Consultation",
  "Partnership",
  "Careers",
];

const solutionsList = [
  "DivyaDrishti AI 360",
  "Computer Vision & Video Analytics",
  "Weighbridge AI",
  "Rail Yard Management",
  "YardWise",
  "Intellexa AI",
  "Nexora One",
  "Intelligent SLA / AI Business Analyst",
  "MMLP & Spatial Operations",
  "Platform & Integration Services",
  "Not Sure Yet",
];

export default function ContactPage() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    designation: "",
    organisation: "",
    industry: "Mining & Minerals",
    enquiryType: "Sales Enquiry",
    solution: "DivyaDrishti AI 360",
    requirements: "",
    consent: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function handleSelectPathway(type) {
    setFormData((prev) => ({ ...prev, enquiryType: type }));
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitError("");

    if (!formData.consent) {
      setSubmitError("Please agree to the Privacy Policy to submit your enquiry.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok) {
        setSubmitError(data?.error || "Unable to submit your enquiry. Please try again.");
        setSubmitting(false);
        return;
      }

      setReferenceId(data.referenceId);
      setSubmitted(true);
      router.push(
        `/contact/thank-you?ref=${encodeURIComponent(data.referenceId)}&type=${encodeURIComponent(formData.enquiryType)}`
      );
    } catch {
      setSubmitError("Network error while submitting your enquiry. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0A192F]">
      <Navbar />

      {/* 01. Hero Section - Clean & Professional */}
      <section className="relative overflow-hidden bg-[#0A192F] text-white py-20 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(37,99,232,0.22),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(0,203,167,0.12),transparent_35%)]" />

        <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#00CBA7]">
              CONNECT WITH RYM
            </p>

            <h1 className="heading-on-dark mt-4 font-heading text-4xl font-black leading-tight sm:text-5xl lg:text-6xl text-white">
              Let&apos;s Solve Your Operational Challenge.
            </h1>

            <p className="mt-6 mx-auto max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Whether you&apos;re looking to automate industrial workflows, integrate enterprise systems or deploy AI-powered intelligence, connect with our team to explore the right solution for your organisation.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => handleSelectPathway("Request a Demo")}
                className="rounded-full bg-[#00CBA7] px-8 py-3.5 text-sm font-extrabold text-[#0A192F] transition hover:bg-[#3EDE9F]"
              >
                Book a Demo →
              </button>
              <button
                type="button"
                onClick={() => handleSelectPathway("Sales Enquiry")}
                className="rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-extrabold text-white transition hover:bg-white/10"
              >
                Talk to Sales
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
              <span className="font-medium text-slate-300">Recognitions:</span>
              <span className="rounded-full bg-white/5 px-3 py-1 border border-white/10">TIDES IIT Roorkee</span>
              <span className="rounded-full bg-white/5 px-3 py-1 border border-white/10">KPIT Sparkle Gold Winner</span>
              <span className="rounded-full bg-white/5 px-3 py-1 border border-white/10">DPIIT Recognized</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 02. How Can We Help? - Clean Team Cards */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
            Direct Pathways
          </p>
          <h2 className="mt-2 font-heading text-3xl font-black sm:text-4xl text-[#0A192F]">
            Connect with the Right Team.
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            Select a pathway below to route your enquiry directly to the right department.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {helpCards.map((card) => {
            const isSelected = formData.enquiryType === card.enquiryType;
            return (
              <div
                key={card.title}
                onClick={() => handleSelectPathway(card.enquiryType)}
                className={`cursor-pointer flex flex-col justify-between rounded-2xl bg-white p-7 border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                  isSelected
                    ? "border-[#2563E8] shadow-md ring-2 ring-blue-500/20"
                    : "border-slate-200 shadow-sm hover:border-blue-300"
                }`}
              >
                <div>
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-slate-50 border border-slate-100">
                    {card.icon}
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-[#0A192F]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-slate-600">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#2563E8] hover:underline">
                    {card.cta} →
                  </span>
                  {isSelected && (
                    <span className="text-xs font-bold text-[#2563E8] bg-blue-50 px-2 py-0.5 rounded">
                      Selected
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {/* Quick Notice Card */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#0A192F] p-7 text-white shadow-sm">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#00CBA7]">
                Prompt Response
              </p>
              <h3 className="mt-3 font-heading text-xl font-bold text-white">
                Under 24-Hour Review
              </h3>
              <p className="mt-2 text-xs leading-5 text-slate-300">
                All business and technical enquiries are reviewed by our team in Gurugram and TIDES IIT Roorkee within one business day.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 text-[11px] font-mono text-slate-400">
              On-premise & cloud deployment ready
            </div>
          </div>
        </div>
      </section>

      {/* 03. Contact Form - Clean, Professional & Friendly */}
      <section
        id="contact-form"
        ref={formRef}
        className="scroll-mt-20 border-y border-slate-200 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
              LET&apos;S START A CONVERSATION
            </p>
            <h2 className="mt-2 font-heading text-3xl font-black text-[#0A192F] sm:text-4xl">
              Tell Us About Your Requirements.
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Share your business requirements and operational challenges with our team.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-12 shadow-sm">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-3xl text-emerald-600 mb-6">
                  ✓
                </div>
                <h3 className="font-heading text-2xl font-black text-[#0A192F]">
                  Thank You, {formData.fullName}.
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 max-w-md mx-auto">
                  Your enquiry regarding <strong className="text-[#0A192F]">{formData.solution}</strong> has been received under reference <span className="font-mono font-bold text-[#2563E8] bg-blue-50 px-2 py-0.5 rounded">{referenceId || "RYM-4029"}</span>.
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Our team will contact you at <strong className="text-[#0A192F]">{formData.email}</strong> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 rounded-full bg-[#0A192F] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#2563E8] transition"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Information */}
                <div>
                  <h3 className="font-heading text-base font-bold text-[#0A192F] border-b border-slate-200 pb-2">
                    Personal Information
                  </h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <Field label="Full Name *">
                      <input
                        required
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Your full name"
                        className="input bg-white"
                      />
                    </Field>

                    <Field label="Work Email *">
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="input bg-white"
                      />
                    </Field>

                    <Field label="Phone Number">
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 820 005 5645"
                        className="input bg-white font-mono"
                      />
                    </Field>

                    <Field label="Designation">
                      <input
                        type="text"
                        value={formData.designation}
                        onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                        placeholder="e.g. Operations Director / Manager"
                        className="input bg-white"
                      />
                    </Field>

                    <div className="sm:col-span-2">
                      <Field label="Organisation Name *">
                        <input
                          required
                          type="text"
                          value={formData.organisation}
                          onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
                          placeholder="Your company or plant name"
                          className="input bg-white"
                        />
                      </Field>
                    </div>
                  </div>
                </div>

                {/* Business Information */}
                <div>
                  <h3 className="font-heading text-base font-bold text-[#0A192F] border-b border-slate-200 pb-2">
                    Business Information
                  </h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <Field label="Enquiry Type">
                      <select
                        value={formData.enquiryType}
                        onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                        className="input bg-white font-semibold text-[#2563E8]"
                      >
                        {enquiryTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <Field label="Industry">
                      <select
                        value={formData.industry}
                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                        className="input bg-white"
                      >
                        {industriesList.map((ind) => (
                          <option key={ind} value={ind}>
                            {ind}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <Field label="Solution of Interest">
                      <select
                        value={formData.solution}
                        onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                        className="input bg-white"
                      >
                        {solutionsList.map((sol) => (
                          <option key={sol} value={sol}>
                            {sol}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>
                </div>

                {/* Requirements */}
                <div>
                  <h3 className="font-heading text-base font-bold text-[#0A192F] border-b border-slate-200 pb-2">
                    Tell Us About Your Requirements
                  </h3>
                  <div className="mt-4">
                    <Field label="Project Scope & Operational Challenges">
                      <textarea
                        rows={4}
                        value={formData.requirements}
                        onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                        placeholder="Describe your operational challenges, project requirements, existing infrastructure or specific use cases..."
                        className="input bg-white resize-none"
                      />
                    </Field>
                  </div>
                </div>

                {/* Consent & Submit */}
                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-[#2563E8] focus:ring-[#2563E8]"
                    />
                    <span className="text-xs text-slate-600">
                      I agree to the <span className="text-[#2563E8] underline">Privacy Policy</span> and consent to being contacted by RYM Grenergy regarding my enquiry.
                    </span>
                  </label>

                  {submitError && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
                      {submitError}
                    </div>
                  )}

                  <div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="rounded-xl bg-[#0A192F] px-8 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#2563E8] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? "Sending Enquiry..." : "Submit Enquiry →"}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 04. Office & Contact Information - Clean & Organized */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
            Office Locations
          </p>
          <h2 className="mt-2 font-heading text-3xl font-black text-[#0A192F] sm:text-4xl">
            Connect with Our Office
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            RYM Grenergy Solution Pvt. Ltd. operates across corporate and technical incubation offices.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Corporate Office */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563E8]">
              Corporate Headquarters
            </p>
            <h3 className="mt-2 font-heading text-lg font-bold text-[#0A192F]">
              RYM Grenergy Solution Pvt. Ltd.
            </h3>
            <p className="mt-2 text-xs leading-5 text-slate-600">
              Cyber City & Golf Course Extension corridor, Gurugram, Delhi NCR, Haryana 122002, India
            </p>

            <div className="mt-6 pt-4 border-t border-slate-100 space-y-2 text-xs">
              <p>
                <strong className="text-slate-700">General:</strong>{" "}
                <a href="mailto:contact@rymgrenergy.com" className="text-[#2563E8] hover:underline">
                  contact@rymgrenergy.com
                </a>
              </p>
              <p>
                <strong className="text-slate-700">Sales:</strong>{" "}
                <a href="mailto:sales@rymgrenergy.com" className="text-[#2563E8] hover:underline">
                  sales@rymgrenergy.com
                </a>
              </p>
              <p>
                <strong className="text-slate-700">Phone:</strong>{" "}
                <a href="tel:+918200055645" className="font-mono text-[#0A192F] hover:text-[#2563E8]">
                  +91 820 005 5645
                </a>
                <span className="mx-1 text-slate-300">/</span>
                <a href="tel:+919928927887" className="font-mono text-[#0A192F] hover:text-[#2563E8]">
                  +91 99289 27887
                </a>
              </p>
            </div>

            <a
              href="https://maps.google.com/?q=Gurugram+Cyber+City+Haryana"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1 font-mono text-xs font-bold text-[#2563E8] hover:underline"
            >
              Get Directions →
            </a>
          </div>

          {/* Incubation Lab */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#00CBA7]">
              Incubation & Technology Lab
            </p>
            <h3 className="mt-2 font-heading text-lg font-bold text-[#0A192F]">
              TIDES Business Incubator
            </h3>
            <p className="mt-2 text-xs leading-5 text-slate-600">
              Indian Institute of Technology Roorkee (IIT Roorkee), Roorkee, Uttarakhand 247667, India
            </p>

            <div className="mt-6 pt-4 border-t border-slate-100 space-y-2 text-xs">
              <p>
                <strong className="text-slate-700">Focus:</strong> Computer vision research & physical AI testing
              </p>
              <p>
                <strong className="text-slate-700">Ecosystem:</strong> DPIIT Recognized · Startup India
              </p>
            </div>

            <a
              href="https://maps.google.com/?q=IIT+Roorkee+TIDES"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1 font-mono text-xs font-bold text-[#00CBA7] hover:underline"
            >
              IIT Roorkee Map →
            </a>
          </div>

          {/* Careers Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Careers & Opportunities
            </p>
            <h3 className="mt-2 font-heading text-lg font-bold text-[#0A192F]">
              Join the Team
            </h3>
            <p className="mt-2 text-xs leading-5 text-slate-600">
              We are hiring engineers in computer vision, machine learning, systems architecture, and business operations.
            </p>

            <div className="mt-6 pt-4 border-t border-slate-100 space-y-2 text-xs">
              <p>
                <strong className="text-slate-700">Careers Email:</strong>{" "}
                <a href="mailto:careers@rymgrenergy.com" className="text-[#2563E8] hover:underline">
                  careers@rymgrenergy.com
                </a>
              </p>
              <p>
                <strong className="text-slate-700">Locations:</strong> Gurugram / IIT Roorkee
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleSelectPathway("Careers")}
              className="mt-6 inline-flex items-center gap-1 font-mono text-xs font-bold text-[#2563E8] hover:underline"
            >
              Career Enquiries →
            </button>
          </div>
        </div>
      </section>

      {/* 05. Closing CTA */}
      <section className="bg-[#2563E8] px-5 py-16 text-white sm:px-8 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="heading-on-dark font-heading text-3xl font-black sm:text-4xl text-white">
              Let&apos;s Build Connected, Intelligent Operations.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
              Discover how RYM Grenergy and DivyaDrishti AI 360 can support your industrial and enterprise requirements.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handleSelectPathway("Request a Demo")}
              className="rounded-full bg-[#0A192F] px-7 py-3.5 text-xs font-extrabold text-white transition hover:bg-black"
            >
              Book a Demo
            </button>
            <button
              type="button"
              onClick={() => handleSelectPathway("Technical Consultation")}
              className="rounded-full bg-white px-7 py-3.5 text-xs font-extrabold text-[#0A192F] transition hover:bg-slate-100"
            >
              Request a Technical Consultation →
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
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
