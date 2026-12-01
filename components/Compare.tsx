"use client";
import { AnimatePresence, motion } from "motion/react";
import { useRouter, useSearchParams } from "next/navigation";
import { COLLECTIONS, REGION_NAMES, YACHTS, priceLine, yachtBySlug, type Yacht } from "@/lib/yachts";
import { EASE } from "./motion";

const DEFAULTS = ["anne-bonny", "mutiara-laut", "prana"];
const ROWS: [string, (y: Yacht) => string][] = [
  ["Collection", (y) => (y.collection ? COLLECTIONS[y.collection].name : "—")],
  ["Length", (y) => `${y.length} m`],
  ["Cabins", (y) => y.cabins ?? "—"],
  ["Guests", (y) => String(y.guests)],
  ["Crew", (y) => (y.crew ? String(y.crew) : "—")],
  ["Rate", priceLine],
  ["Charter style", (y) => [y.privateCharter && "Private charter", y.openTrip && "Shared cabins"].filter(Boolean).join(" · ")],
  ["Regions", (y) => y.regions.map((r) => REGION_NAMES[r]).concat(y.otherAreas).join(", ") || "On request"],
  ["Best for", (y) => y.tags.join(", ") || "—"],
];

export function Compare() {
  const params = useSearchParams();
  const router = useRouter();
  const fromUrl = (params.get("y") ?? "").split(",").filter((s) => yachtBySlug(s));
  const slugs = [0, 1, 2].map((i) => fromUrl[i] ?? (fromUrl.length ? "" : DEFAULTS[i]));
  const chosen = slugs.map((s) => yachtBySlug(s));

  const pick = (i: number, slug: string) => {
    const next = [...slugs];
    next[i] = slug;
    router.replace(`?y=${next.filter(Boolean).join(",")}`, { scroll: false });
  };

  return (
    <div className="compare">
      <div className="compare__grid" style={{ gridTemplateColumns: "minmax(110px, 0.6fr) repeat(3, minmax(0, 1fr))" }}>
        <div />
        {slugs.map((s, i) => (
          <div key={i} className="stack" style={{ gap: 12 }}>
            <label className="field">
              <span className="eyebrow">Yacht {i + 1}</span>
              <select value={s} onChange={(e) => pick(i, e.target.value)}>
                <option value="">Choose a yacht</option>
                {YACHTS.map((y) => <option key={y.slug} value={y.slug}>{y.name}</option>)}
              </select>
            </label>
            <div className="compare__img">
              <AnimatePresence mode="wait" initial={false}>
                {chosen[i] && (
                  <motion.a key={s} href={`/yachts/${s}/`} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>
                    <img src={chosen[i]!.img} alt={chosen[i]!.name} />
                  </motion.a>
                )}
              </AnimatePresence>
            </div>
          </div>
        ))}
        {ROWS.map(([label, get]) => (
          <div key={label} className="compare__row" style={{ display: "contents" }}>
            <div className="compare__label eyebrow">{label}</div>
            {chosen.map((y, i) => <div key={i} className="compare__cell">{y ? get(y) : "—"}</div>)}
          </div>
        ))}
      </div>
    </div>
  );
}
