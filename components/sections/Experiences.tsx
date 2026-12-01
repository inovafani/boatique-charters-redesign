import { EXPERIENCES, IMG, ITINERARY } from "@/lib/content";
import { ManifestPanel } from "../ManifestPanel";
import { Reveal, SplitHeading } from "../motion";

export function Experiences() {
  return (
    <section id="experiences" className="band" style={{ padding: "0 0 120px" }}>
      <div className="container">
        <div className="rule-top grid-2" style={{ gap: 32, alignItems: "end", marginBottom: 48 }}>
          <SplitHeading className="h h--md">Start with what you want to do.</SplitHeading>
          <Reveal as="p" className="lede muted end" style={{ maxWidth: 440 }} delay={0.15}>
            Dive the Coral Triangle, chase a swell in the Mentawais or slow down with the family. We match the yacht and route to the week you have in mind.
          </Reveal>
        </div>
        <div className="exp">
          <Reveal as="a" href="/indonesia-yacht-charter/" className="exp__tile exp__tile--lead zoom">
            <img src={IMG.roof} alt="Roof deck of a private charter yacht" loading="lazy" />
            <div className="exp__cap" style={{ padding: "20px 24px", maxWidth: 360 }}>
              <span style={{ font: "400 24px/1.15 var(--font-display)", letterSpacing: "-0.5px" }}>The whole yacht, crew and route. Yours for the week.</span>
            </div>
          </Reveal>
          {EXPERIENCES.map((e, k) => (
            <Reveal as="a" key={e.href} href={e.href} className="exp__tile zoom" delay={0.08 * (k + 1)}>
              <img src={e.img} alt={e.title} loading="lazy" />
              <div className="exp__cap"><span style={{ font: "400 19px/1.1 var(--font-display)", letterSpacing: "-0.3px" }}>{e.title}</span></div>
            </Reveal>
          ))}
          <Reveal as="a" href="/destinations/raja-ampat/" className="exp__tile exp__tile--dark" delay={0.32}>
            <ManifestPanel title="Raja Ampat · 7 nights" lines={ITINERARY} />
            <div className="label" style={{ padding: "0 24px 20px", color: "var(--accent-mint)" }}>Explore Raja Ampat →</div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
