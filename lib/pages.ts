// Copy for the information pages, condensed from the live site (about-us, faqs, private-client,
// diving-in-indonesia, indonesia-yacht-charter, mentawai-surf-charters, terms).
import { IMG } from "./content";
import type { Faq } from "./destinations";
import type { Region, Yacht } from "./yachts";

const U = "https://boatique-charters.com/wp-content/uploads/";

export const ABOUT = {
  story: [
    "Boatique Charters was founded by the crew behind the liveaboards Calico Jack and Anne Bonny.",
    "The journey began in 2014 with Calico Jack, a handcrafted vessel known for safe professionalism and a relaxed, family-style approach. Anne Bonny followed as a boutique liveaboard for private retreats, honeymoons and gatherings of family and friends.",
    "Boatique Charters grew from there into a curated network of yachts and itineraries, built on more than 20 years of experience in Indonesia’s liveaboard industry.",
  ],
  network: [
    "Today Boatique is a gateway to Indonesia through a trusted partner network of more than 30 professionally managed yachts — from diving in Raja Ampat to culture in Flores and Komodo.",
  ],
  vision: [
    "Next comes Mary Read, a vessel for research and film expeditions as well as upmarket surfing and diving trips. Because every charter should be more than just a voyage.",
  ],
};

export const FAQ_GROUPS: { title: string; items: Faq[] }[] = [
  {
    title: "General information",
    items: [
      { q: "What is Boatique Charters?", a: "An Indonesia yacht charter specialist offering private, bespoke liveaboard trips across Raja Ampat, Komodo, Triton Bay, the Spice Islands, Cenderawasih Bay and beyond. Every trip is tailored to the guest." },
      { q: "Where can I go?", a: "A private charter can go almost anywhere in the archipelago. Popular regions are Raja Ampat (biodiversity, mantas), Komodo (dragons, pink beaches, drift diving), Triton Bay (whale sharks, limestone cliffs), Cenderawasih Bay (whale sharks) and the Spice Islands (forts, reefs, culture). Custom routes to remote areas are available on request." },
      { q: "How do I book?", a: "Browse yachts, destinations and sample itineraries; send us your dates, region, group size and interests; receive tailored yacht options from our team; confirm, and we handle the rest." },
      { q: "What is included in the charter price?", a: "It varies by yacht, region and season. Generally: the private yacht and full crew, en-suite cabins, all meals and non-alcoholic drinks, diving, snorkelling and water-sports equipment (subject to the yacht), guided excursions, national park permits (unless stated) and transfers to and from the yacht." },
      { q: "What is not included?", a: "International and domestic flights, premium alcohol, personal expenses and spa treatments, additional specialist guides, and crew gratuities — optional, typically 5–10% of the charter fee." },
      { q: "Do I need to pay a deposit?", a: "Yes. A deposit secures the charter (standard 30%), with the balance typically due 60 days before departure." },
    ],
  },
  {
    title: "Yachts & services",
    items: [
      { q: "What types of yachts do you offer?", a: "Traditional handcrafted Phinisi, luxury liveaboards with spa and fine dining, dive-focused yachts with onboard dive centres, and long-range expedition yachts." },
      { q: "Is a crew included?", a: "Yes — a full professional crew with captain, private chef, dive guides and hospitality staff. Some yachts also carry spa therapists, marine biologists or naturalist guides." },
      { q: "Can you cater to dietary needs?", a: "Yes. Chefs accommodate vegetarian, vegan, gluten-free, kosher, halal and other preferences when told in advance." },
    ],
  },
  {
    title: "Activities & experiences",
    items: [
      { q: "What can we do during a charter?", a: "Diving and snorkelling, kayaking and paddleboarding through lagoons and mangroves, hiking, village visits, photography, beach picnics, onboard massages and dinner under the stars — the plan is shaped around you." },
      { q: "Can I dive on my charter?", a: "Yes. Many yachts have dive centres with compressors, Nitrox and expert guides. Certified divers can dive daily, beginners can take a PADI course on selected yachts, and non-divers can snorkel shallow reefs." },
    ],
  },
  {
    title: "Travel & practical information",
    items: [
      { q: "When is the best time to charter?", a: "Raja Ampat and Triton Bay are best from October to April, Komodo from April to November, the Spice Islands in October–November and April, and Cenderawasih Bay from July to September." },
      { q: "Do I need a visa?", a: "Most travellers receive a 30-day Visa on Arrival, extendable by another 30 days." },
      { q: "Is there internet on board?", a: "Many yachts carry Starlink or satellite Wi-Fi, but connectivity is limited in remote areas such as Raja Ampat and Triton Bay." },
      { q: "What happens in bad weather?", a: "Captains monitor conditions closely and adjust the itinerary to keep every anchorage safe and comfortable." },
      { q: "What should I pack?", a: "Lightweight clothing and swimwear, reef-safe sunscreen and sunglasses, a light rain jacket, sandals and trekking shoes, optional personal dive gear, and dry bags for electronics." },
    ],
  },
];

export const ADVISORS = {
  lede: "For over two decades we have operated in Indonesia’s most remote cruising regions, offering locally managed private charters through one point of contact.",
  complex: [
    "Indonesia spans more than 17,000 islands across three time zones. Permits vary by marine park, routing shifts with the seasons, inter-island transfers need coordination, and weather dictates safe anchorages.",
    "Delivering it well takes expertise, relationships and daily presence in-country.",
  ],
  role: [
    "Boatique is a locally embedded charter specialist coordinating people, permits, vessels and logistics — working directly with owners, captains, crews and regional authorities.",
  ],
  benefits: ["One point of contact", "Real-time operational insight", "Structured communication", "Discreet, white-label execution"],
  steps: [
    ["You share the brief", "Guest profile, timing, preferences and budget."],
    ["We curate and advise", "Yacht options, seasonal guidance and routing."],
    ["We manage logistics", "Permits, park access, crew, transfers, provisioning, diving and guest care."],
    ["You keep the relationship", "Discreet back-end support with white-label options."],
  ],
  why: [
    "20+ years operating in Indonesia",
    "One point of contact across 30+ yachts",
    "Marine park and seasonal expertise",
    "White-label flexibility",
    "Multi-vessel event capability",
    "Indonesia-based logistics team",
  ],
  partners: "Luxury travel designers, UHNW lifestyle concierges, private client offices, family offices and expedition-focused advisors across the US, UK, Europe and the Middle East.",
  multi: "For corporate retreats, incentive travel and multi-family trips, we coordinate several yachts under one plan — aligned routing, guest transfers and unified communication.",
};

export const TERMS: string[] = [
  "These terms cover use of this website and bookings arranged by Boatique Charters. Enquiring, paying a deposit or confirming a booking means you accept them.",
  "## Our role",
  "Boatique is a charter specialist, booking intermediary and advisor. Where it is not the vessel operator, the contract is between the guest and the owner or provider. Where Boatique owns or operates a vessel, this is stated at booking.",
  "## Booking requests and confirmation",
  "Bookings depend on availability and are confirmed only in writing by Boatique. Please do not book connected travel before written confirmation. We may request passports, guest names, dietary needs, dive certifications, insurance and medical details, and travel information.",
  "## Quotes and pricing",
  "Quotes depend on availability at confirmation and are in the quoted currency. They may exclude park and harbour fees, fuel surcharges, alcohol, gratuities, equipment rental, specialist activities, flights, hotels and visas. Inclusions are set out in each proposal or invoice.",
  "## Deposits and payment",
  "A deposit — standard 30% of the total — secures the booking. The balance is typically due 60 days before departure; bookings made within 60 days may require full payment at confirmation.",
  "## Payment methods",
  "Bank transfer, card or other approved methods. Transfer, currency, gateway and card fees are borne by the guest.",
  "## Provider terms",
  "Each vessel or provider has its own booking, payment, amendment and cancellation terms. Where they conflict with these terms, the charter-specific provider terms govern the trip unless local law requires otherwise.",
  "## Changes by the guest",
  "Changes must be made in writing and are subject to availability and provider approval; extra costs may apply. Late changes may be treated as a cancellation and rebooking.",
  "## Cancellation by the guest",
  "Cancellations must be in writing. Deposits are non-refundable once confirmed. Cancellations 60 days or less before departure may incur up to 100% of the booking value. Refunds may be reduced by unrecoverable third-party costs.",
  "## Changes or cancellation by the provider",
  "Charters are subject to weather, sea conditions, regulation, technical issues and safety. Routes, timings and activities may change for safety, operational, environmental or legal reasons. If a provider cancels, we will help arrange an alternative vessel, new dates, credit or refund.",
  "## Force majeure",
  "Neither party is liable for events beyond reasonable control, including severe weather, natural disasters, pandemics, unrest, port closures, government restrictions or third-party transport failures.",
  "## Guest responsibilities",
  "Guests must hold valid travel documents, meet health and entry requirements, arrive on time, follow safety rules, hold any required dive certification and disclose medical, mobility, allergy or dietary needs in advance.",
  "## Insurance",
  "Comprehensive travel insurance is strongly recommended and may be mandatory for some charters and dive itineraries, covering cancellation, medical treatment, evacuation, diving and baggage.",
  "## Diving and activities",
  "Diving, snorkelling, water sports, trekking and tender trips are at the guest’s own risk and subject to conditions, briefings, certification and the judgement of the captain or dive team.",
  "## Liability",
  "Where Boatique acts as an intermediary it is not liable for third-party providers. Where Boatique is liable for its own booking or advisory services, liability is capped at the commission or fee it received on that booking, except where the law forbids the limit.",
  "## Complaints",
  "Please raise issues promptly with the captain or provider during the charter, and notify Boatique in writing soon afterwards if unresolved.",
  "## Governing law",
  "These terms are governed by the law of the Boatique contracting entity named on the invoice or confirmation, unless mandatory consumer law applies.",
  "## Contact",
  "Questions about these terms: WhatsApp +62 823 4008 5519, or use the enquiry form below.",
];

export type Experience = {
  slug: string; title: string; metaTitle: string; hero: string; lede: string;
  intro: { h: string; doc: string[] };
  sections: { h: string; doc: string[]; img?: string }[];
  regions: Region[];
  yachtFilter: (y: Yacht) => boolean;
  yachtsHeading: string;
  faqs?: Faq[];
};

export const EXPERIENCE_PAGES: Experience[] = [
  {
    slug: "indonesia-yacht-charter", title: "Private yacht charter", metaTitle: "Private Yacht Charter Indonesia | How to Plan Your Charter",
    hero: IMG.roof,
    lede: "Everything you need to plan a private voyage through one of the most extraordinary archipelagos on earth.",
    intro: {
      h: "Over 17,000 islands, three time zones, and waters you can only reach by sea.",
      doc: [
        "A private charter turns Indonesia’s remote reefs, ancient cultures and island cliffs into a single, unhurried journey. Most charters are built around traditional Phinisi yachts — handcrafted by the Bugis of Sulawesi — with open-air lounges, dive decks and attentive crews.",
        "Liveaboard life ranges from diving and expedition routes to slow luxury, surfing, wellness and family trips.",
      ],
    },
    sections: [
      {
        h: "What’s included on board.", img: IMG.roof,
        doc: [
          "- Private yacht with full crew — captain, chef, stewards, guides",
          "- All meals, snacks, coffee, tea and soft drinks",
          "- Transfers from the nearest airport or hotel",
          "- Snorkel gear, kayaks and paddleboards",
          "- Up to 3–4 dives a day on dive itineraries",
          "- En-suite cabin with air conditioning and daily housekeeping",
          "Not included: flights and visas, alcohol (arranged in advance), park fees and fuel surcharges, and gratuities.",
        ],
      },
      {
        h: "How itineraries work.",
        doc: [
          "Routes depend on destination, season and pace. Komodo and Raja Ampat have established highlights; the Banda Sea and Triton Bay are more exploratory. We tailor every route and leave room to improvise on board.",
          "Most charters run 5 to 12 days, embarking from Sorong (Raja Ampat), Labuan Bajo (Komodo) or Ambon (Banda Sea).",
        ],
      },
      {
        h: "What it costs.",
        doc: [
          "Rates cover the whole yacht, not per person:",
          "| Collection | Typical nightly rate |",
          "| Explorer | $4,000 – 8,000 USD |",
          "| Premium | $8,000 – 14,000 USD |",
          "| Legend | $14,000+ USD |",
          "A yacht at $10,000 a night shared by ten guests works out at about $1,000 per person per day.",
        ],
      },
    ],
    regions: ["raja-ampat", "komodo", "spice-islands"],
    yachtFilter: (y) => y.privateCharter && !!y.charterFrom,
    yachtsHeading: "Yachts available for private charter.",
    faqs: [
      { q: "Do I need a visa?", a: "Most nationalities receive a 30-day visa on arrival. No vaccinations are required, but check current recommendations." },
      { q: "How do I get to my yacht?", a: "Most routes need a domestic flight from Bali or Jakarta to Sorong (SOQ), Labuan Bajo (LBJ) or Ambon (AMQ). We arrange routing, suggested hotels and pickup — and recommend arriving a day early." },
    ],
  },
  {
    slug: "diving-in-indonesia", title: "Diving in Indonesia", metaTitle: "Diving in Indonesia | Luxury Dive Liveaboards & PADI Courses",
    hero: IMG.shrimp,
    lede: "Explore the world’s richest underwater realm with Boatique Charters.",
    intro: {
      h: "Welcome to the heart of the Coral Triangle.",
      doc: [
        "Indonesia sits at the centre of global marine biodiversity. Our dive charters span Raja Ampat, the Banda Sea, Komodo and beyond aboard yachts with dedicated dive decks, tenders, compressors and Nitrox.",
      ],
    },
    sections: [
      {
        h: "Why dive Indonesia.", img: U + "2023/10/Raja-Ampat_Diving.jpg",
        doc: [
          "- More than 2,000 reef fish species and 600 coral species",
          "- Warm water averaging 28°C, visibility often above 25 metres",
          "- Calm lagoons for beginners, drift dives for experts",
          "- Thousands of islands and sites still rarely dived",
        ],
      },
      {
        h: "Learn to dive.",
        doc: [
          "Calico Jack and Anne Bonny run PADI courses in calm, clear water:",
          "- Discover Scuba Diving — no certification needed",
          "- Open Water Diver",
          "- Advanced Open Water",
          "- Enriched Air (Nitrox)",
        ],
      },
    ],
    regions: ["raja-ampat", "komodo", "triton-bay", "cenderawasih-bay"],
    yachtFilter: (y) => y.tags.includes("Diving"),
    yachtsHeading: "Dive-equipped yachts.",
    faqs: [
      { q: "Where is the best diving in Indonesia?", a: "It depends on the diver: Raja Ampat for biodiversity and coral health, Komodo for drift dives and mantas, the Banda Sea for expedition diving and hammerheads." },
      { q: "When is the best time to dive?", a: "Raja Ampat is generally best October to April, Komodo April to November. The Banda Sea is seasonal and best in the transition windows." },
      { q: "Do I need advanced certification?", a: "Not always. Some routes — parts of Komodo, Alor and the Banda Sea — have strong currents and deeper sites better suited to Advanced Open Water divers." },
      { q: "Why dive from a liveaboard?", a: "Liveaboards reach remote, uncrowded reefs and multi-destination routes that are hard to access from land, with sunrise dives and flexible routing." },
    ],
  },
];

export const expBySlug = (s: string) => EXPERIENCE_PAGES.find((e) => e.slug === s);
