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
    image: "/images/categories/women.jpg",
  },
  {
    slug: "hijabs",
    name: "Hijabs",
    eyebrow: "12 · 6 · singles",
    description: "Cotton, chiffon, georgette, shimmer, organza and jersey.",
    image: "/images/categories/hijabs.jpg",
  },
  {
    slug: "makhana",
    name: "Malaysian Makhana",
    eyebrow: "Adults & kids",
    description: "Adults 20–60 yrs and kids 3–18 yrs.",
    image: "/images/editorial/mother-daughter.jpg",
  },
  {
    slug: "prayer",
    name: "Prayer Essentials",
    eyebrow: "The hub",
    description: "Prayer dress, tasbeeh box and prayer mats.",
    image: "/images/occasions/ramadan.jpg",
  },
  {
    slug: "accessories",
    name: "Accessories",
    eyebrow: "Complete the look",
    description: "Nosepiece, rumali, hijab caps and pins.",
    image: "/images/categories/accessories.jpg",
  },
];
