import { APPROACH, IMG } from "@/lib/content";
import { Button, StatCard } from "../ds";
import { Reveal, SplitHeading, Unveil } from "../motion";

export function Approach() {
  return (
    <section id="approach" className="band" style={{ padding: "0 0 120px" }}>
      <div className="container container--design">
        <div className="rule-top grid-3">
          <div className="grid-2 span-all" style={{ gap: 32, alignItems: "end" }}>
            <SplitHeading className="h h--md">A more considered approach to yacht charter.</SplitHeading>
            <Reveal as="p" className="lede muted end" style={{ maxWidth: 460 }} delay={0.15}>
              We&apos;re a charter specialist and a yacht operator. That means we match you to the right yacht, crew and route. Not just a listing.
            </Reveal>
          </div>
          <Unveil src={IMG.banda} alt="Anne Bonny anchored beneath Gunung Api, Banda Sea, at sunrise" className="approach__img">
            <div className="approach__notch" />
          </Unveil>
          <div className="stack">
            {APPROACH.map((a, k) => (
              <Reveal key={a.title} className="approach__item" delay={k * 0.08} y={24}>
                <h3 className="approach__title">{a.title}</h3>
                <p className="muted" style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>{a.body}</p>
              </Reveal>
            ))}
          </div>
          <div className="stack" style={{ gap: 12 }}>
            {(
              [
                ["mint", "2014", "Operating in Indonesia since", "anchor", "mark"],
                ["periwinkle", "6", "Charter regions", "pin", "route"],
                ["peach", "3", "Curated collections", "layers", "sails"],
              ] as const
            ).map(([tint, value, label, icon, art], k) => (
              <Reveal key={label} delay={0.1 + k * 0.1} y={24}>
                <StatCard tint={tint} value={value} label={label} icon={icon} art={art} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Advisors() {
  return (
    <section id="advisors" className="band band--dark advisors">
      <img src={IMG.locals} alt="Raja Ampat locals in traditional dress" loading="lazy" className="advisors__img" />
      <div className="advisors__veil" />
      <div className="container" style={{ position: "relative", width: "100%", padding: "140px 32px" }}>
        <div className="stack" style={{ gap: 24, maxWidth: 640 }}>
          <SplitHeading className="h h--adv">Trusted by travel advisors &amp; concierges worldwide.</SplitHeading>
          <Reveal className="stack" style={{ gap: 24 }} delay={0.2}>
            <p className="lede" style={{ maxWidth: 460, margin: 0 }}>Tailored charters, white-label support and one point of contact from first hold to final disembarkation.</p>
            <div className="row" style={{ marginTop: 16 }}>
              <Button variant="white" size="touch" href="/travel-advisors-concierges/">Partner with us →</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
