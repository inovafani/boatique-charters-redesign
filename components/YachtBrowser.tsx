"use client";
import { AnimatePresence, motion } from "motion/react";
import { useRouter, useSearchParams } from "next/navigation";
import { COLLECTION_SLUGS, COLLECTIONS, REGION_NAMES, REGIONS, SORTS, YACHTS, filterYachts, sortYachts, type Sort } from "@/lib/yachts";
import { YachtCard } from "./blocks";
import { EASE } from "./motion";

const GUESTS = [0, 6, 10, 14, 18];
export function YachtBrowser({ fixedCollection }: { fixedCollection?: string }) {
  const params = useSearchParams();
  const router = useRouter();
  const collection = fixedCollection ?? params.get("collection") ?? "all";
  const destination = params.get("destination") ?? "all";
  const guests = Number(params.get("guests") ?? 0) || 0;
  const sort = (params.get("sort") ?? (params.get("view") === "capacity" ? "guests" : "featured")) as Sort;

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value === "all" || value === "0" || value === "featured") next.delete(key); else next.set(key, value);
    next.delete("view");
    router.replace(`?${next.toString()}`, { scroll: false });
  };

  const list = sortYachts(filterYachts(YACHTS, { collection, destination, guests }), SORTS[sort] ? sort : "featured");

  return (
    <div className="stack" style={{ gap: 40 }}>
      <div className="filters">
        {!fixedCollection && (
          <div className="row gap-8 wrap" role="group" aria-label="Collection">
            {["all", ...COLLECTION_SLUGS].map((c) => (
              <button key={c} className={`chip ${c === collection ? "is-on" : ""}`} aria-pressed={c === collection} onClick={() => set("collection", c)}>
                {c === collection && <motion.span layoutId="yacht-pill" className="chip__pill" transition={{ duration: 0.45, ease: EASE }} />}
                <span style={{ position: "relative" }}>{c === "all" ? "All yachts" : COLLECTIONS[c as keyof typeof COLLECTIONS].name.replace(" Collection", "")}</span>
              </button>
            ))}
          </div>
        )}
        <div className="row gap-12 wrap filters__selects">
          <label className="field field--inline">
            <span className="eyebrow">Destination</span>
            <select value={destination} onChange={(e) => set("destination", e.target.value)}>
              <option value="all">All regions</option>
              {REGIONS.map((r) => <option key={r} value={r}>{REGION_NAMES[r]}</option>)}
            </select>
          </label>
          <label className="field field--inline">
            <span className="eyebrow">Guests</span>
            <select value={guests} onChange={(e) => set("guests", e.target.value)}>
              {GUESTS.map((g) => <option key={g} value={g}>{g ? `${g}+ guests` : "Any group size"}</option>)}
            </select>
          </label>
          <label className="field field--inline">
            <span className="eyebrow">Sort</span>
            <select value={sort} onChange={(e) => set("sort", e.target.value)}>
              {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
        </div>
      </div>

      <p className="label" aria-live="polite" style={{ color: "var(--body)" }}>
        {list.length} {list.length === 1 ? "yacht" : "yachts"}
        {destination !== "all" && ` in ${REGION_NAMES[destination as keyof typeof REGION_NAMES] ?? destination}`}
      </p>

      <motion.div layout className="ygrid">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((y) => (
            <motion.div
              layout
              key={y.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <YachtCard y={y} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && (
        <div className="empty">
          <p className="lede">No yachts match those filters yet.</p>
          <button className="label link-btn" onClick={() => router.replace("?", { scroll: false })}>Clear filters →</button>
        </div>
      )}
    </div>
  );
}
