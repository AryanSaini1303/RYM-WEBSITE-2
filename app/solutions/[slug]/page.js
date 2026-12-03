import { Suspense } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { products } from "../../data/products";
import { buildPageMetadata } from "../../lib/metadata";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) {
    return buildPageMetadata({
      title: "Solution Not Found | RYM Grenergy",
      description: "The requested industrial solution module could not be located.",
      path: `/solutions/${slug}`,
    });
  }
  return buildPageMetadata({
    title: `${product.name} | RYM Grenergy`,
    description: product.description,
    path: `/solutions/${product.slug}`,
  });
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default function SolutionPage({ params }) {
  return (
    <main className="min-h-screen bg-[#F7F9FC] text-[#0A192F]">
      {/* Shared Navigation */}
      <Navbar />

      <Suspense fallback={<SolutionLoadingFallback />}>
        <SolutionContent params={params} />
      </Suspense>

      {/* Shared Footer */}
      <Footer />
    </main>
  );
}

async function SolutionContent({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return (
      <section className="grid min-h-[70vh] place-items-center bg-[#F7F9FC] px-5">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-black text-[#0A192F]">
            Solution Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            The requested industrial solution module could not be located.
          </p>
          <Link
            href="/#solutions"
            className="mt-6 inline-flex rounded-full bg-[#0A192F] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[#2563E8]"
          >
            ← View All Solutions
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>

      {/* Header Breadcrumb Banner */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
            <Link href="/#solutions" className="hover:underline">
              Solutions
            </Link>
            <span>/</span>
            <span className="text-slate-400">{product.category}</span>
          </div>

          <h1 className="mt-4 max-w-4xl font-heading text-4xl font-black leading-[1.04] sm:text-5xl lg:text-6xl text-[#0A192F]">
            {product.name}
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
            {product.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#capabilities"
              className="rounded-full bg-[#0A192F] px-6 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#2563E8]"
            >
              View Capabilities
            </a>
            <Link
              href="/#contact"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 text-xs font-extrabold text-[#0A192F] shadow-sm transition hover:border-[#2563E8] hover:text-[#2563E8]"
            >
              Discuss Deployment Scope
            </Link>
          </div>
        </div>
      </section>

      {/* Capabilities & Specifications */}
      <section
        id="capabilities"
        className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-20"
      >
        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563E8]">
            Core Operational Capabilities
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {product.capabilities.map((capability, index) => (
              <div
                key={capability}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:border-blue-200"
              >
                <span className="font-mono text-[10px] font-black text-[#2563E8]">
                  0{index + 1}
                </span>
                <p className="mt-3 text-xs font-extrabold text-[#0A192F]">
                  {capability}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-3xl bg-[#0A192F] p-7 text-white shadow-md">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#00CBA7]">
              Verified Proof Point
            </p>
            <p className="mt-4 font-heading text-3xl font-black text-white">
              {product.proof}
            </p>
            <p className="mt-2 text-xs leading-5 text-slate-300">
              Validated in live field trials and customer operations without latency penalties.
            </p>
          </div>

          <InfoCard title="Integration Scope" copy={product.integrations} />
          <InfoCard title="Target Industries" copy={product.industries} />
        </div>
      </section>

      {/* Pilot CTA */}
      <section className="px-5 pb-20 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl bg-[#2563E8] p-8 text-white shadow-xl sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <h2 className="heading-on-dark font-heading text-2xl font-black sm:text-3xl text-white">
              Start with a focused pilot.
            </h2>
            <p className="mt-2 max-w-md text-xs leading-5 text-blue-100">
              Define the site, camera integration scope, and measurable performance criteria.
            </p>
          </div>
          <Link
            href="/#contact"
            className="w-fit rounded-full bg-white px-7 py-3.5 text-xs font-extrabold text-[#0A192F] shadow-sm transition hover:bg-slate-100"
          >
            Book a Technical Consultation →
          </Link>
        </div>
      </section>

    </>
  );
}

function SolutionLoadingFallback() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
      <div className="mt-4 h-12 w-2/3 animate-pulse rounded-xl bg-slate-200" />
      <div className="mt-4 h-6 w-1/2 animate-pulse rounded-lg bg-slate-200" />
    </section>
  );
}

function InfoCard({ title, copy }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
      <h2 className="font-heading text-lg font-black text-[#0A192F]">{title}</h2>
      <p className="mt-2.5 text-xs leading-6 text-slate-600">{copy}</p>
    </div>
  );
}
