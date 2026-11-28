import Link from "next/link";
import SolutionSectionIntro from "./SolutionSectionIntro";
import styles from "./SolutionDetail.module.css";

export default function SolutionResources({ useCases, faqs, faqName, featured, closing }) {
  return (
    <>
      <section className={styles.section + " " + styles.industrySection}>
        <div className={styles.shell}>
          <SolutionSectionIntro label="Industry use cases" title="Built around the work on site." />
          <div className={styles.deployment}>
            {useCases.map((item) => (
              <div key={item.sector}>
                <h3>{item.sector}</h3>
                <ul>{item.items.map((useCase) => <li key={useCase}>{useCase}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.shell}>
          <div className={styles.faq}>
            <SolutionSectionIntro label="Frequently asked questions" title="Planning your installation." />
            <div className={styles.accordion}>
              {faqs.map((item) => (
                <details key={item.q} name={faqName}>
                  <summary>{item.q}<span aria-hidden="true" /></summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className={styles.caseStudy}>
            <div>
              <p className={styles.eyebrow}>{featured.label}</p>
              <h2>{featured.title}</h2>
              <p>{featured.description}</p>
            </div>
            <Link className={styles.outline} href={featured.href ?? "/case-studies"}>
              {featured.linkLabel ?? "Browse case studies"}
            </Link>
          </div>
          <div className={styles.closing}>
            <div>
              <h2>{closing.title}</h2>
              <p>{closing.description}</p>
            </div>
            <Link className={styles.primary} href="/contact">Discuss your site</Link>
          </div>
        </div>
      </section>
    </>
  );
}
