"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { EASE, SplitHeading } from "./motion";

export type Crumb = { label: string; href?: string };

/** Dark hero for inner pages: optional photo with scroll parallax, breadcrumbs, split-word title. */
export function PageHero({
  title, lede, img, crumbs = [], short = false, children,
}: { title: string; lede?: string; img?: string; crumbs?: Crumb[]; short?: boolean; children?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);

  return (
    <section ref={ref} className={`phero ${img ? "" : "phero--plain"} ${short ? "phero--short" : ""}`}>
      {img && (
        <>
          <motion.div className="phero__media" style={{ y, scale }}>
            <img src={img} alt="" fetchPriority="high" />
          </motion.div>
          <div className="phero__veil" />
        </>
      )}
      <div className="container phero__inner">
        {crumbs.length > 0 && (
          <motion.nav
            aria-label="Breadcrumb"
            className="crumbs label"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          >
            <a href="/" className="dim">Home</a>
            {crumbs.map((c) => (
              <span key={c.label}>
                <span aria-hidden="true" className="crumbs__sep">/</span>
                {c.href ? <a href={c.href} className="dim">{c.label}</a> : <span aria-current="page">{c.label}</span>}
              </span>
            ))}
          </motion.nav>
        )}
        <SplitHeading as="h1" className="h h--page" immediate delay={200} wordStagger={60}>{title}</SplitHeading>
        {(lede || children) && (
          <motion.div
            className="phero__foot"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.7 }}
          >
            {lede && <p className="phero__lede">{lede}</p>}
            {children && <div className="row gap-12 wrap">{children}</div>}
          </motion.div>
        )}
      </div>
    </section>
  );
}
