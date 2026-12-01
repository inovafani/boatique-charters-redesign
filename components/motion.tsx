"use client";
// Division of labour:
//   motion.dev  -> scroll/viewport triggers, presence, layout, parallax
//   anime.js    -> text choreography (word masks, number tweens, line staggers)
import { animate, cubicBezier, splitText, stagger, utils } from "animejs";
import { motion, MotionConfig, useInView, type HTMLMotionProps } from "motion/react";
import { useEffect, useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";

// The design system's one curve (--ease-standard). Everything uses it, so nothing bounces.
export const EASE = [0.2, 0, 0, 1] as const;
export const animeEase = cubicBezier(0.2, 0, 0, 1);

export const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user" transition={{ ease: EASE }}>{children}</MotionConfig>;
}

/** Rises 40px and fades in, once, when 10% visible. Mirrors the design's [data-reveal]. */
export function Reveal({
  as = "div",
  delay = 0,
  y = 40,
  ...props
}: { as?: "div" | "a" | "figure" | "article" | "p"; delay?: number; y?: number } & HTMLMotionProps<"div"> & Pick<HTMLMotionProps<"a">, "href">) {
  const C = motion[as] as typeof motion.div;
  return (
    <C
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1, ease: EASE, delay }}
      {...props}
    />
  );
}

/** Image block that wipes open from the bottom while the photo settles from 1.25x. Mirrors [data-unveil]. */
export function Unveil({ src, alt, className = "", children }: { src: string; alt: string; className?: string; children?: ReactNode }) {
  return (
    // The observed wrapper must stay unclipped: Chrome's IntersectionObserver honours the target's own clip-path.
    <motion.div className={`unveil ${className}`} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.1 }}>
      <motion.div
        className="media unveil__clip"
        variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 1.3, ease: EASE }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          variants={{ hidden: { scale: 1.25 }, shown: { scale: 1 } }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Heading whose words rise out of a clip mask (anime.js splitText).
 * Hidden by CSS only while html.js is set and before [data-ready], so no-JS / reduced-motion users see plain text.
 */
export function SplitHeading({
  as: Tag = "h2",
  className = "",
  children,
  immediate = false,
  delay = 0,
  wordStagger = 45,
}: { as?: ElementType; className?: string; children: ReactNode; immediate?: boolean; delay?: number; wordStagger?: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const split = useRef<ReturnType<typeof splitText> | null>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) { el.dataset.ready = ""; return; }
    split.current = splitText(el, { words: { wrap: "clip" } });
    utils.set(split.current.words, { y: "110%" });
    el.dataset.ready = "";
    return () => { split.current?.revert(); split.current = null; };
  }, []);

  useEffect(() => {
    if (!(immediate || inView) || !split.current) return;
    const a = animate(split.current.words, { y: ["110%", "0%"], duration: 1300, delay: stagger(wordStagger, { start: delay }), ease: animeEase });
    return () => { a.revert(); };
  }, [immediate, inView, delay, wordStagger]);

  return <Tag ref={ref} data-split="" className={className}>{children}</Tag>;
}
