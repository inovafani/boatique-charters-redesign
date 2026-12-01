import { Faq } from "@/components/blocks";
import { Reveal, SplitHeading } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { meta } from "@/lib/meta";
import { FAQ_GROUPS } from "@/lib/pages";

export const metadata = meta(
  "Private Yacht Charters in Indonesia FAQs | Boatique Charters",
  "Answers on booking, pricing, what’s included, diving, seasons, visas and life on board a private yacht charter in Indonesia.",
  "/faqs/",
);

// FAQPage structured data, carried over from the live site.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_GROUPS.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FaqsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero short title="Frequently asked questions." crumbs={[{ label: "FAQs" }]}
        lede="Booking, pricing, life on board and the practical details of a private yacht charter in Indonesia." />
      <section className="band" style={{ padding: "96px 0 120px" }}>
        <div className="container stack" style={{ gap: 80 }}>
          {FAQ_GROUPS.map((g, k) => (
            <div key={g.title} className={`${k ? "rule-top" : ""} grid-2`} style={{ alignItems: "start" }}>
              <SplitHeading className="h h--fleet">{g.title}</SplitHeading>
              <Reveal delay={0.1}><Faq items={g.items} /></Reveal>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
