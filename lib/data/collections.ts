export type Collection = {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  image?: string;
};

export const collections: Collection[] = [
  {
    slug: "abayas",
    name: "Abayas",
    eyebrow: "The catalog",
    description: "Party wear, regular wear, piping, zipper and shrug style.",
    image: "/images/lookbook/abayas.jpg",
  },
  {
    slug: "hijabs",
    name: "Hijabs",
    eyebrow: "12 · 6 · singles",
    description: "Cotton, chiffon, georgette, shimmer, organza and jersey.",
    image: "/images/lookbook/hijabs.jpg",
  },
  {
    slug: "makhana",
    name: "Malaysian Makhana",
    eyebrow: "Adults & kids",
    description: "Adults 20–60 yrs and kids 3–18 yrs.",
    image: "/images/lookbook/makhana.jpg",
  },
  {
    slug: "niqab",
    name: "Nosepiece",
    eyebrow: "Various models",
    description: "Luch extra flap, 13×15, latkan, zig-zag, Z Jumbo, V shape, clip lock, brooch and fish tail khimar.",
    image: "/images/lookbook/niqab.jpg",
  },
  {
    slug: "caps",
    name: "Hijab Caps",
    eyebrow: "Tube · Tie · Volumiser · Ninja",
    description: "Tube, MOJA tie-back, lace volumiser and ninja cap.",
    image: "/images/lookbook/caps.jpg",
  },
  {
    slug: "prayer",
    name: "Prayer Essentials",
    eyebrow: "The hub",
    description: "Prayer dress, tasbeeh box and prayer mats.",
    image: "/images/lookbook/prayer.jpg",
  },
  {
    slug: "accessories",
    name: "Accessories",
    eyebrow: "Complete the look",
    description: "Namaz rumali and hijab pins.",
    image: "/images/lookbook/pins.jpg",
  },
];
