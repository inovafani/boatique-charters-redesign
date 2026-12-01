"use client";
import { motion } from "motion/react";
import { EASE } from "./motion";

// Line icons on a 24px grid (Lucide, MIT).
const ICONS = {
  anchor: <><path d="M12 22V8" /><path d="M5 12H2a10 10 0 0 0 20 0h-3" /><circle cx="12" cy="5" r="3" /></>,
  pin: <><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></>,
  sailboat: <><path d="M22 18H2a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4Z" /><path d="M21 14 10 2 3 14h18Z" /><path d="M10 2v16" /></>,
  compass: <><circle cx="12" cy="12" r="10" /><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" /></>,
  layers: <><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" /><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" /><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" /></>,
};
export type StatIcon = keyof typeof ICONS;

export function StatIconSvg({ name }: { name: StatIcon }) {
  return (
    <svg className="stat__icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

const view = { once: true, amount: 0.6 } as const;

/** Six regions plotted roughly where they sit on the map, west (Mentawai) to east (Cenderawasih), joined by one route. */
const REGION_DOTS: [number, number][] = [[16, 26], [104, 70], [150, 45], [166, 50], [180, 28], [153, 18]];

function Route() {
  const d = "M16 26 C50 60 80 72 104 70 S140 50 150 45 S160 52 166 50 S178 36 180 28 S165 16 153 18";
  return (
    <svg className="stat__art" viewBox="0 0 196 86" fill="none" stroke="currentColor" aria-hidden="true">
      <motion.path d={d} strokeWidth="1" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={view} transition={{ duration: 1.6, ease: EASE, delay: 0.3 }} />
      {REGION_DOTS.map(([x, y], k) => (
        <motion.circle key={k} cx={x} cy={y} r="3" fill="currentColor" stroke="none"
          initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={view}
          transition={{ duration: 0.5, ease: EASE, delay: 0.3 + k * 0.22 }} style={{ transformOrigin: `${x}px ${y}px` }} />
      ))}
    </svg>
  );
}

/** Three sails growing in size: Explorer, Premium, Legend. */
function Sails() {
  const sails: [number, number, number][] = [[14, 34, 30], [64, 52, 38], [124, 74, 46]]; // x, height, width
  return (
    <svg className="stat__art" viewBox="0 0 196 92" fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" aria-hidden="true">
      {sails.map(([x, h, w], k) => (
        <motion.g key={x} initial={{ y: 14, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={view} transition={{ duration: 0.9, ease: EASE, delay: 0.3 + k * 0.15 }}>
          <path d={`M${x} 80 V${80 - h} L${x + w} 80 Z`} />
          <path d={`M${x - 6} 84 H${x + w + 6} L${x + w} 90 H${x} Z`} />
        </motion.g>
      ))}
    </svg>
  );
}

/** The brand's compass mark: twelve-plus years in the same waters. */
function Mark() {
  return (
    <motion.span className="stat__art stat__art--mark" aria-hidden="true"
      initial={{ opacity: 0, rotate: -8 }} whileInView={{ opacity: 1, rotate: 0 }} viewport={view} transition={{ duration: 1.2, ease: EASE, delay: 0.3 }} />
  );
}

/** Swell lines: years spent on the water. */
function Waves() {
  return (
    <svg className="stat__art" viewBox="0 0 196 80" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" aria-hidden="true">
      {[16, 38, 60].map((y, k) => (
        <motion.path key={y} d={`M4 ${y} q16 -12 32 0 t32 0 t32 0 t32 0 t32 0 t32 0`}
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={view} transition={{ duration: 1.4, ease: EASE, delay: 0.3 + k * 0.15 }} />
      ))}
    </svg>
  );
}

const ART = { mark: Mark, route: Route, sails: Sails, waves: Waves };
export type StatArtName = keyof typeof ART;

// Looked up here, not in the server component: a server file can render client components but not read a client module's objects.
export function StatArt({ name }: { name: StatArtName }) {
  const Art = ART[name];
  return <Art />;
}
