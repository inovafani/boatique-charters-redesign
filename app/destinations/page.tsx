import { DestCards, Prose, SectionHead } from "@/components/blocks";
import { Button } from "@/components/ds";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { SIG } from "@/lib/content";
import { DEST_PAGES } from "@/lib/destinations";
import { meta } from "@/lib/meta";

const HERO = "https://boatique-charters.com/wp-content/uploads/2023/10/Wayag_Raja-Ampat.jpg";

export const metadata = meta(
  "Indonesia Yacht Charter Destinations | Private Luxury Cruises",
  "Explore Indonesia’s premier yacht charter destinations, from Komodo and Raja Ampat to the Banda Sea and Triton Bay. Private, fully crewed luxury cruises across the archipelago.",
  "/destinations/",
  HERO,
);

export default function DestinationsPage() {
  return (
    <main>
      <PageHero title="One archipelago. Endless possibilities." img={HERO} crumbs={[{ label: "Destinations" }]}
        lede="Six regions across the world’s largest archipelago, each with its own season, yacht and route." />

      <section className="band" style={{ padding: "120px 0" }}>
        <div className="container stack" style={{ gap: 64 }}>
          <SectionHead first title="Explore the world’s largest archipelago.">
            <Prose doc={[
              "With over 18,000 islands, 8 UNESCO World Heritage Sites and some of the richest marine biodiversity on Earth, Indonesia is a sailing paradise unlike any other. From the volcanic peaks of the Banda Islands to the coral kingdoms of Raja Ampat, every region has its own rhythm.",
              "Each destination we offer has been handpicked for its natural wonder, cultural richness and yacht accessibility.",
            ]} />
          </SectionHead>
          <DestCards />
        </div>
      </section>

      <section className="band band--dark" style={{ padding: "120px 0" }}>
        <div className="container stack" style={{ gap: 56 }}>
          <div className="grid-2" style={{ alignItems: "end" }}>
            <h2 className="h h--md">When to go, at a glance.</h2>
            <p className="lede on-dark-muted end" style={{ maxWidth: 440 }}>Indonesia sits across two monsoon systems, so the right month depends on the region. Our team plans around these windows.</p>
          </div>
          <Reveal className="season">
            {DEST_PAGES.map((d) => (
              <a key={d.slug} href={`/destinations/${d.slug}/`} className="season__row">
                <span className="season__name">{d.name}</span>
                <span className="label">{d.season}</span>
                <span className="label on-dark-muted season__for">{d.bestFor}</span>
                {d.gateway ? <span className="label on-dark-muted season__gw">Fly to {d.gateway}</span> : <span className="season__gw" />}
                <span className="arrow label">→</span>
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="band" style={{ padding: "120px 0" }}>
        <div className="container stack" style={{ gap: 48 }}>
          <SectionHead first title="Signature destinations." lede="The anchorages guests ask for by name — from Wayag’s karsts to the pink sands of Komodo.">
            <Button variant="primary" size="touch" href="/destinations/signature/">See all signature destinations →</Button>
          </SectionHead>
          <div className="sigstrip">
            {SIG.slice(0, 4).map((s, k) => (
              <Reveal as="a" key={s.name} href={`/destinations/signature/#${s.name.toLowerCase().replace(/\s+/g, "-")}`} className="sigstrip__item zoom" delay={k * 0.08} y={32}>
                <img src={s.img} alt={s.name} loading="lazy" />
                <span className="sigstrip__cap"><span>{s.name}</span><span className="label" style={{ color: "var(--body)" }}>{s.region}</span></span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band" style={{ padding: "0 0 120px" }}>
        <div className="container rule-top row wrap" style={{ justifyContent: "space-between", alignItems: "center", gap: 24 }}>
          <p className="lede" style={{ maxWidth: 560, fontSize: 20 }}>Not sure which region fits your dates? Browse every yacht by where it sails.</p>
          <Button variant="outline" size="touch" href="/yachts/?view=destination">Yachts by destination →</Button>
        </div>
      </section>
    </main>
  );
}
