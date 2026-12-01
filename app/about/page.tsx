import { Prose, SectionHead } from "@/components/blocks";
import { Button, StatCard } from "@/components/ds";
import { Reveal, SplitHeading, Unveil } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { APPROACH, IMG } from "@/lib/content";
import { meta } from "@/lib/meta";
import { ABOUT } from "@/lib/pages";

export const metadata = meta(
  "About Us | Boatique Charters",
  "Founded by the crew behind Calico Jack and Anne Bonny, Boatique Charters curates Indonesia’s finest liveaboard charter yachts.",
  "/about/",
  IMG.banda,
);

export default function AboutPage() {
  return (
    <main>
      <PageHero title="Operators first. Charter specialists second." img={IMG.wayag} crumbs={[{ label: "About" }]}
        lede="Indonesia’s finest liveaboard charter yachts, curated by a team that has run yachts in these waters since 2014." />

      <section className="band" style={{ padding: "120px 0" }}>
        <div className="container stack" style={{ gap: 72 }}>
          <div className="split-2" style={{ alignItems: "start" }}>
            <SplitHeading className="h h--lg">Built by the crew behind Calico Jack and Anne Bonny.</SplitHeading>
            <Reveal delay={0.15}><Prose doc={ABOUT.story} className="prose--lead" /></Reveal>
          </div>
          <div className="about__media">
            <Unveil src={IMG.sails} alt="Anne Bonny under full sail in Raja Ampat" className="about__big" />
            <div className="about__side">
              <Unveil src={IMG.banda} alt="Anne Bonny beneath Gunung Api, Banda Sea" className="about__small" />
            </div>
          </div>
        </div>
      </section>

      <section className="band" style={{ padding: "0 0 120px" }}>
        <div className="container rule-top grid-3">
          <div className="stack" style={{ gap: 24 }}>
            <SplitHeading className="h h--fleet">Our fleet & network.</SplitHeading>
            <Reveal delay={0.1}><Prose doc={ABOUT.network} /></Reveal>
            <Reveal delay={0.15}><Button variant="primary" size="touch" href="/yachts/">Explore the yachts →</Button></Reveal>
          </div>
          <div className="stack">
            {APPROACH.map((a, k) => (
              <Reveal key={a.title} className="approach__item" delay={k * 0.08} y={24}>
                <h3 className="approach__title">{a.title}</h3>
                <p className="muted" style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>{a.body}</p>
              </Reveal>
            ))}
          </div>
          <div className="stack" style={{ gap: 12 }}>
            <Reveal y={24}><StatCard tint="mint" value="2014" label="Operating in Indonesia since" icon="anchor" art="mark" /></Reveal>
            <Reveal y={24} delay={0.1}><StatCard tint="periwinkle" value="30+" label="Yachts in our network" icon="sailboat" art="sails" /></Reveal>
            <Reveal y={24} delay={0.2}><StatCard tint="peach" value="20+" label="Years in liveaboard operations" icon="compass" art="waves" /></Reveal>
          </div>
        </div>
      </section>

      <section className="band" style={{ padding: "0 0 120px" }}>
        <div className="container stack" style={{ gap: 32 }}>
          <SectionHead title="A vision for the future.">
            <Prose doc={ABOUT.vision} />
          </SectionHead>
          <Reveal className="row wrap gap-12">
            <Button variant="outline" size="md" href="/faqs/">Read the FAQs →</Button>
            <Button variant="outline" size="md" href="/travel-advisors-concierges/">For travel advisors →</Button>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
