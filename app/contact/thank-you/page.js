import { Suspense } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Enquiry Confirmed | RYM Grenergy",
  description:
    "Your enquiry has been received by RYM Grenergy. Our engineering and solutions team will respond shortly.",
};

export default function ThankYouPage({ searchParams }) {
  return (
    <>
      <Navbar />

      <main className="flex-1 scroll-mt-18 bg-canvas-warm text-navy">
        <Suspense fallback={<ThankYouFallback />}>
          <ThankYouContent searchParams={searchParams} />
        </Suspense>
      </main>

      <Footer />
    </>
  );
}

async function ThankYouContent({ searchParams }) {
  const params = await searchParams;
  const refId = params?.ref ? String(params.ref) : "RYM-LOGGED";
  const enquiryType = params?.type ? String(params.type) : "Enquiry";

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-dark pt-10 pb-16 text-white sm:pt-14 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(37,99,232,0.28),transparent_45%),radial-gradient(circle_at_75%_75%,rgba(0,203,167,0.16),transparent_45%)]"
        />
        <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
          <div aria-hidden="true" className="mx-auto grid size-14 place-items-center rounded-2xl border border-cyan-teal/40 bg-cyan-teal/15 text-2xl font-bold text-cyan-teal">
            ✓
          </div>
          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-cyan-teal">
            Enquiry received
          </p>
          <h1 className="heading-on-dark mt-3 text-3xl leading-tight font-bold text-balance sm:text-5xl">
            Thank you for contacting RYM Grenergy.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-balance wrap-anywhere text-slate-200">
            We’ve received your enquiry ({enquiryType}). Keep your reference ID handy if you need to follow up.
          </p>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-8 max-w-2xl px-5 pb-12 sm:px-8 sm:pb-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg sm:p-8">
          <dl className="rounded-2xl border border-slate-200 bg-canvas-warm p-5 text-center">
            <dt className="text-sm font-semibold text-slate-600">Reference ID</dt>
            <dd className="mt-1 font-mono text-2xl font-bold wrap-anywhere">{refId}</dd>
          </dl>

          <div className="mt-5 flex flex-col flex-wrap justify-center gap-3 sm:mt-6 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-5 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-primary-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue"
            >
              Return home
            </Link>
            <Link
              href="/platform/divyadrishti-ai-360"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-slate-300 px-5 py-3 text-center text-sm font-bold text-navy transition-colors hover:border-primary-blue hover:text-primary-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-blue"
            >
              Explore DivyaDrishti AI 360
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

function ThankYouFallback() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
      <div className="h-72 animate-pulse rounded-3xl bg-slate-200" />
    </section>
  );
}
