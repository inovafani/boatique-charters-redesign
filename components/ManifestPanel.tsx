"use client";
// Port of the DS ManifestPanel. Lines are "logged" in by anime.js when the panel enters view.
import { animate, stagger, utils } from "animejs";
import { useInView } from "motion/react";
import { useEffect, useLayoutEffect, useRef } from "react";
import { animeEase, prefersReduced } from "./motion";

export function ManifestPanel({ title, lines }: { title: string; lines: [string, string][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  useLayoutEffect(() => {
    if (prefersReduced() || !ref.current) return;
    utils.set(ref.current.querySelectorAll(".manifest__line"), { opacity: 0, x: -6 });
    utils.set(ref.current.querySelectorAll(".manifest__bar"), { scaleX: 0 });
  }, []);

  useEffect(() => {
    if (!inView || prefersReduced() || !ref.current) return;
    const el = ref.current;
    const a = animate(el.querySelectorAll(".manifest__bar"), { scaleX: [0, 1], duration: 900, ease: animeEase });
    const b = animate(el.querySelectorAll(".manifest__line"), { opacity: [0, 1], x: [-6, 0], duration: 500, delay: stagger(90, { start: 350 }), ease: animeEase });
    return () => { a.pause(); b.pause(); };
  }, [inView]);

  return (
    <div ref={ref} className="manifest">
      <div className="manifest__title">
        {title}
        <span className="manifest__bar" />
      </div>
      {lines.map(([d, text], i) => (
        <div key={d} className="manifest__line">
          <span className="manifest__num">{String(i + 1).padStart(2, "0")}</span>
          <span><span style={{ color: "var(--accent-periwinkle)" }}>{d}</span> {text}</span>
        </div>
      ))}
    </div>
  );
}
