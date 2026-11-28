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
    <main className="min-h-screen bg-[#F8FAFC] text-[#0A192F]">
      <Navbar />

      <Suspense fallback={<ThankYouFallback />}>
        <ThankYouContent searchParams={searchParams} />
      </Suspense>

      <Footer />
    </main>
  );
}

async function ThankYouContent({ searchParams }) {
  const params = await searchParams;
  const refId = params?.ref ? String(params.ref) : "RYM-LOGGED";
  const enquiryType = params?.type ? String(params.type) : "Enquiry";

  return (
    <>
      <section className="relative overflow-hidden bg-[#071224] py-16 text-white sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(37,99,232,0.28),transparent_45%),radial-gradient(circle_at_75%_75%,rgba(0,203,167,0.16),transparent_45%)]"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-[#00CBA7]/40 bg-[#00CBA7]/15 text-2xl font-black text-[#00CBA7] shadow-lg shadow-[#00CBA7]/20">
            ✓
          </div>
          <p className="mt-5 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#00CBA7]">
            ENQUIRY CONFIRMED · AUTOMATED MAIL DISPATCHED
          </p>
          <h1 className="heading-on-dark mt-3 font-heading text-3xl font-black text-white sm:text-5xl">
            Thank you for contacting RYM Grenergy.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-300">
            Your <strong>{enquiryType}</strong> has been logged and an automated confirmation email has been triggered for your inbox.
          </p>
        </div>
      </section>

      <section className="mx-auto -mt-8 max-w-4xl px-5 pb-24 sm:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-10">
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:flex-row">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Reference ID
              </p>
              <p className="mt-1 font-mono text-2xl font-black text-[#0A192F]">
                {refId}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 font-mono text-[10px] font-bold uppercase text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-[#00CBA7]" />
              Routed to Solutions Team
            </span>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="rounded-full bg-[#0A192F] px-7 py-3.5 text-xs font-extrabold text-white transition hover:bg-[#2563E8]"
            >
              Return Home →
            </Link>
            <Link
              href="/platform/divyadrishti-ai-360"
              className="rounded-full border border-slate-300 bg-white px-7 py-3.5 text-xs font-extrabold text-[#0A192F] transition hover:border-[#2563E8] hover:text-[#2563E8]"
            >
              Explore DivyaDrishti AI 360
            </Link>
          </div>
        </div>
      </section>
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
