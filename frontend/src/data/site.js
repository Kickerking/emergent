// Navigation architecture + global profile/contact data.
export const NAV = [
  {
    label: "About",
    to: "/about",
    children: [
      { label: "Biography", to: "/about#biography" },
      { label: "Leadership Philosophy", to: "/about#philosophy" },
      { label: "Family Legacy", to: "/about#legacy" },
      { label: "Journey Timeline", to: "/about#timeline" },
    ],
  },
  {
    label: "Portfolio",
    to: "/portfolio",
    children: [
      { label: "Overview", to: "/portfolio#overview" },
      { label: "J Hotels & Resorts", to: "/portfolio#resorts" },
      { label: "Yacht Tours Maldives", to: "/portfolio#yachts" },
      { label: "Safari Fleet", to: "/portfolio#fleet" },
      { label: "Agriculture & Agribusiness", to: "/portfolio#agriculture" },
      { label: "Other Ventures", to: "/portfolio#ventures" },
    ],
  },
  {
    label: "Island Holdings",
    to: "/islands",
    children: [
      { label: "Interactive Map", to: "/islands#map" },
      { label: "Tourism Islands", to: "/islands#tourism" },
      { label: "Agricultural Islands", to: "/islands#agriculture" },
      { label: "Development Pipeline", to: "/islands#pipeline" },
    ],
  },
  {
    label: "The Vindication",
    to: "/vindication",
    children: [
      { label: "The Story", to: "/vindication#story" },
      { label: "Supreme Court Victory", to: "/vindication#victory" },
      { label: "Timeline of Events", to: "/vindication#timeline" },
      { label: "Expert Commentary", to: "/vindication#commentary" },
    ],
  },
  {
    label: "Philanthropy",
    to: "/philanthropy",
    children: [
      { label: "Community Development", to: "/philanthropy#community" },
      { label: "Education Initiatives", to: "/philanthropy#education" },
      { label: "Healthcare Support", to: "/philanthropy#healthcare" },
      { label: "The Jabir Foundation", to: "/philanthropy#foundation" },
    ],
  },
  {
    label: "Recognition",
    to: "/recognition",
    children: [
      { label: "Awards & Honours", to: "/recognition#awards" },
      { label: "Testimonials", to: "/recognition#testimonials" },
      { label: "Notable Mentions", to: "/recognition#mentions" },
    ],
  },
  {
    label: "Media",
    to: "/media",
    children: [
      { label: "Press & News", to: "/media#news" },
      { label: "Photo Gallery", to: "/media#gallery" },
      { label: "Video Library", to: "/media#video" },
      { label: "Press Kit", to: "/media#presskit" },
    ],
  },
];

export const PROFILE = {
  name: "Abdulla Jabir",
  title: "Entrepreneur · Resort Developer · Public Servant",
  shortBio:
    "A leading figure in Maldivian tourism and development, Abdulla Jabir has spent four decades building enterprises across hospitality, maritime tourism and agriculture — while serving his country in public office.",
  email: "office@abdullajabir.com",
  mediaEmail: "media@abdullajabir.com",
  businessEmail: "ventures@abdullajabir.com",
  phone: "+960 330 0000",
  offices: [
    {
      city: "Malé",
      label: "Head Office",
      lines: ["Boduthakurufaanu Magu", "Malé 20094", "Republic of Maldives"],
    },
    {
      city: "Kaashidhoo",
      label: "Constituency Office",
      lines: ["Kaashidhoo", "Kaafu Atoll", "Republic of Maldives"],
    },
  ],
  social: [
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "X", href: "#" },
  ],
};

// Headline figures used across the site (representative; refine with verified data).
export const STATS = [
  { value: "40+", label: "Years in Enterprise" },
  { value: "12+", label: "Islands Developed & Operated" },
  { value: "20+", label: "Years of Public Service" },
  { value: "1000s", label: "Livelihoods Supported" },
];
