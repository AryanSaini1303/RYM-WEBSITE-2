import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PanoramicHeroSample from "../components/PanoramicHeroSample";

export const metadata = {
  title: "Hero Design Sample | RYM Grenergy",
  description:
    "Sample panoramic editorial hero section tailored to RYM Grenergy and DivyaDrishti AI 360.",
};

export default function HeroSamplePage() {
  return (
    <main className="min-h-screen bg-[#F7F9FC] text-[#0A192F]">
      <Navbar />
      <PanoramicHeroSample />
      <section className="mx-auto max-w-4xl px-5 py-12 text-center sm:px-8">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
          Preview Mode
        </p>
        <p className="mt-2 text-sm text-slate-600">
          This is the sample panoramic hero layout using RYM&apos;s brand palette (`#0A192F`, `#2563E8`, `#00CBA7`, `#F59E0B`). If you like it, we can swap it onto the main home page.
        </p>
      </section>
      <Footer />
    </main>
  );
}
