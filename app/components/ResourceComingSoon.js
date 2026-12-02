import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import styles from "./ResourceComingSoon.module.css";

export default function ResourceComingSoon({ title, description, visual, action }) {
  return (
    <>
      <Navbar />
      <main className={`grid min-h-[35rem] flex-1 items-center px-5 py-12 text-navy sm:px-8 sm:py-20 ${styles.canvas}`}>
        <section aria-labelledby="resource-heading" className="mx-auto grid w-full max-w-6xl items-center gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className={styles.copy}>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#BFD4F7] bg-[#E8F1FF] px-3.5 py-1.5 text-sm font-semibold text-[#1E40AF]">
              <span aria-hidden="true" className="size-2 rounded-full bg-[#2563E8]" />
              Coming soon
            </p>
            <h1 id="resource-heading" className="mt-4 font-heading text-[clamp(3rem,7.2vw,6rem)] leading-[0.98] font-bold tracking-[-0.06em]">{title}</h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={action.href}
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
              >
                {action.label}
              </Link>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 bg-white/75 px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
              >
                Back to home
              </Link>
            </div>
          </div>

          <div aria-hidden="true" className={styles.artwork} data-visual={visual}>
            <div className={styles.backSheet} />
            <div className={styles.sheet}>
              <span className={styles.kicker} />
              <span className={styles.headline} />
              {visual === "report" ? (
                <div className={styles.chart}>
                  <span /><span /><span /><span /><span />
                </div>
              ) : (
                <div className={styles.research}>
                  <span className={styles.orbit} />
                  <div className={styles.notes}><span /><span /><span /></div>
                </div>
              )}
              <div className={styles.lines}><span /><span /></div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
