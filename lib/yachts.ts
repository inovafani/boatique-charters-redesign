// Fleet data transcribed from the live collection pages and the Raja Ampat yacht carousel (Dec 2026 export).
// Region slugs map the WordPress destination taxonomy onto the 6 regions of the new sitemap:
// banda-neira -> spice-islands, komodo-national-park -> komodo, wayag -> raja-ampat, mentawai/west-sumatra -> mentawai-islands.
const U = "https://boatique-charters.com/wp-content/uploads/";

export type Region = "raja-ampat" | "komodo" | "spice-islands" | "triton-bay" | "cenderawasih-bay" | "mentawai-islands";
export type CollectionSlug = "explorer" | "premium" | "legend";
export type Tag = "Diving" | "Island hopping" | "Honeymoon" | "Surfing";

export type Yacht = {
  slug: string;
  name: string;
  collection: CollectionSlug | null;
  length: number; // metres
  cabins: string | null;
  guests: number;
  crew: number | null;
  charterFrom: number | null; // USD / night, whole yacht
  cabinFrom: number | null; // USD / night, per cabin on shared trips
  img: string;
  regions: Region[];
  otherAreas: string[];
  tags: Tag[];
  openTrip: boolean; // shared cabin departures
  privateCharter: boolean;
};

const D: Tag = "Diving", I: Tag = "Island hopping", H: Tag = "Honeymoon", S: Tag = "Surfing";
const y = (
  slug: string, name: string, collection: CollectionSlug | null,
  [length, cabins, guests, crew]: [number, string | null, number, number | null],
  [charterFrom, cabinFrom]: [number | null, number | null],
  img: string, regions: Region[], otherAreas: string[], tags: Tag[],
  mode: "charter" | "open" | "both" = "charter",
): Yacht => ({
  slug, name, collection, length, cabins, guests, crew, charterFrom, cabinFrom, img: U + img, regions, otherAreas, tags,
  openTrip: mode !== "charter", privateCharter: mode !== "open",
});

export const YACHTS: Yacht[] = [
  // Explorer
  y("anne-bonny", "Anne Bonny", "explorer", [30, "3", 8, 10], [4450, null], "2023/10/Anne-Bonny-Sails.webp", ["spice-islands", "komodo", "raja-ampat", "triton-bay"], ["Gili Islands", "Lombok"], [D, H, I]),
  y("calico-jack", "Calico Jack", "explorer", [30, "5", 10, 10], [null, 3200], "2023/10/Calico-Jack-Sails.jpg", ["spice-islands", "cenderawasih-bay", "komodo", "raja-ampat", "triton-bay"], [], [D], "open"),
  y("samara-i", "Samara I", "explorer", [27, "5", 12, 6], [4600, 1690], "2025/12/Samara-Thumb.jpg", ["komodo", "raja-ampat"], ["Alor"], [D, H, I], "both"),
  y("jakare", "Jakare", "explorer", [30, "5", 12, 10], [4900, null], "2025/12/Jakare-thumb.jpg", ["spice-islands", "komodo", "raja-ampat", "triton-bay"], ["Alor"], [D, I]),
  y("majik", "Majik", "explorer", [42, "4", 8, 13], [5700, null], "2025/12/Majik-Thumbnail.jpg", ["spice-islands", "komodo", "raja-ampat"], ["Alor"], [D, I]),
  y("oracle", "Oracle", "explorer", [35, "3", 6, 10], [5950, null], "2025/07/a-kbtd-i-i-1549-x-1536.webp", ["komodo", "raja-ampat"], [], []),
  y("carpediem", "Carpe Diem", "explorer", [34, "4", 8, 10], [3550, null], "2024/02/Carpe-Diem-Toys-Thumbnail.jpg", [], ["Bali", "Gili Islands", "Lombok"], [I]),
  y("vedanta", "Vedanta", "explorer", [12.5, null, 12, 3], [2300, null], "2025/07/dji-20240803144106-0105-d-enhanced-nr-3-1920-x-2050.webp", [], ["Bali", "Gili Islands", "Lombok"], [I]),
  y("ombak-putih", "Ombak Putih", "explorer", [42, "12", 24, 14], [null, 5200], "2025/12/Ombak-Putih-Thumbnail-scaled.jpg", [], [], [D, I], "open"),
  y("shakti", "Shakti", "explorer", [32, "6", 10, 8], [null, null], "2024/02/Shakti-Main.jpg", ["raja-ampat"], [], []),
  // Premium
  y("fenides-liveaboard", "Fenides", "premium", [41, "5", 11, 11], [8580, 815], "2024/02/RajaAmpat_TomParkPhotography-32_result-scaled.webp", ["spice-islands", "komodo", "raja-ampat"], ["Alor"], [D], "both"),
  y("samsara-samudra", "Samsara Samudra", "premium", [42, "6", 12, 16], [9950, null], "2025/07/samsuraexterior-4-1500-x-844.webp", ["spice-islands", "komodo", "raja-ampat"], [], [H, I]),
  y("tabula-rasa", "Tabula Rasa", "premium", [22.8, "4", 8, null], [10000, null], "2025/12/Tabula-Rasa-Thumbnail.png", [], [], []),
  y("zenscubaspa", "Zen Scuba Spa", "premium", [53, "9", 20, 18], [11000, 6788], "2025/12/Scubaspa-Zen-Yacht.jpg", ["cenderawasih-bay", "raja-ampat", "triton-bay"], [], [D, H, I], "both"),
  y("celestia", "Celestia", "premium", [45, "7", 14, 17], [11500, null], "2024/02/BOAT-WITH-MODEL_CELESTIA-170-scaled.jpg", ["spice-islands", "komodo", "raja-ampat"], ["Alor"], [H, I]),
  y("si-datu-bua", "Si Datu Bua", "premium", [40, "3", 6, 12], [12000, null], "2024/02/SiDatuBua_024.webp", ["cenderawasih-bay", "komodo", "raja-ampat"], ["Alor"], [D, H, I]),
  y("siloina-one", "Siloina One", "premium", [40, "6", 13, 12], [null, 500], "2025/04/Siloina-1.jpg", ["mentawai-islands"], [], [S], "open"),
  y("siloina-two", "Siloina Two", "premium", [40, "6", 14, 12], [null, 500], "2025/12/Siloina-Two.jpg", ["mentawai-islands"], [], [S], "open"),
  // Legend
  y("mutiara-laut", "Mutiara Laut", "legend", [46, "7", 14, 14], [13500, null], "2024/02/Boatique-Charters-Mutiara-Laut-1.jpg", ["spice-islands", "komodo", "raja-ampat"], [], [H, I]),
  y("sanctuary", "Sanctuary", "legend", [47, "9", 18, 14], [13500, null], "2025/07/dji-20240727171744-0051-d-2.webp", ["komodo", "raja-ampat", "triton-bay"], [], [H, I]),
  y("alila-purnama", "Alila Purnama", "legend", [46, "5", 10, 16], [15000, null], "2025/07/alila-20-purnama-20-20-exterior-2004-3-1920-x-1280.webp", ["spice-islands", "komodo", "raja-ampat"], [], [D, H, I]),
  y("amandira", "Amandira", "legend", [52, "3–5", 10, 14], [15900, null], "2025/12/Amandira-Thumbnail.jpg", ["komodo", "raja-ampat"], [], []),
  y("vela", "Vela", "legend", [50, "6", 12, 18], [16000, null], "2025/07/Vela-Yacht-Thumbsnail.jpg", ["spice-islands", "komodo", "raja-ampat"], [], [D, H, I]),
  y("prana", "Prana", "legend", [55, "9", 18, 21], [18000, null], "2025/12/Prana-Thumbnail.jpg", ["spice-islands", "komodo", "raja-ampat"], [], [D, H, I]),
  y("dunia-baru", "Dunia Baru", "legend", [51, "7", 14, 18], [20000, null], "2025/12/Dunia-Baru-Thumbnail.jpg", ["komodo", "raja-ampat"], [], [D, H, I]),
  y("lamima", "Lamima", "legend", [65, "7", 14, 20], [25000, null], "2025/07/Raja-Ampat-22.jpg", ["spice-islands", "cenderawasih-bay", "komodo", "raja-ampat", "triton-bay"], ["Alor"], []),
  y("kudanil-explorer", "Kudanil Explorer", "legend", [50, "8", 16, 21], [25530, null], "2025/12/Kudanil-Explorer-Boatique-Charters.jpg", ["spice-islands", "komodo", "mentawai-islands", "raja-ampat"], [], [D, H, I, S]),
  y("silolona", "Silolona", "legend", [50, "5", 12, 16], [null, 5500], "2024/02/Silolona-under-sail.webp", ["spice-islands", "komodo", "raja-ampat"], [], [D, H, I], "open"),
  // Not yet assigned to a collection on the live site
  y("aliikai", "Aliikai", null, [47, "7", 15, 14], [9900, 690], "2025/07/bp-2-min.webp", ["komodo", "raja-ampat"], ["Alor"], [H, I], "both"),
  y("jelajahi-laut", "Jelajahi Laut", null, [32, "6", 10, 12], [4900, 2500], "2026/01/JL_drone_2000.jpg-1.webp", ["spice-islands", "komodo", "raja-ampat"], ["Alor"], [D, H, I], "both"),
  y("rebel", "Rebel", null, [31, "5", 10, 10], [12000, 2500], "2025/07/RBL_Bow-lounge-01-scaled.webp", ["spice-islands", "komodo", "raja-ampat"], [], [D, I, S]),
  y("rascal", "Rascal", null, [30, "5", 10, 11], [12000, 2500], "2025/07/rascal-voyages-exterior-7.jpg", ["spice-islands", "komodo", "raja-ampat"], [], [D, I], "both"),
];

export const REGION_NAMES: Record<Region, string> = {
  "raja-ampat": "Raja Ampat", komodo: "Komodo", "spice-islands": "Spice Islands",
  "triton-bay": "Triton Bay", "cenderawasih-bay": "Cenderawasih Bay", "mentawai-islands": "Mentawai Islands",
};
export const REGIONS = Object.keys(REGION_NAMES) as Region[];

export const COLLECTIONS: Record<CollectionSlug, {
  name: string; from: number; tagline: string; heading: string; body: string[]; hero: string; tags: string[];
}> = {
  explorer: {
    name: "Explorer Collection", from: 4000, hero: U + "2026/04/Raja-Ampat_Anne-Bonny-_sails-scaled.jpg",
    tagline: "Access-first charters designed for exploration, flexibility, and freedom at sea.",
    heading: "Built for exploration, not excess.",
    body: [
      "The Explorer Collection is designed for those who prioritise access, reaching Indonesia’s most remote regions with the flexibility to shape each day around the conditions, the crew, and the moment. These yachts offer a more relaxed onboard experience, while still delivering the essentials: capable crews, thoughtful layouts, and the freedom to explore without constraint.",
      "Well suited to smaller groups, dive-led journeys, and first-time charters, this collection offers a considered entry point into private yacht travel, without compromising on where you can go.",
    ],
    tags: ["Small groups", "First charters", "Expeditions"],
  },
  premium: {
    name: "Premium Collection", from: 8000, hero: U + "2024/02/SiDatuBua_024.webp",
    tagline: "Elevated private charters, designed for how you travel.",
    heading: "A refined balance of comfort and exploration.",
    body: [
      "The Premium Collection is designed for those who want more, more space, more considered design, and a higher level of service, without moving into full superyacht scale and pricing. These yachts strike a natural balance between comfort and capability, making them well suited to families, groups, and longer journeys across Indonesia.",
      "Each vessel in this collection has been selected for its consistency on the water, combining thoughtful interiors, experienced crews, and the flexibility to explore both iconic regions and more remote routes with ease.",
    ],
    tags: ["Families", "Mixed groups", "Dive & cruise"],
  },
  legend: {
    name: "Legend Collection", from: 14000, hero: U + "2025/07/KC-Vela-WEB-R5M_0154-scaled-1.jpg",
    tagline: "Indonesia’s highest standard of private yacht charter, defined by space, service, and complete control over your experience.",
    heading: "The highest standard of private yacht charter in Indonesia.",
    body: [
      "The Legend Collection represents the most refined way to explore Indonesia by sea, where space, service, and operational capability come together without compromise. These are charter yachts designed for those who expect more: more privacy, more control, and a level of onboard experience that extends far beyond the vessel itself.",
      "Whether you’re planning a multi-generational journey, a milestone celebration, or a fully tailored expedition, each yacht in this collection has been selected for its ability to deliver consistently, across crew, design, and execution.",
    ],
    tags: ["Large groups", "Milestones", "Full privacy"],
  },
};
export const COLLECTION_SLUGS = Object.keys(COLLECTIONS) as CollectionSlug[];

export const yachtBySlug = (s: string) => YACHTS.find((x) => x.slug === s);

// Card images are portrait thumbnails (~560px) for many yachts; full-bleed heroes need the larger exterior shots from each live yacht page.
const HERO: Record<string, string> = {
  carpediem: "2024/03/Photo-26-08-2017-07-05-28-2.jpg",
  shakti: "2024/02/Shakti-Vessel.webp",
  vela: "2025/07/INSTA-EONCOPYRIGHT-DJI_0488.jpg",
  amandira: "2025/07/amandira-east-indonesian-archipelago-the-ship-04.webp",
  "dunia-baru": "2025/03/DB-Exterior-Hero1-scaled.webp",
  majik: "2025/07/majik-20-cruise-20-1-3-1920-x-1280.webp",
  prana: "2025/07/Prana-by-Atzaro-Yacht-1.webp",
  "samara-i": "2025/07/photo-17-04-21-17-44-51.webp",
  zenscubaspa: "2024/02/ZEN-Scubaspa-Yacht.jpg",
  "siloina-two": "2025/04/Siloina-Two.jpg",
  "tabula-rasa": "2025/12/Tabula-Rasa-Hero-Image.webp",
  jakare: "2024/04/DSC4400-1-scaled.jpg",
  vedanta: "2025/07/vedanta-1920-x-1280.webp",
};
export const heroOf = (y: Yacht) => (HERO[y.slug] ? U + HERO[y.slug] : y.img);
export const yachtsIn = (r: Region) => YACHTS.filter((x) => x.regions.includes(r));
/** Lowest nightly figure we can quote; whole-yacht rate wins over per-cabin. */
export const fromPrice = (x: Yacht) => x.charterFrom ?? x.cabinFrom ?? null;
export const specLine = (x: Yacht) =>
  [`${x.length}m`, x.cabins && `${x.cabins} cabins`, `${x.guests} guests`, x.crew && `${x.crew} crew`].filter(Boolean).join(" · ");
export const priceLine = (x: Yacht) =>
  x.charterFrom ? `Charter from $${x.charterFrom.toLocaleString("en-US")} / night`
  : x.cabinFrom ? `Cabin from $${x.cabinFrom.toLocaleString("en-US")} / night`
  : "Rate on request";

export const SORTS = { featured: "Recommended", "price-asc": "Price: low to high", "price-desc": "Price: high to low", guests: "Most guests" } as const;
export type Sort = keyof typeof SORTS;

export function filterYachts(list: Yacht[], f: { collection: string; destination: string; guests: number }) {
  return list.filter((y) =>
    (f.collection === "all" || y.collection === f.collection) &&
    (f.destination === "all" || y.regions.includes(f.destination as Region)) &&
    y.guests >= f.guests);
}

export function sortYachts(list: Yacht[], sort: Sort) {
  const p = (y: Yacht) => fromPrice(y) ?? Infinity; // "rate on request" sinks to the end either way
  if (sort === "price-asc") return [...list].sort((a, b) => p(a) - p(b));
  if (sort === "price-desc") return [...list].sort((a, b) => (fromPrice(b) ?? -1) - (fromPrice(a) ?? -1));
  if (sort === "guests") return [...list].sort((a, b) => b.guests - a.guests);
  return list;
}
