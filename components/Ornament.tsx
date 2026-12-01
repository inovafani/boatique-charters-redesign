"use client";
import { motion } from "motion/react";
import { EASE } from "./motion";

/** The brand's compass-and-sail mark between two hairlines, as the live site uses it under the hero. */
export function Ornament() {
  const line = (origin: string) => ({
    initial: { scaleX: 0 },
    whileInView: { scaleX: 1 },
    viewport: { once: true, amount: 0.8 },
    transition: { duration: 1.1, ease: EASE, delay: 0.2 },
    style: { transformOrigin: origin },
  });
  return (
    <div className="ornament" aria-hidden="true">
      <motion.span className="ornament__line" {...line("right")} />
      <motion.img
        src="/ornament.svg" alt="" width={63} height={56}
        initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }} transition={{ duration: 0.9, ease: EASE }}
      />
      <motion.span className="ornament__line ornament__line--r" {...line("left")} />
    </div>
  );
}
