import { Fragment } from "react";
import { notFound } from "next/navigation";
import { ArticleGrid, Faq, Prose, SectionHead, YachtGrid } from "@/components/blocks";
import { Button } from "@/components/ds";
import { Reveal, SplitHeading, Unveil } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { YouTube } from "@/components/YouTube";
import { DEST_PAGES, destBySlug } from "@/lib/destinations";
import { ARTICLES } from "@/lib/journal";
import { meta } from "@/lib/meta";
import { yachtsIn } from "@/lib/yachts";

export function generateStaticParams() {
  return DEST_PAGES.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const d = destBySlug((await params).slug);
  return d ? meta(d.metaTitle, d.metaDescription, `/destinations/${d.slug}/`, d.hero) : {};
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const d = destBySlug((await params).slug);
  if (!d) notFound();
  const yachts = yachtsIn(d.slug);
  const articles = ARTICLES.filter((a) => a.regions.includes(d.slug)).slice(0, 4);

  return (
    <main>
      <PageHero title={d.name} lede={d.tagline} img={d.hero} crumbs={[{ label: "Destinations", href: "/destinations/" }, { label: d.name }]}>
        <Button variant="white" size="touch" href="#enquire">Plan a {d.name} charter →</Button>
        <Button variant="ghostDark" size="touch" href={`/yachts/?destination=${d.slug}`}>Yachts in {d.name}</Button>
      </PageHero>

      <section className="band" style={{ padding: "120px 0 96px" }}>
        <div className="container stack" style={{ gap: 64 }}>
          <div className="split-2" style={{ alignItems: "start" }}>
            <SplitHeading className="h h--lg">{d.intro.h}</SplitHeading>
            <Reveal delay={0.15}><Prose doc={d.intro.doc} className="prose--lead" /></Reveal>
          </div>
          <Reveal className="facts">
            <div><span className="eyebrow">Best season</span><span className="facts__v">{d.season}</span></div>
            {d.gateway && <div><span className="eyebrow">Gateway</span><span className="facts__v">{d.gateway}</span></div>}
            <div><span className="eyebrow">Best for</span><span className="facts__v">{d.bestFor}</span></div>
            <div><span className="eyebrow">Yachts sailing here</span><span className="facts__v">{yachts.length}</span></div>
          </Reveal>
        </div>
      </section>

      <section className="band" style={{ padding: "0 0 120px" }}>
        <div className="container stack" style={{ gap: 96 }}>
          {d.features.map((f, k) => (
            <Fragment key={f.h}>
              <div className={`feature ${f.img ? "" : "feature--text"} ${k % 2 ? "feature--flip" : ""}`}>
                {f.img && <Unveil src={f.img} alt={f.alt ?? f.h} className="feature__img" />}
                <div className="stack" style={{ gap: 24 }}>
                  <SplitHeading as="h2" className="h h--fleet">{f.h}</SplitHeading>
                  <Reveal delay={0.1}><Prose doc={f.doc} /></Reveal>
                </div>
              </div>
              {/* same spot as the live page: right after the first highlight */}
              {k === 0 && d.video && (
                <div className="stack" style={{ gap: 32 }}>
                  <SectionHead title={`${d.name}, on film.`} lede="Filmed on our own charters." />
                  <Reveal y={32}><YouTube {...d.video} /></Reveal>
                </div>
              )}
            </Fragment>
          ))}
          {d.seasons && (
            <Reveal className="stack" style={{ gap: 24 }}>
              <h2 className="h h--fleet">Season by season.</h2>
              <Prose doc={d.seasons} />
            </Reveal>
          )}
        </div>
      </section>

      {yachts.length > 0 && (
        <section className="band" style={{ padding: "0 0 120px" }}>
          <div className="container stack" style={{ gap: 48 }}>
            <SectionHead title={`Yachts that sail ${d.name}.`} lede="Matched to the region’s routes, range and conditions.">
              <Button variant="primary" size="touch" href={`/yachts/?destination=${d.slug}`}>View all {yachts.length} yachts →</Button>
            </SectionHead>
            <YachtGrid yachts={yachts.slice(0, 6)} />
          </div>
        </section>
      )}

      {articles.length > 0 && (
        <section className="band" style={{ padding: "0 0 120px" }}>
          <div className="container stack" style={{ gap: 48 }}>
            <SectionHead title={`Learn more about ${d.name}.`} lede="Guides and stories from our team on the water." />
            <ArticleGrid articles={articles} />
          </div>
        </section>
      )}

      {d.faqs.length > 0 && (
        <section className="band" style={{ padding: "0 0 120px" }}>
          <div className="container rule-top grid-2" style={{ alignItems: "start" }}>
            <SplitHeading className="h h--md">{d.name} FAQs.</SplitHeading>
            <Reveal delay={0.1}><Faq items={d.faqs} /></Reveal>
          </div>
        </section>
      )}
    </main>
  );
}
