"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ARTICLES, CATEGORIES, type Article } from "@/lib/journal";
import { ArticleCard } from "../blocks";
import { Button } from "../ds";
import { EASE, Reveal, SplitHeading } from "../motion";

const FILTERS = ["All", ...Object.values(CATEGORIES)];

export function Journal({
  articles = ARTICLES.slice(0, 4), title = "Stories from the sea.", showAll = true, first = false,
}: { articles?: Article[]; title?: string; showAll?: boolean; first?: boolean }) {
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? articles : articles.filter((a) => CATEGORIES[a.cat] === filter);
  return (
    <section id="journal" className="band" style={{ padding: first ? "96px 0 120px" : "0 0 120px" }}>
      <div className="container container--design">
        <div className={`${first ? "" : "rule-top"} row wrap`} style={{ justifyContent: "space-between", alignItems: "flex-end", gap: 32, marginBottom: 40 }}>
          <SplitHeading className="h h--md">{title}</SplitHeading>
          <Reveal className="row gap-8 wrap" delay={0.15} role="group" aria-label="Filter articles">
            {FILTERS.map((f) => (
              <button key={f} className={`chip ${f === filter ? "is-on" : ""}`} aria-pressed={f === filter} onClick={() => setFilter(f)}>
                {f === filter && <motion.span layoutId="chip-pill" className="chip__pill" transition={{ duration: 0.45, ease: EASE }} />}
                <span style={{ position: "relative" }}>{f}</span>
              </button>
            ))}
          </Reveal>
        </div>
        <motion.div
          layout
          className="journal"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1, ease: EASE }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, k) => (
              <motion.div
                layout
                key={p.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.25 } }}
                transition={{ duration: 0.6, ease: EASE, delay: k * 0.05 }}
              >
                <ArticleCard a={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && <p className="muted" style={{ marginTop: 24 }}>No articles in this category yet.</p>}
        {showAll && (
          <div className="row" style={{ justifyContent: "center", marginTop: 48 }}>
            <Button variant="outline" size="md" href="/journal/">All articles</Button>
          </div>
        )}
      </div>
    </section>
  );
}
