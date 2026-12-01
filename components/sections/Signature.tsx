"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SIG } from "@/lib/content";
import { EASE, Reveal, SplitHeading } from "../motion";

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

export function Signature() {
  const [i, setI] = useState(0);
  const active = SIG[i];
  return (
    <section id="signature" className="band" style={{ padding: "120px 0" }}>
      <div className="container container--design grid-2" style={{ gap: 64, alignItems: "start" }}>
        <div className="stack" style={{ gap: 40, minWidth: 0 }}>
          <SplitHeading className="h h--md">The anchorages guests ask for by name.</SplitHeading>
          <div className="sig__list">
            {SIG.map((s, k) => (
              <Reveal
                as="a"
                key={s.name}
                href={`/destinations/signature/#${slug(s.name)}`}
                className="sig__row"
                delay={k * 0.05}
                y={24}
                onMouseEnter={() => setI(k)}
                onFocus={() => setI(k)}
              >
                <span className="sig__inner" style={{ opacity: k === i ? 1 : 0.4 }}>
                  <span className="stack" style={{ gap: 6, minWidth: 0 }}>
                    <span className="sig__name">{s.name}</span>
                    <span className="label" style={{ color: "var(--body)" }}>{s.region} · {s.note}</span>
                  </span>
                  <motion.span className="sig__arrow" animate={{ x: k === i ? 0 : -8 }} transition={{ duration: 0.4, ease: EASE }}>→</motion.span>
                </span>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="sig__media media">
          <AnimatePresence initial={false}>
            <motion.img
              key={active.img}
              src={active.img}
              alt={active.name}
              initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.12 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
              exit={{ opacity: 1, transition: { duration: 0.9 } }}
              transition={{ duration: 0.9, ease: EASE }}
            />
          </AnimatePresence>
          <div className="sig__caption">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={active.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3, ease: EASE }}>
                {active.name}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
