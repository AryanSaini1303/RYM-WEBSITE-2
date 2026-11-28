"use client";

import { motion, useReducedMotion } from "motion/react";
import styles from "./SolutionDetail.module.css";

export default function SolutionSectionIntro({ label, title, children, className = "" }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className ? styles.sectionIntro + " " + className : styles.sectionIntro}
      initial={false}
      whileInView={reduceMotion ? undefined : { y: [14, 0] }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <div>
        <p className={styles.eyebrow}>{label}</p>
        <h2>{title}</h2>
      </div>
      {children && <p>{children}</p>}
    </motion.div>
  );
}
