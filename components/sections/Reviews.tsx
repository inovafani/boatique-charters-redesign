"use client";
import { animate, splitText, stagger } from "animejs";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { REVIEWS } from "@/lib/content";
import { EASE, Reveal, animeEase, prefersReduced } from "../motion";

const HOLD = 9000; // ms each review stays before advancing

export function Reviews() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const quote = useRef<HTMLQuoteElement>(null);
  const prev = useRef(i);
  const r = REVIEWS[i];
  const go = (d: number) => setI((v) => (v + d + REVIEWS.length) % REVIEWS.length);

  // Auto-advance unless the visitor is hovering/focused inside, or prefers reduced motion.
  useEffect(() => {
    if (paused || prefersReduced()) return;
    const t = setTimeout(() => go(1), HOLD);
    return () => clearTimeout(t);
  }, [i, paused]);

  // On change, the new quote's words fade up in reading order. The first render is left to <Reveal>.
  useLayoutEffect(() => {
    if (prev.current === i) return;
    prev.current = i;
    const el = quote.current;
    if (!el || prefersReduced()) return;
    const s = splitText(el, { words: true });
    const a = animate(s.words, { opacity: [0, 1], y: ["0.35em", "0em"], duration: 800, delay: stagger(18), ease: animeEase });
    return () => { a.pause(); s.revert(); };
  }, [i]);

  return (
    <section id="reviews" className="band" style={{ padding: "120px 0" }} aria-roledescription="carousel" aria-label="Guest reviews"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      <div className="container container--design rv">
        <Reveal className="rv__body">
          <div className="eyebrow">Guest reviews</div>
          <figure className="rv__fig">
            <blockquote key={i} ref={quote} className="rv__quote" aria-live="polite">“{r.quote}”</blockquote>
            <figcaption className="row gap-12" style={{ alignItems: "center" }}>
              <span style={{ width: 24, height: 1, background: "currentColor" }} />
              <span style={{ font: "400 17px/1.2 var(--font-display)" }}>{r.name}</span>
              <span className="label muted">{r.trip}</span>
            </figcaption>
          </figure>

          <div className="rv__nav">
            <span className="label">{String(i + 1).padStart(2, "0")} / {String(REVIEWS.length).padStart(2, "0")}</span>
            <span className="rv__track" aria-hidden="true">
              {/* progress restarts per review; freezes while paused */}
              <span key={i} className="rv__fill" style={{ animationDuration: `${HOLD}ms`, animationPlayState: paused ? "paused" : "running" }} />
            </span>
            <span className="row gap-8">
              <button className="arrow-btn" aria-label="Previous review" onClick={() => go(-1)}>←</button>
              <button className="arrow-btn" aria-label="Next review" onClick={() => go(1)}>→</button>
            </span>
          </div>
        </Reveal>
        <Reveal className="rv__media" delay={0.15}>
          <AnimatePresence initial={false}>
            <motion.img key={r.img} src={r.img} alt={r.alt} loading="lazy"
              initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: EASE }} />
          </AnimatePresence>
        </Reveal>

      </div>
    </section>
  );
}
