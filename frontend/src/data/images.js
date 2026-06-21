// Curated, verified royalty-free imagery (Unsplash + Pexels).
// Each URL has been visually verified for subject accuracy.
// Real photographs of Mr. Jabir's properties can be swapped in later.
const U = (id, w = 1600, q = 78) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const IMG = {
  // Hero / ocean / aerial
  heroVilla: U("1514282401047-d79a71a590e8", 2000),
  aerialSandbank: U("1573843981267-be1999ff37cd", 2000),
  oceanWaves: U("1559827260-dc66d52bef19", 2000),
  turquoise: U("1586500036706-41963de24d8b", 1800),
  underwater: U("1500375592092-40eb2168fd21", 1800),
  palms: U("1540541338287-41700207dee6", 1600),
  beachPalms: U("1505228395891-9a51e7e86bf6", 1600),

  // Portrait / leadership
  jabir: "/images/jabir-hero.webp",
  portrait: U("1560250097-0b93528c311a", 1400),
  portraitAlt: "https://images.pexels.com/photos/12791665/pexels-photo-12791665.jpeg?auto=compress&cs=tinysrgb&w=1400",
  office: U("1497215728101-856f4ea42174", 1600),
  boardroom: U("1517502884422-41eaead166d4", 1600),

  // Hospitality / resorts
  resortPool: U("1571896349842-33c89424de2d", 1600),
  villaWater: U("1540202404-a2f29016b523", 1600),
  dining: U("1517248135467-4c7edcad34c4", 1600),
  resortPalms: "https://images.pexels.com/photos/7832620/pexels-photo-7832620.jpeg?auto=compress&cs=tinysrgb&w=1600",

  // Yacht / fleet
  yacht: "https://images.pexels.com/photos/3327981/pexels-photo-3327981.jpeg?auto=compress&cs=tinysrgb&w=1600",
  yachtDeck: U("1567899378494-47b22a2ae96a", 1600),
  sailing: U("1559827260-dc66d52bef19", 1600),

  // Agriculture
  farmField: U("1500382017468-9049fed747ef", 1600),
  harvest: U("1574943320219-553eb213f72d", 1600),
  crops: U("1592982537447-7440770cbfc9", 1600),
  greenhouse: U("1530836369250-ef72a3f5cda8", 1600),

  // Vindication / law
  gavel: U("1589216532372-1c2a367900d9", 1600),
  columns: U("1607237138185-eedd9c632b0b", 1600),
  architecture: U("1521587760476-6c12a4b040da", 1600),

  // Community / philanthropy
  community: U("1488521787991-ed7bbaae773c", 1600),
  hands: U("1531206715517-5c0ba140b2b8", 1600),

  // Texture
  darkWater: "https://images.pexels.com/photos/7505924/pexels-photo-7505924.jpeg?auto=compress&cs=tinysrgb&w=1600",
  islandAerial2: "https://images.pexels.com/photos/1456293/pexels-photo-1456293.jpeg?auto=compress&cs=tinysrgb&w=2000",
};

export default IMG;
