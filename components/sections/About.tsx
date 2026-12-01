import { IMG } from "@/lib/content";
import { Button } from "../ds";
import { Ornament } from "../Ornament";
import { Reveal, SplitHeading, Unveil } from "../motion";

export function About() {
  return (
    <section id="about" className="band" style={{ padding: "120px 0" }}>
      <div className="container container--design stack" style={{ gap: 56 }}>
        <Ornament />
        <div className="split-2" style={{ alignItems: "end" }}>
          <SplitHeading className="h h--lg">Indonesia yacht charters, built on real experience.</SplitHeading>
          <Reveal className="stack" style={{ gap: 20 }} delay={0.15}>
            <p className="lede" style={{ fontSize: 18 }}>As both yacht operators and charter specialists, we don&apos;t just source vessels. We own and manage expedition yachts and keep close ties with Indonesia&apos;s most trusted crews, so every charter starts from real access.</p>
            <div className="row gap-24 wrap" style={{ alignItems: "center" }}>
              <Button variant="primary" size="touch" href="/about/">Our story →</Button>
              <a href="/travel-advisors-concierges/" className="label dim">For travel advisors →</a>
            </div>
          </Reveal>
        </div>
        <div className="about__media">
          <Unveil src={IMG.raja} alt="Phinisi yacht anchored among the limestone islands of Raja Ampat" className="about__big" />
          <div className="about__side">
            <Unveil src={IMG.wayag} alt="Anne Bonny tender cruising in Wayag, Raja Ampat" className="about__small" />
            <Reveal as="p" className="muted" style={{ fontSize: 15, lineHeight: 1.55, margin: 0, paddingTop: 4 }} delay={0.3}>
              Journeys across Raja Ampat, Komodo and the Banda Sea, designed around how you travel, not just where you go.
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
