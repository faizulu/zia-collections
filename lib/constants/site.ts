export const siteConfig = {
  name: "Zia Collections",
  shortName: "Zia",
  tagline: "Your Modesty Hub",
  description:
    "Zia Collections — your modesty hub for hijabs, abayas, jilbab, Malaysian makhana, prayer essentials and accessories.",
  instagramHandle: "_z.i.a_collections",
  instagramUrl: "https://instagram.com/_z.i.a_collections",
  currency: process.env.NEXT_PUBLIC_CURRENCY ?? "INR",
  locale: "en-IN",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "7708374604",
  whatsappDisplay: "+91 77083 74604",
  hubNote: "Available at our hub with full safety & precautions.",
  logo: {
    src: "/brand/logo-mark.png",
    emblem: "/brand/logo-emblem.png",
    light: "/brand/logo-light.png",
    dark: "/brand/logo-dark.png",
    fallback: "/brand/logo.svg",
  },
} as const;

export const WOMEN_SIZES = ["Enquire"] as const;
export const GIRLS_SIZES = ["Kids 3–18 yrs"] as const;

export const CATEGORY_LABELS: Record<string, string> = {
  abayas: "Abayas",
  hijabs: "Hijabs",
  jilbab: "Jilbab",
  makhana: "Malaysian Makhana",
  niqab: "Nosepiece",
  rumali: "Namaz Rumali",
  caps: "Hijab Caps",
  prayer: "Prayer Essentials",
  "cord-sets": "Women Cord Sets",
  pins: "Hijab Pins",
};

export const OCCASIONS = [
  { slug: "regular", name: "Regular Wear" },
  { slug: "party", name: "Party Wear" },
  { slug: "office", name: "Office" },
  { slug: "prayer", name: "Prayer" },
] as const;

export const FABRICS = [
  { slug: "nida", name: "Nida" },
  { slug: "parada", name: "Parada" },
  { slug: "zoom", name: "Zoom" },
  { slug: "firdous", name: "Firdous" },
  { slug: "tiktok", name: "TikTok" },
  { slug: "cotton", name: "Cotton" },
  { slug: "chiffon", name: "Chiffon" },
  { slug: "georgette", name: "Georgette" },
  { slug: "shimmer", name: "Shimmer" },
  { slug: "organza", name: "Organza" },
  { slug: "jersey", name: "Jersey" },
  { slug: "lycra", name: "Lycra" },
  { slug: "hosiery", name: "Hosiery" },
  { slug: "imported", name: "Imported" },
] as const;

export const COLOR_FAMILIES = [
  { slug: "black", name: "Black" },
  { slug: "brown", name: "Brown" },
  { slug: "beige", name: "Beige" },
  { slug: "pink", name: "Pink" },
  { slug: "purple", name: "Purple" },
  { slug: "blue", name: "Blue" },
  { slug: "grey", name: "Grey" },
] as const;

export const POPULAR_SEARCHES = [
  "abaya",
  "hijab",
  "jilbab",
  "makhana",
  "nida",
  "chiffon",
  "prayer",
];

export const HIJAB_HOUSES = ["Zera", "Moja", "Solo Women", "Vienpolo", "Imported"];
