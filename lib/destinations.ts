// Destination page copy, migrated from the live site (raja-ampat from the supplied HTML export,
// the other five condensed from the live pages). Doc lines: "## h", "- item", "| a | b |", else paragraph.
import { IMG } from "./content";
import type { Region } from "./yachts";

const U = "https://boatique-charters.com/wp-content/uploads/";

export type Feature = { h: string; doc: string[]; img?: string; alt?: string };
export type Faq = { q: string; a: string };
export type DestPage = {
  slug: Region;
  metaTitle: string;
  metaDescription: string;
  name: string;
  tagline: string;
  hero: string;
  season: string;
  gateway?: string;
  bestFor: string;
  intro: { h: string; doc: string[] };
  features: Feature[];
  seasons?: string[]; // table rows, first row = header
  video?: { id: string; title: string; poster?: string }; // the YouTube film embedded on the live page; poster overrides YouTube's thumbnail
  faqs: Faq[];
};

export const DEST_PAGES: DestPage[] = [
  {
    slug: "raja-ampat",
    video: { id: "7Ntg2iv08hw", title: "Explore Raja Ampat onboard Anne Bonny" },
    metaTitle: "Raja Ampat Yacht Charter | Private Liveaboards in West Papua",
    metaDescription: "Charter a private yacht in Raja Ampat, Indonesia’s most celebrated marine sanctuary. Explore remote islands, pristine reefs & hidden anchorages on a fully crewed luxury expedition.",
    name: "Raja Ampat", tagline: "The last paradise on earth.", hero: IMG.raja,
    season: "Oct – Apr", gateway: "Sorong (SOQ)", bestFor: "Diving · remote reefs · karst lagoons",
    intro: {
      h: "Discover the edge of the map, where nature still writes the rules.",
      doc: [
        "Off the northwest coast of West Papua, Raja Ampat is a remote archipelago of more than 1,500 islands — an untouched frontier where jungle-draped karsts rise from turquoise seas, and some of the richest marine biodiversity on Earth thrives just below the surface.",
        "Named after a local legend of four ancient kings, the region’s main islands, Waigeo, Misool, Salawati, and Batanta, form the heart of a territory that remains largely inaccessible without the freedom of a private yacht.",
        "With Boatique Charters, you’ll explore Raja Ampat as few ever do: at sea, on your own terms, guided by those who know these waters best. No fixed routes. Just rare access to one of the last wild places on Earth.",
      ],
    },
    features: [
      {
        h: "Unrivalled marine biodiversity.", img: U + "2023/10/Diving-in-Raja-Ampat.jpg", alt: "Divers over a coral reef in Raja Ampat",
        doc: [
          "It is estimated that 75% of the world’s coral species can be found in Raja Ampat. The reefs are home to 540 types of coral, over 1,000 species of reef fish and 700 species of mollusks — from manta rays and pygmy seahorses to whale sharks and the elusive wobbegong.",
          "The wonders aren’t only below the waves. Its rainforests hold rare wildlife:",
          "- Cendrawasih (Birds of Paradise), known for their plumage and mating dances",
          "- Waigeo cuscus, a spotted marsupial found only in Raja Ampat",
          "- Sea eagles, ospreys and hornbills above the islands",
        ],
      },
      {
        h: "World-class diving & snorkelling.", img: U + "2023/10/Raja-Ampat_Diving.jpg", alt: "Diver in a reef cave in Raja Ampat",
        doc: [
          "Raja Ampat is known as one of the best diving destinations in the world. Some must-visit sites:",
          "- Cape Kri — known for its record-breaking marine biodiversity",
          "- Misool — soft coral gardens and manta rays",
          "- Kabui Passage — an underwater canyon explored by Alfred Russel Wallace",
          "- Arborek Island & Sawandarek Jetty — vibrant shallow reefs for snorkelling",
        ],
      },
      {
        h: "Why a yacht is the way to see it.", img: U + "2025/07/INSTA-EONCOPYRIGHT-DJI_0488.jpg", alt: "Sailing yacht anchored in a Raja Ampat bay",
        doc: [
          "With thousands of islands scattered across the Coral Triangle, many of Raja Ampat’s best reefs, lagoons and limestone peaks are only accessible by boat.",
          "A private charter gives you total freedom: sail between hidden bays, dive untouched coral gardens and anchor beneath towering karsts at sunset — adventure, comfort and raw natural beauty from your own deck.",
        ],
      },
      {
        h: "When to go.", img: U + "2025/09/Raja-Ampat-Girl-on-Pier-Anne-Bonny-.jpg", alt: "Guest on a wooden pier in Raja Ampat",
        doc: [
          "Raja Ampat is a year-round destination, but October to April is the prime season — especially for divers and yacht charters. Seas are calmer, visibility can reach 30+ metres, and manta rays, reef sharks and large pelagics gather at cleaning stations.",
        ],
      },
    ],
    seasons: [
      "| Months | Conditions | Highlights |",
      "| October – November | Start of the dry season | Calm seas, excellent visibility |",
      "| December – February | Peak diving season | Manta rays, reef sharks, clear skies |",
      "| March – April | Late dry season | Fewer boats, warm water, great visibility |",
      "| May – September | Rainier months | Quieter travel, limited yacht access in some areas |",
    ],
    faqs: [
      { q: "Where is Raja Ampat located?", a: "An archipelago in West Papua, Indonesia, off the northwest tip of the Bird’s Head Peninsula. It consists of over 1,500 islands, including the four main islands of Waigeo, Batanta, Salawati and Misool." },
      { q: "What marine life can I see?", a: "Over 1,400 species of fish and 75% of the world’s coral species. Expect reef and oceanic manta rays, wobbegong, reef and whale sharks, green and hawksbill turtles, pygmy seahorses, nudibranchs, cuttlefish, octopus and dolphins." },
      { q: "Which islands are the most beautiful?", a: "Wayag for its limestone karsts and panoramic views; Misool for hidden lagoons, beaches and ancient rock paintings; Piaynemo for Raja Ampat’s most iconic viewpoints; Arborek for traditional Papuan villages and snorkelling." },
      { q: "Do I need a permit?", a: "Yes. Visitors need the Raja Ampat Marine Park Entry Permit (around IDR 700,000) and the separate Visitor Entry Ticket (IDR 300,000). Boatique Charters handles all fees and permits for you." },
      { q: "Can I snorkel if I don’t dive?", a: "Absolutely. Raja Ampat is one of the best snorkelling destinations in the world, with shallow reefs at sites like Arborek Jetty and Sawandarek." },
      { q: "Is it suitable for families and non-divers?", a: "Yes — snorkelling, wildlife spotting, cultural visits, kayaking and island hopping. Many private charter yachts cater to all types of travellers." },
    ],
  },
  {
    slug: "komodo",
    video: { id: "HBX3LdIJ9hc", title: "Exploring Komodo National Park with Boatique Charters" },
    metaTitle: "Komodo Yacht Charter | Private Luxury in Komodo National Park",
    metaDescription: "Private yacht charters through Komodo National Park — dragons, pink beaches, manta rays and drift diving, planned by Indonesia charter specialists.",
    name: "Komodo", tagline: "The land of dragons.", hero: IMG.padar,
    season: "Apr – Nov", gateway: "Labuan Bajo (LBJ)", bestFor: "Wildlife · landscapes · drift diving",
    intro: {
      h: "A UNESCO World Heritage Site, best seen from the water.",
      doc: [
        "Komodo National Park brings together prehistoric dragons, rose-tinted beaches and some of Indonesia’s most dynamic reefs. With no airports inside the park, a yacht is the natural way to move between its islands, ridgelines and anchorages.",
        "It suits divers, adventurers and travellers who want a week of wild landscapes without giving up comfort on board.",
      ],
    },
    features: [
      {
        h: "Encounter the Komodo dragon.", img: IMG.padar, alt: "Padar Island ridgeline at sunset",
        doc: ["Komodo and Rinca are the places to see dragons in the wild, on guided treks. Adults can reach around 3 metres and over 150 kg."],
      },
      {
        h: "Pink Beach.", img: IMG.merah, alt: "Pink Beach, Komodo",
        doc: ["Pink Beach (Pantai Merah) is one of only a handful of pink-sand beaches in the world, its colour coming from fragments of red Foraminifera. Smaller beaches in the eastern bays share the same tint."],
      },
      {
        h: "Diving & snorkelling.", img: IMG.shrimp, alt: "Mantis shrimp on a Komodo reef",
        doc: [
          "Strong currents feed some of Indonesia’s richest reefs. Signature sites include:",
          "- Batu Bolong",
          "- Manta Point (Karang Makassar)",
          "- Castle Rock & Crystal Rock",
          "Shallow reefs throughout the park make for excellent snorkelling between dives.",
        ],
      },
    ],
    faqs: [
      { q: "When is the best time to visit Komodo?", a: "Komodo is at its best from April to November, the dry season, when seas are settled and diving conditions are reliable." },
      { q: "How do I get to Komodo?", a: "Charters embark from Labuan Bajo (LBJ) on Flores, a short domestic flight from Bali or Jakarta. We arrange routing, transfers and suggested hotels." },
      { q: "Is Komodo suitable for beginner divers?", a: "Yes, with the right operator. Komodo has strong-current sites, but also calmer reefs; good crews choose sites daily based on tide and conditions." },
    ],
  },
  {
    slug: "spice-islands",
    video: { id: "BouTo9oonzE", title: "Diving the Banda Islands aboard Calico Jack", poster: U + "2023/10/banda-Neira-Volcano-lava-flow.jpg" }, // YouTube has no HD thumbnail for this one
    metaTitle: "Spice Islands Yacht Charter | Banda Sea & Banda Neira",
    metaDescription: "Explore Banda Neira, the Banda Sea and Indonesia’s historic Spice Islands by private yacht — volcanoes, colonial forts and expedition diving.",
    name: "Spice Islands", tagline: "The forgotten islands that once changed the world.", hero: IMG.banda,
    season: "Oct – Nov · Apr", gateway: "Ambon (AMQ)", bestFor: "Expedition · history · diving",
    intro: {
      h: "Sail the Banda Sea, where the spice trade began.",
      doc: [
        "In eastern Indonesia’s Maluku Islands, between Sulawesi and New Guinea, the Banda archipelago is a remote cluster of volcanic islands, colonial forts and reefs. For two centuries its nutmeg drew the Portuguese and then the Dutch VOC across the world.",
        "Today it is reached only by sea or small aircraft — which is exactly why it rewards a yacht.",
      ],
    },
    features: [
      {
        h: "Why visit the Spice Islands.", img: IMG.banda, alt: "Yacht beneath Gunung Api, Banda Sea",
        doc: [
          "- Best for: expedition cruising, diving and history",
          "- Routes: Ambon to Banda Neira, Sorong to Ambon, Banda Sea crossings",
          "- Season: October–November and April only",
          "- Ideal length: 7–12 nights",
          "- Key stops: Banda Neira, Banda Besar, Pulau Hatta, Ambon",
        ],
      },
      {
        h: "Living spice history & volcanic landscapes.", img: IMG.lava, alt: "Lava flow on Banda Neira",
        doc: [
          "Walk nutmeg plantations, colonial forts and old harbour towns, then sail beneath Gunung Api and along black-sand shores. Village life, spice gardens and markets reflect centuries of mixed-faith communities.",
        ],
      },
      {
        h: "Diving the Banda Sea.",
        doc: [
          "Expedition diving over lava-formed reefs, with clear water, turtles and seasonal pelagics. Hammerhead encounters are possible in season but depend on route and conditions.",
        ],
      },
    ],
    faqs: [
      { q: "When is the best time for a Spice Islands charter?", a: "Late October to early November is the strongest window for calm seas and longer crossings. Late March to early April is a quieter secondary season. Book October–November 6–12 months ahead." },
      { q: "Where do Spice Islands charters start?", a: "Most depart from Ambon (AMQ). Longer expeditions link Sorong, Triton Bay and Raja Ampat with the Banda Sea, depending on season and yacht movement." },
      { q: "Is the Banda Sea suitable for beginner divers?", a: "It is expeditionary — better suited to intermediate or advanced divers. Snorkelling, hiking Gunung Api and plantation visits make it rewarding for everyone else." },
    ],
  },
  {
    slug: "triton-bay",
    video: { id: "-JAat4FCWa4", title: "Triton Bay: liveaboard and diving with Boatique Charters" },
    metaTitle: "Triton Bay Yacht Charter | Private Luxury Expeditions",
    metaDescription: "Whale sharks, soft-coral reefs and limestone lagoons off Kaimana, West Papua — private yacht charters to Indonesia’s last true dive frontier.",
    name: "Triton Bay", tagline: "Beauty without crowds. Adventure without compromise.", hero: IMG.triton,
    season: "Oct – Apr", bestFor: "Whale sharks · soft corals · remote diving",
    intro: {
      h: "Indonesia’s last true dive frontier.",
      doc: [
        "Off Kaimana in West Papua, Triton Bay lies inside the Kaimana Marine Protected Area — roughly 600,000 hectares of the Coral Triangle with 959 reef fish and 471 coral species recorded.",
        "It is remote, and that is the appeal: few boats, pristine reefs and rare marine encounters.",
      ],
    },
    features: [
      {
        h: "Whale sharks beneath the bagans.", img: IMG.triton, alt: "Triton Bay lagoon from the air",
        doc: ["Whale sharks gather around the bagans — traditional fishing platforms — giving divers and snorkellers some of the most reliable encounters in Indonesia."],
      },
      {
        h: "Macro life and soft corals.",
        doc: [
          "Pygmy seahorses, nudibranchs and dense soft-coral walls. Named sites include:",
          "- Little Komodo",
          "- Bo’s Rainbow",
          "- The Aquarium (Larry’s Heaven)",
          "- Iris Strait",
          "- Wofo Island",
        ],
      },
      {
        h: "Landscapes above the water.",
        doc: ["Limestone karsts, mangroves and lagoons — and Kiti-Kiti, a waterfall that falls straight into the ocean. Triton Bay is best reached by private yacht or liveaboard."],
      },
    ],
    faqs: [
      { q: "When is the best time to visit Triton Bay?", a: "October to April is the recommended window for calmer seas and diving." },
      { q: "How do I reach Triton Bay?", a: "By sea. Triton Bay is usually combined with Raja Ampat or the Banda Sea on itineraries of 10 nights or more." },
    ],
  },
  {
    slug: "cenderawasih-bay",
    metaTitle: "Cenderawasih Bay Yacht Charter | Private Whale Shark Expeditions",
    metaDescription: "Swim with whale sharks year-round, dive WWII wrecks and explore Indonesia’s largest marine park by private yacht.",
    name: "Cenderawasih Bay", tagline: "Sail where few ever have.", hero: IMG.cend,
    season: "Jul – Sep", gateway: "Nabire / Manokwari", bestFor: "Whale sharks · WWII wrecks",
    intro: {
      h: "Raja Ampat’s quieter neighbour, and Indonesia’s largest marine park.",
      doc: [
        "Cenderawasih Bay is one of the largest marine reserves in Southeast Asia — vast reefs and reef walls, almost no other boats, and whale sharks that stay around the bagans through much of the year.",
      ],
    },
    features: [
      {
        h: "Why visit Cenderawasih Bay.", img: IMG.cend, alt: "Cenderawasih Bay coastline",
        doc: [
          "- Swim with whale sharks around the bagans",
          "- Dive World War II wrecks",
          "- Vast reefs and dramatic reef walls",
          "- Remote and quiet anchorages",
          "- Rich wildlife and biodiversity",
        ],
      },
      {
        h: "World War II dive sites.",
        doc: [
          "Wartime wrecks have become artificial reefs at accessible depths:",
          "- Japanese cargo ships",
          "- Allied aircraft wrecks",
          "- Marine life thriving on and around the hulls",
        ],
      },
    ],
    faqs: [
      { q: "When is the best time to visit?", a: "July to September is the core season. Whale sharks are present for much of the year, most active from June to October." },
      { q: "How do I get to Cenderawasih Bay?", a: "Via domestic flights to Nabire or Manokwari. We arrange routing and transfers to the yacht." },
    ],
  },
  {
    slug: "mentawai-islands",
    metaTitle: "Mentawai Surf Charters | Luxury Liveaboard Trips Indonesia",
    metaDescription: "Luxury surf charters in the Mentawai Islands — world-class Indian Ocean swell, uncrowded breaks and onboard comfort.",
    name: "Mentawai Islands", tagline: "Indonesia’s most iconic wave playground.", hero: IMG.surf,
    season: "Apr – Oct", bestFor: "Surfing · uncrowded breaks",
    intro: {
      h: "High-end surf expeditions off West Sumatra.",
      doc: [
        "Consistent Indian Ocean swell lines up across the Mentawai chain, from Rifles to Macaronis. Liveaboard surf charters aboard Siloina One and Siloina Two follow the swell to the best break of the day.",
      ],
    },
    features: [
      {
        h: "World-class waves.", img: IMG.surf, alt: "Siloina at a Mentawai surf spot",
        doc: ["Swells from the Indian Ocean deliver some of the most consistent surf on earth. Charters can also head north to Telos, the Banyaks, Nias and West Aceh for uncrowded lineups."],
      },
      {
        h: "Surf in comfort.",
        doc: ["Luxury accommodation, onboard chefs, surf guides and sundowners on deck between sessions."],
      },
    ],
    faqs: [
      { q: "Can I book a cabin rather than the whole boat?", a: "Yes. Siloina One and Siloina Two run shared surf departures as well as private charters." },
    ],
  },
];

export const destBySlug = (s: string) => DEST_PAGES.find((d) => d.slug === s);
