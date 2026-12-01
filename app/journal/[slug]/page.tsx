import { notFound } from "next/navigation";
import { ArticleGrid, Prose, SectionHead } from "@/components/blocks";
import { Button } from "@/components/ds";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { ARTICLES, CATEGORIES, articleBySlug, fmtDate, type CategorySlug } from "@/lib/journal";
import { meta } from "@/lib/meta";

// One segment serves both category listings and articles, keeping the /journal/<x>/ URL shape of the sitemap.
const isCategory = (s: string): s is CategorySlug => s in CATEGORIES;

export function generateStaticParams() {
  return [...Object.keys(CATEGORIES), ...ARTICLES.map((a) => a.slug)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (isCategory(slug)) return meta(`${CATEGORIES[slug]} | Boatique Charters Journal`, `${CATEGORIES[slug]} for planning a yacht charter in Indonesia.`, `/journal/${slug}/`);
  const a = articleBySlug(slug);
  return a ? meta(a.title, a.excerpt, `/journal/${slug}/`, a.img) : {};
}

export default async function JournalSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (isCategory(slug)) {
    const list = ARTICLES.filter((a) => a.cat === slug);
    return (
      <main>
        <PageHero short title={CATEGORIES[slug]} crumbs={[{ label: "Journal", href: "/journal/" }, { label: CATEGORIES[slug] }]}
          lede={`${list.length} ${list.length === 1 ? "article" : "articles"} from the Boatique team.`} />
        <section className="band" style={{ padding: "96px 0 120px" }}>
          <div className="container stack" style={{ gap: 56 }}>
            <ArticleGrid articles={list} />
            <div className="rule-top row wrap gap-12">
              {(Object.keys(CATEGORIES) as CategorySlug[]).filter((c) => c !== slug).map((c) => (
                <Button key={c} variant="outline" size="md" href={`/journal/${c}/`}>{CATEGORIES[c]} →</Button>
              ))}
              <Button variant="outline" size="md" href="/journal/">All articles →</Button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const a = articleBySlug(slug);
  if (!a) notFound();
  const more = ARTICLES.filter((o) => o.slug !== a.slug && (o.cat === a.cat || o.regions.some((r) => a.regions.includes(r)))).slice(0, 4);
  return (
    <main>
      <PageHero title={a.title} img={a.img}
        crumbs={[{ label: "Journal", href: "/journal/" }, { label: CATEGORIES[a.cat], href: `/journal/${a.cat}/` }]}
        lede={`${CATEGORIES[a.cat]} · ${fmtDate(a.date)}`} />
      <article className="band" style={{ padding: "96px 0 120px" }}>
        <div className="container article">
          <Reveal><p className="article__standfirst">{a.excerpt}</p></Reveal>
          <Reveal delay={0.1}><Prose doc={a.body} /></Reveal>
          <div className="article__foot">
            <span className="label" style={{ color: "var(--body)" }}>Planning a trip like this?</span>
            <Button variant="primary" size="touch" href="#enquire">Talk to a charter specialist →</Button>
          </div>
        </div>
      </article>
      {more.length > 0 && (
        <section className="band" style={{ padding: "0 0 120px" }}>
          <div className="container stack" style={{ gap: 48 }}>
            <SectionHead title="Keep reading." />
            <ArticleGrid articles={more} />
          </div>
        </section>
      )}
    </main>
  );
}
