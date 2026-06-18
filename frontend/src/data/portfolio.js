import IMG from "./images";

export const PORTFOLIO_INTRO = {
  eyebrow: "Business Portfolio",
  title: "An archipelago of enterprise",
  lead:
    "Across four decades, Abdulla Jabir has built and operated businesses spanning luxury hospitality, maritime tourism and agriculture — each rooted in a deep understanding of the Maldivian environment and a conviction that enterprise should create lasting value for the nation.",
};

export const DIVISIONS = [
  {
    id: "resorts",
    name: "J Hotels & Resorts",
    category: "Tourism & Hospitality",
    image: IMG.resortPool,
    summary:
      "A portfolio of resort developments defined by considered design, authentic Maldivian hospitality and respect for the islands they inhabit.",
    points: [
      "Full-cycle resort development — from island concept to operation",
      "Signature property: J Resort Alidhoo, Haa Alif Atoll",
      "A heritage of landmark developments now operating under global brands",
    ],
  },
  {
    id: "yachts",
    name: "Yacht Tours Maldives",
    category: "Marine Experiences",
    image: IMG.yacht,
    summary:
      "Curated private cruising and island-hopping experiences across the atolls, pairing seamless logistics with the romance of the open ocean.",
    points: [
      "Private charters and bespoke itineraries",
      "Connecting guests to remote sandbanks, reefs and resorts",
      "Service crafted around discretion and comfort",
    ],
  },
  {
    id: "fleet",
    name: "Safari Fleet",
    category: "Maritime Tourism",
    image: IMG.yachtDeck,
    summary:
      "A pioneering liveaboard and safari fleet that helped define cruising tourism in the Maldives, carrying guests to the country's most pristine waters.",
    points: [
      "Heritage vessels: Silverstar · Fathuhul Baaree · Kiru Dhooni",
      "Dhondhooni · Dhonveli Princess",
      "Marine transport: Sylvia · Giriola",
    ],
  },
  {
    id: "agriculture",
    name: "Agriculture & Agribusiness",
    category: "Food Security",
    image: IMG.farmField,
    summary:
      "Productive agriculture on Hondaidhoo — advancing Maldivian food security and demonstrating that the islands can sustainably feed their own.",
    points: [
      "Hondaidhoo agricultural island operations",
      "Investment in modern, climate-aware farming",
      "Reducing import dependency through local production",
    ],
  },
];

// Resort & property heritage (current + landmark legacy developments).
export const PROPERTIES = {
  current: [
    {
      name: "J Resort Alidhoo",
      atoll: "Haa Alif Atoll",
      type: "Resort",
      note: "Signature resort operation in the northern atolls.",
      image: IMG.villaWater,
    },
    {
      name: "Beenaafushi",
      atoll: "Resort Island",
      type: "Resort",
      note: "Island resort holding within the portfolio.",
      image: IMG.resortPalms,
    },
    {
      name: "Thanburudhoo",
      atoll: "North Malé Atoll",
      type: "Tourism / Development",
      note: "Island renowned for its world-class surf and reef.",
      image: IMG.turquoise,
    },
    {
      name: "Hondaidhoo",
      atoll: "Haa Dhaalu Atoll",
      type: "Agriculture",
      note: "Agricultural island advancing local food production.",
      image: IMG.crops,
    },
  ],
  legacy: [
    { name: "Dhonveli Beach Resort & Spa (Tari Village)", now: "now Cinnamon Dhonveli Maldives" },
    { name: "Funamadua", now: "now Robinson Club Maldives" },
    { name: "Kudarah Island Resort", now: "now NH Maldives Kuda Rah" },
    { name: "Olhuveli Beach Resort", now: "now Sun Siyam Olhuveli" },
    { name: "Kuda Villingili", now: "developed & operated" },
    { name: "Falhu Lagoon", now: "developed & operated" },
    { name: "J Resort Handhufushi (Herathera)", now: "now Canareef Resort" },
  ],
};

export const VENTURES = [
  {
    name: "Resort Development",
    desc: "End-to-end island development — feasibility, design, construction and launch of resort properties.",
  },
  {
    name: "Hospitality Operations",
    desc: "Operating standards, guest experience and team development across resort assets.",
  },
  {
    name: "Marine Logistics",
    desc: "Vessel operations, transfers and the maritime backbone that connects island businesses.",
  },
  {
    name: "Investment & Partnerships",
    desc: "Structuring ventures and partnerships that bring international capital and standards to the Maldives.",
  },
];
