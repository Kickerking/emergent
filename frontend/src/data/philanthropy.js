import IMG from "./images";

export const PHILANTHROPY_INTRO = {
  eyebrow: "Philanthropy",
  title: "Contribution beyond commerce",
  lead:
    "Business success, rightly understood, is a responsibility as much as an achievement. For Abdulla Jabir, that responsibility has translated into sustained support for education, healthcare and the island communities that form the foundation of Maldivian life.",
};

export const PILLARS = [
  {
    id: "community",
    title: "Community Development",
    image: IMG.community,
    lead:
      "The Maldives is built on communities. Nearly two decades of public service shaped a conviction that business success should translate into community benefit — through employment, local procurement and direct support for community priorities.",
    points: [
      "Two decades representing constituents in Parliament",
      "Infrastructure advocacy: harbours, roads and public facilities",
      "Local procurement and employment that keeps income within island economies",
      "Support for youth development, sports and religious & cultural life",
    ],
  },
  {
    id: "education",
    title: "Education Initiatives",
    image: IMG.boardroom,
    lead:
      "No investment yields returns like education. A scholarship that enables a young person to complete their studies can change the trajectory of an entire life — and ripple across communities and generations.",
    points: [
      "Support for higher education and vocational training",
      "School supplies, facilities and learning resources",
      "Hospitality, maritime and agricultural skills development",
      "Mentorship and access for outer-atoll communities",
    ],
  },
  {
    id: "healthcare",
    title: "Healthcare Support",
    image: IMG.hands,
    lead:
      "When health challenges arise, financial barriers should not prevent access to care. Healthcare support helps Maldivians receive treatment they need — at home and, where necessary, abroad.",
    points: [
      "Assistance with domestic and overseas medical treatment",
      "Support for healthcare facilities and equipment",
      "Emergency and crisis response, including during the pandemic",
      "Care delivered with privacy and dignity",
    ],
  },
];

export const FOUNDATION = {
  name: "The Jabir Foundation",
  lead:
    "A vehicle for sustained, structured giving — bringing focus and continuity to charitable activity across education, healthcare and community development.",
  pillars: ["Education", "Healthcare", "Community", "Emergency Relief"],
};

export const PHILANTHROPY_STATS = [
  { value: "20+", label: "Years of community engagement" },
  { value: "3", label: "Core pillars of giving" },
  { value: "Many", label: "Lives touched across the atolls" },
];
