import { Button } from "@/components/ds";
import { Reveal, SplitHeading, Unveil } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { IMG, SIG } from "@/lib/content";
import { meta } from "@/lib/meta";

export const metadata = meta(
  "Signature Destinations | Indonesia’s Most Iconic Anchorages",
  "Wayag, Padar Island, Gunung Api, Pink Beach and more — the anchorages our guests ask for by name, and the yachts that reach them.",
  "/destinations/signature/",
  IMG.wayag,
);

const id = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

export default function SignaturePage() {
  return (
    <main>
      <PageHero title="The anchorages guests ask for by name." img={IMG.wayag}
        crumbs={[{ label: "Destinations", href: "/destinations/" }, { label: "Signature destinations" }]}
        lede="Six places that define a charter in Indonesia — and how to reach each of them by yacht." />
      <section className="band" style={{ padding: "120px 0" }}>
        <div className="container stack" style={{ gap: 112 }}>
          {SIG.map((s, k) => (
            <article key={s.name} id={id(s.name)} className={`feature ${k % 2 ? "feature--flip" : ""}`} style={{ scrollMarginTop: 120 }}>
              <Unveil src={s.img} alt={s.name} className="feature__img feature__img--tall" />
              <div className="stack" style={{ gap: 20 }}>
                <span className="label" style={{ color: "var(--body)" }}>{String(k + 1).padStart(2, "0")} · {s.region} · {s.note}</span>
                <SplitHeading as="h2" className="h h--lg">{s.name}</SplitHeading>
                <Reveal delay={0.1} className="stack" style={{ gap: 24, alignItems: "flex-start" }}>
                  <p className="lede" style={{ fontSize: 18, maxWidth: 460 }}>{s.desc}</p>
                  <Button variant="outline" size="md" href={s.href}>{s.href.startsWith("/destinations/") ? `Explore ${s.region === "Banda Sea" ? "the Spice Islands" : s.region}` : "Browse yachts"} →</Button>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
