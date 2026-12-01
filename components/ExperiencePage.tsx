import { notFound } from "next/navigation";
import { DestCards, Faq, Prose, SectionHead, YachtGrid } from "./blocks";
import { Button } from "./ds";
import { Reveal, SplitHeading, Unveil } from "./motion";
import { PageHero } from "./PageHero";
import { meta } from "@/lib/meta";
import { expBySlug } from "@/lib/pages";
import { YACHTS } from "@/lib/yachts";

/** Info pages kept at their live WordPress URLs (/indonesia-yacht-charter/, /diving-in-indonesia/). */
export function experienceMeta(slug: string) {
  const e = expBySlug(slug)!;
  return meta(e.metaTitle, e.lede, `/${e.slug}/`, e.hero);
}

export function ExperiencePage({ slug }: { slug: string }) {
  const e = expBySlug(slug);
  if (!e) notFound();
  const yachts = YACHTS.filter(e.yachtFilter);

  return (
    <main>
      <PageHero title={e.title} lede={e.lede} img={e.hero} crumbs={[{ label: "About", href: "/about/" }, { label: e.title }]}>
        <Button variant="white" size="touch" href="#enquire">Plan your charter →</Button>
      </PageHero>

      <section className="band" style={{ padding: "120px 0 96px" }}>
        <div className="container split-2" style={{ alignItems: "start" }}>
          <SplitHeading className="h h--lg">{e.intro.h}</SplitHeading>
          <Reveal delay={0.15}><Prose doc={e.intro.doc} className="prose--lead" /></Reveal>
        </div>
      </section>

      {e.sections.length > 0 && (
        <section className="band" style={{ padding: "0 0 120px" }}>
          <div className="container stack" style={{ gap: 96 }}>
            {e.sections.map((s, k) => (
              <div key={s.h} className={`feature ${s.img ? "" : "feature--text"} ${k % 2 ? "feature--flip" : ""}`}>
                {s.img && <Unveil src={s.img} alt="" className="feature__img" />}
                <div className="stack" style={{ gap: 24 }}>
                  <SplitHeading as="h2" className="h h--fleet">{s.h}</SplitHeading>
                  <Reveal delay={0.1}><Prose doc={s.doc} /></Reveal>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="band" style={{ padding: "0 0 120px" }}>
        <div className="container stack" style={{ gap: 48 }}>
          <SectionHead title="Where to go." lede="The regions that suit this kind of trip best." />
          <DestCards slugs={e.regions} />
        </div>
      </section>

      {yachts.length > 0 && (
        <section className="band" style={{ padding: "0 0 120px" }}>
          <div className="container stack" style={{ gap: 48 }}>
            <SectionHead title={e.yachtsHeading}>
              <Button variant="outline" size="md" href="/yachts/">Browse all yachts →</Button>
            </SectionHead>
            <YachtGrid yachts={yachts.slice(0, 6)} />
          </div>
        </section>
      )}

      {e.faqs && (
        <section className="band" style={{ padding: "0 0 120px" }}>
          <div className="container rule-top grid-2" style={{ alignItems: "start" }}>
            <SplitHeading className="h h--md">Good to know.</SplitHeading>
            <Reveal delay={0.1}><Faq items={e.faqs} /></Reveal>
          </div>
        </section>
      )}
    </main>
  );
}
