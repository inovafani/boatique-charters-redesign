import { Suspense } from "react";
import { Compare } from "@/components/Compare";
import { PageHero } from "@/components/PageHero";
import { meta } from "@/lib/meta";

export const metadata = meta(
  "Compare Charter Yachts | Boatique Charters",
  "Compare up to three yachts side by side — size, cabins, guests, crew, rates and the regions they sail.",
  "/yachts/compare/",
);

export default function ComparePage() {
  return (
    <main>
      <PageHero short title="Compare yachts." crumbs={[{ label: "Yachts", href: "/yachts/" }, { label: "Compare" }]}
        lede="Put up to three yachts side by side. Your specialist will confirm availability and exact rates for your dates." />
      <section className="band" style={{ padding: "96px 0 120px" }}>
        <div className="container">
          <Suspense fallback={null}><Compare /></Suspense>
        </div>
      </section>
    </main>
  );
}
