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

      <main className="grid min-h-[min(32rem,calc(100svh-4.5rem))] flex-1 scroll-mt-18 place-items-center border-b border-white/15 bg-navy-dark bg-[radial-gradient(ellipse_at_top_left,#173969,transparent_65%),radial-gradient(ellipse_at_bottom_right,#083B41,transparent_60%)] px-5 py-12 text-white sm:px-8 sm:py-16">
        <Suspense fallback={<ThankYouFallback />}>
          <ThankYouContent searchParams={searchParams} />
        </Suspense>
      </main>

      <Footer />
    </>
  );
}

async function ThankYouContent({ searchParams }) {
  const { type } = await searchParams;
  const enquiryType = typeof type === "string" ? type.trim() : "";

  return (
    <div className="w-full max-w-2xl text-center">
      <div aria-hidden="true" className="mx-auto grid size-14 place-items-center rounded-2xl border border-cyan-teal/40 bg-cyan-teal/15 text-2xl font-bold text-cyan-teal">
        ✓
      </div>
      <h1 className="heading-on-dark mt-5 text-4xl leading-tight font-bold text-balance sm:text-5xl">
        Thank you for contacting RYM Grenergy
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-pretty wrap-anywhere text-slate-200">
        We’ve received your enquiry{enquiryType ? ` (${enquiryType})` : ""}. Our team will review it and get back to you.
      </p>

      <div className="mx-auto mt-8 flex w-full max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#A9F3E5] px-6 py-3 text-sm font-bold text-navy transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Return home
        </Link>
        <Link
          href="/platform/divyadrishti-ai-360"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/35 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Explore DivyaDrishti AI 360
        </Link>
      </div>
    </div>
  );
}

function ThankYouFallback() {
  return (
    <div role="status" className="text-sm font-medium text-slate-200">
      Loading your confirmation…
    </div>
  );
}
