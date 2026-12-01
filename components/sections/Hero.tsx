"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { IMG } from "@/lib/content";
import { Button } from "../ds";
import { EASE, SplitHeading } from "../motion";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.02, 1.16]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const veil = useTransform(scrollYProgress, [0, 1], [0.42, 0.7]);

  return (
    <section ref={ref} className="hero">
      <motion.div className="hero__media" style={{ scale, y }}>
        <video src={IMG.heroVideo} poster={IMG.raja} autoPlay muted loop playsInline aria-hidden="true" />
      </motion.div>
      <motion.div className="hero__veil" style={{ opacity: veil }} />
      <div className="container hero__inner">
        <div className="hero__main">
          <SplitHeading as="h1" className="h h--hero" immediate delay={250} wordStagger={70}>
            <span className="hero__line">Luxury yacht charters</span>{" "}
            <span className="hero__line">&amp; liveaboards in Indonesia.</span>
          </SplitHeading>
          <motion.div
            className="row gap-12 wrap"
            style={{ marginTop: 12 }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}
          >
            <Button variant="white" size="touch" href="#enquire">Plan your charter →</Button>
            <Button variant="ghostDark" size="touch" href="#fleet">Explore the fleet</Button>
          </motion.div>
        </div>
        <div className="hero__foot">
          <motion.div
            className="hero__rule"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.6, ease: EASE, delay: 0.7 }}
          />
          <motion.div
            className="hero__foot-grid"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: EASE, delay: 1.05 }}
          >
            <div className="row gap-20" style={{ alignItems: "flex-end" }}>
              <div className="hero__year">/2014</div>
              <div className="label" style={{ maxWidth: 220 }}>Trusted by travel advisors &amp; concierges worldwide</div>
            </div>
            <p className="hero__lede">Curated private charters across Raja Ampat, Komodo and the Banda Sea. Planned and run by people who operate yachts in these waters every season.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
