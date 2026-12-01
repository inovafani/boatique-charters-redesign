import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Prose, SectionHead, YachtGrid } from "@/components/blocks";
import { Button } from "@/components/ds";
import { Reveal, SplitHeading } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { YachtBrowser } from "@/components/YachtBrowser";
import { meta } from "@/lib/meta";
import {
  COLLECTION_SLUGS, COLLECTIONS, REGION_NAMES, YACHTS, heroOf, priceLine, yachtBySlug, type CollectionSlug, type Yacht,
} from "@/lib/yachts";

// One segment serves both /yachts/<collection>/ and /yachts/<yacht>/ — the live site uses the same URL space.
const isCollection = (s: string): s is CollectionSlug => (COLLECTION_SLUGS as string[]).includes(s);

export function generateStaticParams() {
  return [...COLLECTION_SLUGS, ...YACHTS.map((y) => y.slug)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (isCollection(slug)) {
    const c = COLLECTIONS[slug];
    return meta(`${c.name} | Indonesia Yacht Charter`, c.tagline, `/yachts/${slug}/`, c.hero);
  }
  const y = yachtBySlug(slug);
  return y ? meta(`${y.name} | Yacht Charter Indonesia`, `${y.name}: ${y.length}m yacht for ${y.guests} guests. ${priceLine(y)}. Private charters by Boatique Charters.`, `/yachts/${slug}/`, heroOf(y)) : {};
}

export default async function YachtSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (isCollection(slug)) return <CollectionPage slug={slug} />;
  const y = yachtBySlug(slug);
  if (!y) notFound();
  return <YachtPage y={y} />;
}

function CollectionPage({ slug }: { slug: CollectionSlug }) {
  const c = COLLECTIONS[slug];
  return (
    <main>
      <PageHero title={c.name} lede={c.tagline} img={c.hero} crumbs={[{ label: "Yachts", href: "/yachts/" }, { label: c.name }]}>
        <Button variant="white" size="touch" href="#enquire">Plan your charter →</Button>
      </PageHero>
      <section className="band" style={{ padding: "120px 0 96px" }}>
        <div className="container split-2" style={{ alignItems: "start" }}>
          <div className="stack" style={{ gap: 28 }}>
            <SplitHeading className="h h--lg">{c.heading}</SplitHeading>
            <Reveal className="row gap-8 wrap" delay={0.2}>{c.tags.map((t) => <span key={t} className="tag">{t}</span>)}</Reveal>
          </div>
          <Reveal delay={0.1} className="stack" style={{ gap: 28 }}>
            <Prose doc={c.body} className="prose--lead" />
            <div className="fleet__price">${c.from.toLocaleString("en-US")}<span className="fleet__unit"> USD / night, from</span></div>
          </Reveal>
        </div>
      </section>
      <section className="band" style={{ padding: "0 0 120px" }}>
        <div className="container stack" style={{ gap: 40 }}>
          <Suspense fallback={null}><YachtBrowser fixedCollection={slug} /></Suspense>
          <div className="rule-top row wrap gap-12" style={{ marginTop: 40 }}>
            {COLLECTION_SLUGS.filter((s) => s !== slug).map((s) => (
              <Button key={s} variant="outline" size="md" href={`/yachts/${s}/`}>{COLLECTIONS[s].name} →</Button>
            ))}
            <Button variant="outline" size="md" href="/yachts/compare/">Compare yachts →</Button>
          </div>
        </div>
      </section>
    </main>
  );
}

function YachtPage({ y }: { y: Yacht }) {
  const col = y.collection ? COLLECTIONS[y.collection] : null;
  const similar = YACHTS.filter((o) => o.slug !== y.slug && o.collection === y.collection).slice(0, 3);
  const stats: [string, string][] = [
    ["Length", `${y.length} m`], ["Cabins", y.cabins ?? "—"], ["Guests", String(y.guests)], ["Crew", y.crew ? String(y.crew) : "—"],
  ];
  return (
    <main>
      <PageHero title={y.name} img={heroOf(y)} lede={col ? `${col.name} · ${priceLine(y)}` : priceLine(y)}
        crumbs={[{ label: "Yachts", href: "/yachts/" }, ...(y.collection && col ? [{ label: col.name, href: `/yachts/${y.collection}/` }] : []), { label: y.name }]}>
        <Button variant="white" size="touch" href="#enquire">Check availability →</Button>
        <Button variant="ghostDark" size="touch" href={`/yachts/compare/?y=${y.slug}`}>Compare</Button>
      </PageHero>

      <section className="band" style={{ padding: "96px 0" }}>
        <div className="container stack" style={{ gap: 64 }}>
          <Reveal className="facts">
            {stats.map(([k, v]) => <div key={k}><span className="eyebrow">{k}</span><span className="facts__v facts__v--big">{v}</span></div>)}
          </Reveal>
          <div className="grid-2" style={{ alignItems: "start" }}>
            <div className="stack" style={{ gap: 24 }}>
              <SplitHeading className="h h--fleet">Where {y.name} sails.</SplitHeading>
              <Reveal className="list" delay={0.1}>
                {y.regions.map((r) => (
                  <a key={r} href={`/destinations/${r}/`} className="list__row label dim"><span>{REGION_NAMES[r]}</span><span className="arrow">→</span></a>
                ))}
                {y.otherAreas.map((a) => <div key={a} className="list__row label"><span>{a}</span></div>)}
                {y.regions.length + y.otherAreas.length === 0 && <div className="list__row label"><span>Routes on request</span></div>}
              </Reveal>
            </div>
            <Reveal className="stack" style={{ gap: 24 }} delay={0.15}>
              <div className="stack" style={{ gap: 10 }}>
                <span className="eyebrow">Charter style</span>
                <div className="row gap-8 wrap">
                  {y.privateCharter && <span className="tag">Private charter</span>}
                  {y.openTrip && <span className="tag">Shared cabin trips</span>}
                </div>
              </div>
              {y.tags.length > 0 && (
                <div className="stack" style={{ gap: 10 }}>
                  <span className="eyebrow">Best for</span>
                  <div className="row gap-8 wrap">{y.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                </div>
              )}
              <p className="lede muted" style={{ maxWidth: 440 }}>Ask your specialist for the full specification sheet, deck plan and live availability for your dates.</p>
              <Button variant="primary" size="touch" href="#enquire" style={{ alignSelf: "flex-start" }}>Enquire about {y.name} →</Button>
            </Reveal>
          </div>
        </div>
      </section>

      {similar.length > 0 && col && (
        <section className="band" style={{ padding: "0 0 120px" }}>
          <div className="container stack" style={{ gap: 48 }}>
            <SectionHead title={`More from the ${col.name}.`}>
              <Button variant="outline" size="md" href={`/yachts/${y.collection}/`}>View collection →</Button>
            </SectionHead>
            <YachtGrid yachts={similar} />
          </div>
        </section>
      )}
    </main>
  );
}
