import { Prose } from "@/components/blocks";
import { PageHero } from "@/components/PageHero";
import { meta } from "@/lib/meta";
import { TERMS } from "@/lib/pages";

export const metadata = meta("Terms & Conditions | Boatique Charters", "Terms covering use of this website and charter bookings arranged by Boatique Charters.", "/terms/");

export default function TermsPage() {
  return (
    <main>
      <PageHero short title="Terms and conditions." crumbs={[{ label: "Terms" }]} />
      <section className="band" style={{ padding: "96px 0 120px" }}>
        <div className="container article"><Prose doc={TERMS} /></div>
      </section>
    </main>
  );
}
