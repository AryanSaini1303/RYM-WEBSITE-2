"use client";

import { motion, useReducedMotion } from "motion/react";

export default function ScrollReveal({ children, className, delay = 0, as = "div" }) {
  const reduceMotion = useReducedMotion();
  const Element = as === "li" ? motion.li : motion.div;

  return (
    <Element
      className={`motion-reduce:!transform-none motion-reduce:!opacity-100 ${className ?? ""}`}
      initial={reduceMotion ? false : { opacity: 0.8, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Element>
  );
}
