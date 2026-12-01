import { Suspense } from "react";
import { SectionHead } from "@/components/blocks";
import { Button } from "@/components/ds";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/PageHero";
import { YachtBrowser } from "@/components/YachtBrowser";
import { IMG } from "@/lib/content";
import { meta } from "@/lib/meta";
import { COLLECTION_SLUGS, COLLECTIONS, YACHTS } from "@/lib/yachts";

export const metadata = meta(
  "Charter Yachts in Indonesia | Private Phinisi & Liveaboards",
  "Browse every yacht in the Boatique Charters network — filter by destination, collection, group size and budget.",
  "/yachts/",
  IMG.sails,
);

export default function YachtsPage() {
  return (
    <main>
      <PageHero title="The yacht collection." img={IMG.sails} crumbs={[{ label: "Yachts" }]}
        lede={`${YACHTS.length} professionally managed yachts across Indonesia, grouped into three collections by space, service and scale.`}>
        <Button variant="white" size="touch" href="/yachts/compare/">Compare yachts</Button>
      </PageHero>

      <section className="band" style={{ padding: "96px 0" }}>
        <div className="container stack" style={{ gap: 48 }}>
          <SectionHead first title="Find the right yacht." lede="Filter by where you want to go, how many are travelling, and budget." />
          {/* useSearchParams needs a Suspense boundary; the fallback is the unfiltered count */}
          <Suspense fallback={<p className="label" style={{ color: "var(--body)" }}>{YACHTS.length} yachts</p>}>
            <YachtBrowser />
          </Suspense>
        </div>
      </section>
      <section className="band" style={{ padding: "0 0 120px" }}>
        <div className="container stack" style={{ gap: 48 }}>
          <SectionHead title="Or start with a collection." lede="Three tiers, grouped by space, service and scale." />
          <div className="cgrid">
          {COLLECTION_SLUGS.map((c, k) => (
            <Reveal as="a" key={c} href={`/yachts/${c}/`} className="ccard zoom" delay={k * 0.08}>
              <img src={COLLECTIONS[c].hero} alt="" loading="lazy" />
              <span className="ccard__veil" />
              <span className="ccard__body">
                <span className="label">From ${COLLECTIONS[c].from.toLocaleString("en-US")} / night</span>
                <span className="ccard__name">{COLLECTIONS[c].name}</span>
              </span>
            </Reveal>
          ))}
          </div>
        </div>
      </section>
    </main>
  );
}
