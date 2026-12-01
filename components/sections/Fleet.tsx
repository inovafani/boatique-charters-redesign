"use client";
import { animate } from "animejs";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FLEET_LINKS, TIERS, usd } from "@/lib/content";
import { Button } from "../ds";
import { EASE, Reveal, SplitHeading, animeEase, prefersReduced } from "../motion";

function Price({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || shown.current === value) return;
    if (prefersReduced()) { shown.current = value; el.textContent = usd(value); return; }
    const o = { n: shown.current };
    const a = animate(o, {
      n: value,
      duration: 900,
      ease: animeEase,
      onUpdate: () => { shown.current = o.n; el.textContent = usd(Math.round(o.n / 50) * 50); },
    });
    return () => { a.pause(); };
  }, [value]);
  return <span ref={ref}>{usd(value)}</span>;
}

export function Fleet() {
  const [i, setI] = useState(0);
  const tier = TIERS[i];
  return (
    <section id="fleet" className="band" style={{ padding: "0 0 120px" }}>
      <div className="container container--design">
        <div className="rule-top grid-3" style={{ alignItems: "start" }}>
          <Reveal className="stack" style={{ gap: 28 }}>
            <SplitHeading className="h h--fleet">Find the right yacht for the way you travel.</SplitHeading>
            <div className="stack" style={{ gap: 8, marginTop: 8 }} role="tablist" aria-label="Yacht collections">
              {TIERS.map((t, k) => (
                <button key={t.name} role="tab" aria-selected={k === i} className={`tier ${k === i ? "is-on" : ""}`} onClick={() => setI(k)}>
                  {k === i && <motion.span layoutId="tier-pill" className="tier__pill" transition={{ duration: 0.5, ease: EASE }} />}
                  <span className="tier__name">{t.name}</span>
                  <span className="label">From {usd(t.price)}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal className="media" style={{ aspectRatio: "4/5" }} delay={0.1}>
            <AnimatePresence initial={false}>
              <motion.img
                key={tier.img}
                src={tier.img}
                alt={tier.alt}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.2 } }}
                transition={{ duration: 1.1, ease: EASE }}
              />
            </AnimatePresence>
          </Reveal>

          <Reveal className="stack" style={{ gap: 28 }} delay={0.2}>
            <div className="fleet__price">
              <Price value={tier.price} />
              <span className="fleet__unit"> USD / night</span>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={tier.name}
                className="stack"
                style={{ gap: 28 }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <p className="lede" style={{ fontSize: 18 }}>{tier.desc}</p>
                <div className="row gap-8 wrap">
                  {tier.tags.map((g) => <span key={g} className="tag">{g}</span>)}
                </div>
                <Button variant="primary" size="touch" href={tier.href} style={{ alignSelf: "flex-start" }}>{tier.cta}</Button>
              </motion.div>
            </AnimatePresence>
            <div className="list">
              {FLEET_LINKS.map((f) => (
                <a key={f.href} href={f.href} className="list__row label dim"><span>{f.label}</span><span className="arrow">→</span></a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
