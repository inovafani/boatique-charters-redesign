import { Prose, SectionHead } from "@/components/blocks";
import { Button } from "@/components/ds";
import { Reveal, SplitHeading, Unveil } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { IMG } from "@/lib/content";
import { meta } from "@/lib/meta";
import { ADVISORS } from "@/lib/pages";

export const metadata = meta(
  "Indonesia Yacht Charter Partner for Travel Advisors & Concierges",
  "One point of contact for private yacht charters across Indonesia — white-label support, 30+ vetted yachts and an Indonesia-based logistics team.",
  "/travel-advisors-concierges/",
  IMG.locals,
);

export default function AdvisorsPage() {
  return (
    <main>
      <PageHero title="Your private yacht charter partner in Indonesia." img={IMG.locals}
        crumbs={[{ label: "Travel advisors & concierges" }]} lede={ADVISORS.lede}>
        <Button variant="white" size="touch" href="#enquire">Contact our partnerships team →</Button>
      </PageHero>

      <section className="band" style={{ padding: "120px 0" }}>
        <div className="container split-2" style={{ alignItems: "start" }}>
          <SplitHeading className="h h--lg">Indonesia is exceptional. It’s also operationally complex.</SplitHeading>
          <Reveal delay={0.15}><Prose doc={ADVISORS.complex} className="prose--lead" /></Reveal>
        </div>
      </section>

      <section className="band" style={{ padding: "0 0 120px" }}>
        <div className="container feature">
          <Unveil src={IMG.raja} alt="Yacht at anchor in Raja Ampat" className="feature__img" />
          <div className="stack" style={{ gap: 24 }}>
            <SplitHeading as="h2" className="h h--fleet">The Boatique role.</SplitHeading>
            <Reveal delay={0.1} className="stack" style={{ gap: 24 }}>
              <Prose doc={ADVISORS.role} />
              <div className="list">{ADVISORS.benefits.map((b) => <div key={b} className="list__row label"><span>{b}</span></div>)}</div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="band band--dark" style={{ padding: "120px 0" }}>
        <div className="container stack" style={{ gap: 56 }}>
          <h2 className="h h--md">How we work with advisors.</h2>
          <div className="steps">
            {ADVISORS.steps.map(([t, b], k) => (
              <Reveal key={t} className="step" delay={k * 0.1}>
                <span className="step__n label">{String(k + 1).padStart(2, "0")}</span>
                <span className="step__t">{t}</span>
                <span className="on-dark-muted" style={{ fontSize: 15, lineHeight: 1.5 }}>{b}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band" style={{ padding: "120px 0" }}>
        <div className="container stack" style={{ gap: 80 }}>
          <SectionHead first title="Why advisors choose Boatique.">
            <div className="list" style={{ width: "100%" }}>{ADVISORS.why.map((w) => <div key={w} className="list__row label"><span>{w}</span></div>)}</div>
          </SectionHead>
          <SectionHead title="Multi-vessel & complex itineraries." lede={ADVISORS.multi} />
          <SectionHead title="Built for professional partners." lede={ADVISORS.partners}>
            <Button variant="primary" size="touch" href="#enquire">Start a partner brief →</Button>
          </SectionHead>
        </div>
      </section>
    </main>
  );
}
