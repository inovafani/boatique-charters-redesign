import { PageHero } from "@/components/PageHero";
import { Journal } from "@/components/sections/Journal";
import { IMG } from "@/lib/content";
import { ARTICLES } from "@/lib/journal";
import { meta } from "@/lib/meta";

export const metadata = meta(
  "Journal | Indonesia Yacht Charter Guides & Stories",
  "Destination guides, charter guides and travel tips from the Boatique Charters team on the water.",
  "/journal/",
  IMG.lava,
);

export default function JournalPage() {
  return (
    <main>
      <PageHero title="Stories from the sea." img={IMG.lava} crumbs={[{ label: "Journal" }]}
        lede="Destination guides, charter guides and travel tips from the people who sail these waters every season." />
      <Journal first articles={ARTICLES} title="All articles." showAll={false} />
    </main>
  );
}
