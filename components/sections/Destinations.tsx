"use client";
import { useRef } from "react";
import { DESTS } from "@/lib/content";
import { Button } from "../ds";
import { Reveal, SplitHeading } from "../motion";

export function Destinations() {
  const track = useRef<HTMLDivElement>(null);
  const by = (dx: number) => track.current?.scrollBy({ left: dx, behavior: "smooth" });
  return (
    <section id="destinations" className="band band--dark" style={{ padding: "120px 0 104px", overflow: "hidden" }}>
      <div className="container grid-2" style={{ alignItems: "end" }}>
        <SplitHeading className="h h--lg">Six regions. Each with its own season.</SplitHeading>
        <Reveal className="stack" style={{ gap: 24, alignItems: "flex-start" }} delay={0.15}>
          <p className="lede on-dark-muted" style={{ maxWidth: 480 }}>From Raja Ampat&apos;s reefs to Komodo&apos;s currents and the open Banda Sea, every region asks for a different yacht, route and month. Pick where and we&apos;ll shape the rest.</p>
          <div className="row gap-12 wrap" style={{ alignItems: "center" }}>
            <Button variant="white" size="md" href="/destinations/">All destinations</Button>
            <button className="arrow-btn" aria-label="Previous destinations" onClick={() => by(-380)}>←</button>
            <button className="arrow-btn" aria-label="Next destinations" onClick={() => by(380)}>→</button>
          </div>
        </Reveal>
      </div>
      <div ref={track} className="track">
        {DESTS.map((d, k) => (
          <Reveal as="article" key={d.slug} className="dest" delay={Math.min(k, 3) * 0.08} y={56}>
            <a href={`/destinations/${d.slug}/`} className="dest__img zoom">
              <img src={d.img} alt={d.name} loading="lazy" />
              <span className="dest__season label">{d.season}</span>
            </a>
            <div className="stack" style={{ gap: 8 }}>
              <h3 className="dest__name">{d.name}</h3>
              <p className="on-dark-muted" style={{ margin: 0, fontSize: 15, lineHeight: 1.45 }}>{d.best}</p>
            </div>
            <div className="dest__links label">
              <a href={`/destinations/${d.slug}/`} className="dim">Explore →</a>
              <a href={`/yachts/?destination=${d.slug}`} className="dim" style={{ color: "var(--accent-mint)" }}>Yachts in {d.short} →</a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
