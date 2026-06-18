import IMG from "./images";

export const GALLERY_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "portraits", label: "Portraits" },
  { id: "properties", label: "Islands & Properties" },
  { id: "business", label: "Business" },
  { id: "community", label: "Community" },
  { id: "events", label: "Events" },
];

export const GALLERY = [
  { id: "g1", src: IMG.portrait, category: "portraits", caption: "Professional portrait", location: "Malé" },
  { id: "g2", src: IMG.villaWater, category: "properties", caption: "J Resort Alidhoo — water villas", location: "Haa Alif Atoll" },
  { id: "g3", src: IMG.aerialSandbank, category: "properties", caption: "Aerial sandbank", location: "Maldives" },
  { id: "g4", src: IMG.boardroom, category: "business", caption: "Business engagement", location: "Malé" },
  { id: "g5", src: IMG.community, category: "community", caption: "Community gathering", location: "Kaashidhoo" },
  { id: "g6", src: IMG.resortPool, category: "properties", caption: "Resort facilities", location: "Maldives" },
  { id: "g7", src: IMG.yacht, category: "business", caption: "Safari fleet operations", location: "At sea" },
  { id: "g8", src: IMG.portraitAlt, category: "portraits", caption: "Formal portrait", location: "Studio" },
  { id: "g9", src: IMG.crops, category: "properties", caption: "Hondaidhoo agriculture", location: "Haa Dhaalu Atoll" },
  { id: "g10", src: IMG.dining, category: "events", caption: "Hospitality experience", location: "Resort" },
  { id: "g11", src: IMG.beachPalms, category: "properties", caption: "Island landscape", location: "Maldives" },
  { id: "g12", src: IMG.hands, category: "community", caption: "Philanthropic support", location: "Maldives" },
];

// Video reels open in a lightbox. Replace src + poster with production footage.
export const VIDEOS = [
  {
    id: "v1",
    title: "The Portfolio — A Cinematic Overview",
    poster: IMG.aerialSandbank,
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    duration: "0:15",
    category: "Showreel",
  },
  {
    id: "v2",
    title: "Island Holdings — From Above",
    poster: IMG.turquoise,
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    duration: "0:15",
    category: "Properties",
  },
  {
    id: "v3",
    title: "A Conversation — On Building & Resilience",
    poster: IMG.boardroom,
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    duration: "0:15",
    category: "Interview",
  },
];

export const NEWS = [
  {
    id: "n1",
    title: "Supreme Court ruling brings decade-long legal chapter to a close",
    date: "Recent",
    source: "Press Statement",
    excerpt:
      "A statement on the conclusion of proceedings before the Supreme Court of the Maldives and a renewed focus on enterprise and contribution.",
  },
  {
    id: "n2",
    title: "Advancing Maldivian food security on Hondaidhoo",
    date: "2024",
    source: "Company News",
    excerpt:
      "An update on agricultural operations and the long-term vision for reducing the nation's import dependency.",
  },
  {
    id: "n3",
    title: "A heritage of island development across four decades",
    date: "Feature",
    source: "Profile",
    excerpt:
      "Looking back at landmark resort developments that today operate under leading global hospitality brands.",
  },
];

export const MEDIA_INTRO = {
  eyebrow: "Media Center",
  title: "Press, photography & film",
  lead:
    "A living archive of news, imagery and video documenting decades of building, contribution and milestone moments across the Maldives.",
};
