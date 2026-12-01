// Content lifted verbatim from "Boatique Home.dc.html".
const U = "https://boatique-charters.com/wp-content/uploads/";

export const IMG = {
  raja: U + "2025/01/Yacht-in-Raja-Ampat.jpg",
  wayag: U + "2023/10/Anne-Bonny-Life-Onboard-CRUISING.webp",
  sails: U + "2026/04/Raja-Ampat_Anne-Bonny-_sails-scaled.jpg",
  datu: U + "2024/02/SiDatuBua_024.webp",
  kudanil: U + "2025/12/Kudanil_JackJohns_LR_178_DJI_0989-Boatique-Charters.jpg",
  banda: U + "2023/10/Anne-Bonny-Sailing-in-Banda-Guning-Api-Volcano.jpg",
  padar: U + "2023/10/Komodo_Padar-Island_Sunset.jpg",
  cend: U + "2023/12/Cenderawasih-Bay.webp",
  lava: U + "2023/10/banda-Neira-Volcano-lava-flow.jpg",
  shrimp: U + "2025/03/Komodo_Diving_manta_shrimp-1.jpg",
  img094: U + "2024/04/image-094.jpg",
  pink: U + "2026/02/Komodo-Pink-Beach-Boatique-Charters.jpg",
  roof: U + "2024/02/Roof-Deck-Celestia.jpg",
  triton: U + "2023/10/Triton-Bay_Lagoon_drone-1.jpg",
  surf: U + "2025/04/Siloina-on-the-surf-spot-.jpg",
  bali: U + "2023/12/Bali.jpeg",
  merah: U + "2024/02/Pantai-Merah.webp",
  logoWhite: U + "2025/01/Boatique-Charters-Logo-White.png",
  logo: U + "2023/10/boatique-charters-logo-1024x370.png",
  heroVideo: U + "2024/12/Boatique-Charters-Intro-Video.mp4",
  locals: "https://boatique-charters.com/wp-content/smush-avif/2025/09/Raja-Ampat-Locals.jpg.avif",
};

export type Link = { label: string; href: string };
const L = (label: string, href: string): Link => ({ label, href });

export type Menu = {
  cols: { title: string; links: Link[] }[];
  feature: { img: string; title: string; href: string };
};

export const MENUS: Record<string, Menu> = {
  destinations: {
    cols: [
      { title: "Regions", links: [L("All destinations", "/destinations/"), L("Raja Ampat", "/destinations/raja-ampat/"), L("Komodo", "/destinations/komodo/"), L("Spice Islands", "/destinations/spice-islands/"), L("Triton Bay", "/destinations/triton-bay/"), L("Cenderawasih Bay", "/destinations/cenderawasih-bay/"), L("Mentawai Islands", "/destinations/mentawai-islands/")] },
      { title: "Discover", links: [L("Signature destinations", "/destinations/signature/"), L("Best time to go", "/journal/destination-guides/"), L("Yachts by destination", "/yachts/?view=destination")] },
    ],
    feature: { img: IMG.raja, title: "Raja Ampat: Indonesia’s most sought-after charter region", href: "/destinations/raja-ampat/" },
  },
  yachts: {
    cols: [
      { title: "Collections", links: [L("All yachts", "/yachts/"), L("Explorer Collection", "/yachts/explorer/"), L("Premium Collection", "/yachts/premium/"), L("Legend Collection", "/yachts/legend/")] },
      { title: "Find a yacht", links: [L("Browse by destination", "/yachts/?view=destination"), L("Browse by capacity & budget", "/yachts/?view=capacity"), L("Compare yachts", "/yachts/compare/")] },
    ],
    feature: { img: IMG.sails, title: "Explorer Collection: access over excess", href: "/yachts/explorer/" },
  },
  journal: {
    cols: [{ title: "Journal", links: [L("All articles", "/journal/"), L("Destination guides", "/journal/destination-guides/"), L("Charter guides", "/journal/charter-guides/"), L("Travel tips", "/journal/travel-tips/")] }],
    feature: { img: IMG.lava, title: "Best time to visit the Spice Islands: Banda Sea seasons explained", href: "/journal/best-time-to-visit-spice-islands/" },
  },
  about: {
    cols: [{ title: "About & information", links: [L("About us", "/about/"), L("How to plan your private charter", "/indonesia-yacht-charter/"), L("Diving in Indonesia", "/diving-in-indonesia/"), L("FAQs", "/faqs/"), L("Travel advisors & concierges", "/travel-advisors-concierges/"), L("Plan your charter", "#enquire")] }],
    feature: { img: IMG.banda, title: "Operators and charter specialists in one team", href: "/about/" },
  },
};

export const NAV: [key: string, label: string, href: string][] = [
  ["destinations", "Destinations", "/destinations/"],
  ["yachts", "Yacht collection", "/yachts/"],
  ["journal", "Journal", "/journal/"],
  ["about", "About", "/about/"],
];

export const TIERS = [
  { name: "Explorer", price: 4000, img: IMG.sails, alt: "Phinisi under full sail in Raja Ampat", href: "/yachts/explorer/", cta: "View Explorer yachts →", tags: ["Small groups", "First charters", "Expeditions"], desc: "Built for those who prioritise access over excess. Comfortable, capable crews and the freedom to reach Indonesia’s most remote regions." },
  { name: "Premium", price: 8000, img: IMG.datu, alt: "Premium charter yacht at anchor", href: "/yachts/premium/", cta: "View Premium yachts →", tags: ["Families", "Mixed groups", "Dive & cruise"], desc: "A balanced approach to private charter: more space, refined interiors and elevated service without stepping into full superyacht scale." },
  { name: "Legend", price: 14000, img: IMG.kudanil, alt: "Legend collection yacht from above", href: "/yachts/legend/", cta: "View Legend yachts →", tags: ["Large groups", "Milestones", "Full privacy"], desc: "For those who expect the highest standard on the water. Expansive space, exceptional crews and a fully tailored onboard experience." },
];

export const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export const FLEET_LINKS = [L("Browse by destination", "/yachts/?view=destination"), L("Browse by capacity & budget", "/yachts/?view=capacity"), L("Compare yachts", "/yachts/compare/")];

export const DESTS = [
  { name: "Raja Ampat", short: "Raja Ampat", slug: "raja-ampat", img: IMG.raja, season: "Sep – Jun", best: "Unmatched marine biodiversity, limestone karsts and pristine reef systems." },
  { name: "Komodo", short: "Komodo", slug: "komodo", img: IMG.padar, season: "Apr – Nov", best: "Dragons, drift diving, rugged islands and varied anchorages." },
  { name: "Spice Islands", short: "Spice Islands", slug: "spice-islands", img: IMG.banda, season: "Oct – Nov · Apr", best: "Open sea, volcanic islands and deep spice-trade history in the Banda Sea." },
  { name: "Cenderawasih Bay", short: "Cenderawasih", slug: "cenderawasih-bay", img: IMG.cend, season: "Jul – Sep", best: "Consistent whale shark encounters along remote, lesser-visited coastlines." },
  { name: "Triton Bay", short: "Triton Bay", slug: "triton-bay", img: IMG.triton, season: "Oct – Apr", best: "Whale sharks beneath the bagans, soft-coral reefs and limestone lagoons off Kaimana." },
  { name: "Mentawai Islands", short: "Mentawai", slug: "mentawai-islands", img: IMG.surf, season: "Apr – Oct", best: "Consistent Indian Ocean swell and world-class breaks off West Sumatra." },
];

export const SIG = [
  { name: "Wayag", region: "Raja Ampat", note: "Karst lagoons", img: IMG.wayag, href: "/destinations/raja-ampat/", desc: "Famous for its dramatic limestone karst formations and panoramic views over lagoons only reachable by sea." },
  { name: "Padar Island", region: "Komodo", note: "Three-bay ridgeline", img: IMG.padar, href: "/destinations/komodo/", desc: "A short climb at dawn to the ridgeline above three bays — one of the most photographed views in Indonesia." },
  { name: "Gunung Api", region: "Banda Sea", note: "Volcano anchorage", img: IMG.banda, href: "/destinations/spice-islands/", desc: "Sail beneath the volcano that guards Banda Neira, past black-sand shores and lava-formed reefs." },
  { name: "Pink Beach", region: "Komodo", note: "Pantai Merah", img: IMG.merah, href: "/destinations/komodo/", desc: "One of only a handful of pink-sand beaches in the world, its colour from fragments of red Foraminifera." },
  { name: "West Sumatra", region: "Mentawai", note: "Surf breaks", img: IMG.surf, href: "/destinations/mentawai-islands/", desc: "Consistent Indian Ocean swell and world-class breaks, from Rifles to Macaronis." },
  { name: "Bali", region: "Lesser Sunda", note: "Temples & departures", img: IMG.bali, href: "/yachts/", desc: "Temples, rice terraces and the departure point for short charters to the Gili Islands and Lombok." },
];

export const EXPERIENCES = [
  { title: "Diving", img: IMG.shrimp, href: "/diving-in-indonesia/" },
  { title: "Family adventures", img: IMG.pink, href: "/indonesia-yacht-charter/" },
  { title: "Surfing", img: IMG.surf, href: "/destinations/mentawai-islands/" },
];

export const ITINERARY: [string, string][] = [
  ["D1", "Sorong · board & sail to Kri"], ["D2", "Cape Kri · Mansuar reefs"], ["D3", "Penemu · viewpoint at dawn"], ["D4", "Wayag · karst lagoons"],
  ["D5", "Kawe · equator crossing"], ["D6", "Misool · Boo windows"], ["D7", "Return · Sorong"],
];

export const APPROACH = [
  { title: "Direct access to the yacht network", body: "We work with owners, captains and crews across Indonesia. No third-party listings." },
  { title: "Operator-level insight", body: "We run yachts ourselves, so advice on crews, routing and conditions comes from experience." },
  { title: "End-to-end charter management", body: "From first enquiry to final day aboard, one team handles logistics, provisioning and communication." },
  { title: "Trusted by advisors & private clients", body: "Travel advisors and concierges rely on us for precision, discretion and reliability." },
];

export const REVIEWS = [
  { name: "Colleen Kinsey", trip: "Anne Bonny · Komodo", img: IMG.padar, alt: "Padar Island at sunset, Komodo National Park", quote: "Living aboard the Anne Bonny throughout Komodo National Park was truly a trip of a lifetime. 10/10 all around experience, from the attentive captain and crew, to the food, and of course the marine life is top notch." },
  { name: "Tobin Sparling", trip: "Anne Bonny", img: IMG.wayag, alt: "Guests cruising aboard Anne Bonny", quote: "One of the best weeks of my life. To explore a pristine and beautiful part of the world is something very special, but to be aboard the Anne Bonny made it exceptional. Hassle free and luxurious." },
  { name: "Emmet Sparling", trip: "Anne Bonny", img: IMG.shrimp, alt: "Mantis shrimp on a Komodo dive", quote: "A photographer & scuba diver’s dream boat trip. I’ve spent a lot of time on sailboats around the world and this one was by far the best." },
];

export const DEST_OPTIONS = ["Not sure yet", ...DESTS.map((d) => d.name)];
export const TIER_OPTIONS = ["Help me choose", "Explorer · from $4,000", "Premium · from $8,000", "Legend · from $14,000"];
export const GUEST_OPTIONS = ["2", "3–4", "5–8", "9–12", "13+"];

export const FOOTER_COLS = [
  { title: "Destinations", links: [...MENUS.destinations.cols[0].links, L("Signature destinations", "/destinations/signature/")] },
  { title: "Yacht collection", links: [...MENUS.yachts.cols[0].links, ...MENUS.yachts.cols[1].links] },
  { title: "Journal", links: MENUS.journal.cols[0].links },
  { title: "About", links: MENUS.about.cols[0].links },
];
