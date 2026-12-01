import type { MetadataRoute } from "next";
import { DEST_PAGES } from "@/lib/destinations";
import { ARTICLES, CATEGORIES } from "@/lib/journal";
import { EXPERIENCE_PAGES } from "@/lib/pages";
import { COLLECTION_SLUGS, YACHTS } from "@/lib/yachts";

const BASE = "https://boatique-charters.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/destinations/", "/destinations/signature/", ...DEST_PAGES.map((d) => `/destinations/${d.slug}/`),
    "/yachts/", "/yachts/compare/", ...COLLECTION_SLUGS.map((c) => `/yachts/${c}/`), ...YACHTS.map((y) => `/yachts/${y.slug}/`),
    ...EXPERIENCE_PAGES.map((e) => `/${e.slug}/`),
    "/journal/", ...Object.keys(CATEGORIES).map((c) => `/journal/${c}/`), ...ARTICLES.map((a) => `/journal/${a.slug}/`),
    "/about/", "/faqs/", "/travel-advisors-concierges/", "/terms/",
  ];
  return paths.map((p) => ({ url: BASE + p }));
}
