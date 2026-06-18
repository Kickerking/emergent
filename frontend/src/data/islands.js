import IMG from "./images";

export const CATEGORIES = [
  { id: "tourism", label: "Tourism", color: "#D4AF37" },
  { id: "agriculture", label: "Agriculture", color: "#5FBF8F" },
  { id: "development", label: "Development", color: "#FF7F50" },
];

// coords are percentages within the stylised archipelago map (x: left, y: top)
export const ISLANDS = [
  {
    id: "alidhoo",
    name: "J Resort Alidhoo",
    atoll: "Haa Alif Atoll",
    category: "tourism",
    status: "Operating",
    coords: { x: 54, y: 10 },
    image: IMG.villaWater,
    summary:
      "The flagship resort operation of the northern atolls — an island defined by space, calm waters and authentic Maldivian hospitality.",
    facts: [
      { label: "Region", value: "Far North" },
      { label: "Use", value: "Luxury Resort" },
      { label: "Status", value: "Operating" },
    ],
  },
  {
    id: "hondaidhoo",
    name: "Hondaidhoo",
    atoll: "Haa Dhaalu Atoll",
    category: "agriculture",
    status: "Operating",
    coords: { x: 60, y: 18 },
    image: IMG.crops,
    summary:
      "An agricultural island advancing Maldivian food security through modern, climate-aware cultivation and local production.",
    facts: [
      { label: "Region", value: "North" },
      { label: "Use", value: "Agriculture" },
      { label: "Focus", value: "Food Security" },
    ],
  },
  {
    id: "beenaafushi",
    name: "Beenaafushi",
    atoll: "Resort Island",
    category: "tourism",
    status: "Holding",
    coords: { x: 44, y: 30 },
    image: IMG.resortPalms,
    summary:
      "A resort island holding within the portfolio, part of a long heritage of island development across the archipelago.",
    facts: [
      { label: "Use", value: "Resort" },
      { label: "Status", value: "Portfolio Holding" },
    ],
  },
  {
    id: "kaashidhoo",
    name: "Kaashidhoo",
    atoll: "Kaafu Atoll",
    category: "development",
    status: "Development",
    coords: { x: 40, y: 44 },
    image: IMG.beachPalms,
    summary:
      "A community and development focus — the constituency Mr. Jabir represented in Parliament, where enterprise and public service meet.",
    facts: [
      { label: "Region", value: "Central" },
      { label: "Use", value: "Community & Development" },
      { label: "Status", value: "Ongoing" },
    ],
  },
  {
    id: "thanburudhoo",
    name: "Thanburudhoo",
    atoll: "North Malé Atoll",
    category: "development",
    status: "Pipeline",
    coords: { x: 52, y: 52 },
    image: IMG.turquoise,
    summary:
      "An island renowned for world-class surf breaks and pristine reef — held with a long-term, sustainability-led development vision.",
    facts: [
      { label: "Region", value: "North Malé" },
      { label: "Known For", value: "Surf & Reef" },
      { label: "Status", value: "Development Vision" },
    ],
  },
  {
    id: "southern-pipeline",
    name: "Southern Pipeline",
    atoll: "Southern Atolls",
    category: "development",
    status: "Pipeline",
    coords: { x: 56, y: 78 },
    image: IMG.aerialSandbank,
    summary:
      "Future-facing development opportunities in the southern atolls — the next chapter of responsible island growth.",
    facts: [
      { label: "Region", value: "South" },
      { label: "Stage", value: "Exploration" },
    ],
  },
];

export const ISLANDS_INTRO = {
  eyebrow: "Island Holdings",
  title: "A portfolio mapped across the atolls",
  lead:
    "From the far northern atolls to the south, these islands represent decades of careful acquisition, development and stewardship — spanning tourism, agriculture and a forward-looking development pipeline.",
};
