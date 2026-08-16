import type { ProductCategory } from "@/lib/types/product";

export type LookbookSection = {
  slug: ProductCategory;
  title: string;
  href: string;
  image: string;
  alt: string;
  intro: string;
  facts: string[];
  fabrics?: string[];
};

export const lookbookSections: LookbookSection[] = [
  {
    slug: "hijabs",
    title: "Hijabs",
    href: "/hijabs",
    image: "/images/lookbook/hijabs.jpg",
    alt: "Hijabs from the Zia lookbook",
    intro: "12 pcs, 6 pcs or singles — as listed in the Zia catalog.",
    facts: ["Zera", "Moja", "Solo Women", "Vienpolo", "Imported"],
    fabrics: ["Cotton", "Chiffon", "Georgette", "Shimmer", "Organza", "Jersey"],
  },
  {
    slug: "abayas",
    title: "Abayas",
    href: "/abayas",
    image: "/images/lookbook/abayas.jpg",
    alt: "Abayas from the Zia lookbook",
    intro: "Party wear, regular wear, piping, zipper and shrug style.",
    facts: ["Party Wear", "Regular Wear", "Piping", "Zipper", "Shrug Style"],
    fabrics: ["Nida", "Parada", "Zoom", "Firdous", "TikTok", "Imported"],
  },
  {
    slug: "jilbab",
    title: "Jilbab",
    href: "/jilbab",
    image: "/images/lookbook/jilbab.jpg",
    alt: "Jilbab styles from the Zia lookbook",
    intro: "3 pcs or 2 pcs, with attached rumali.",
    facts: ["3 pcs", "2 pcs", "Attached Rumali"],
  },
  {
    slug: "makhana",
    title: "Malaysian Makhana",
    href: "/makhana",
    image: "/images/lookbook/makhana.jpg",
    alt: "Malaysian makhana from the Zia lookbook",
    intro: "Sizing for adults and kids, as listed in the catalog.",
    facts: ["Adults 20–60 yrs", "Kids 3–18 yrs"],
  },
  {
    slug: "niqab",
    title: "Nosepiece Collection",
    href: "/collections/niqab",
    image: "/images/lookbook/niqab.jpg",
    alt: "Nosepiece and nakab styles from the Zia lookbook",
    intro: "Various models available.",
    facts: ["Luch Extra Flap", "13×15", "Latkan 9×12", "Zig-zag 7×12", "Z Jumbo", "V Shape", "Clip Lock", "Brooch", "Fish Tail Khimar 2 & 4"],
  },
  {
    slug: "rumali",
    title: "Namaz Rumali",
    href: "/accessories",
    image: "/images/lookbook/rumali.jpg",
    alt: "Folded namaz rumali fabrics",
    intro: "Cotton, lycra and hosiery — as listed in the catalog.",
    fabrics: ["Cotton", "Lycra", "Hosiery"],
    facts: ["Cotton", "Lycra", "Hosiery"],
  },
  {
    slug: "caps",
    title: "Hijab Caps",
    href: "/collections/caps",
    image: "/images/lookbook/caps.jpg",
    alt: "Hijab caps from the Zia lookbook",
    intro: "Tube, tie, volumiser and ninja cap.",
    facts: ["Tube", "MOJA Tie-Back", "Lace Volumiser", "Ninja Cap"],
  },
  {
    slug: "prayer",
    title: "Prayer Essentials",
    href: "/prayer",
    image: "/images/lookbook/prayer.jpg",
    alt: "Prayer dress and prayer essentials from the Zia lookbook",
    intro: "Prayer dress for kids and adults, tasbeeh box and prayer mats.",
    facts: ["Prayer Dress — Kids & Adults", "Tasbeeh Box", "Prayer Mats"],
  },
  {
    slug: "cord-sets",
    title: "Women Cord Sets",
    href: "/shop?category=cord-sets",
    image: "/images/lookbook/cord-sets.jpg",
    alt: "Women cord sets for office and regular wear",
    intro: "Office and regular wear.",
    facts: ["Office Wear", "Regular Wear"],
  },
  {
    slug: "pins",
    title: "Hijab Pins",
    href: "/accessories",
    image: "/images/lookbook/pins.jpg",
    alt: "Hijab pins and brooches from the Zia lookbook",
    intro: "Brooches, magnetic, loop, bell and bulb pins.",
    facts: ["Brooches Small & Big", "Magnetic", "Loop", "Bell", "Bulb Pins"],
  },
];

export const abayaFabrics = ["Nida", "Parada", "Zoom", "Firdous", "TikTok", "Imported"];
export const hijabFabrics = ["Cotton", "Chiffon", "Georgette", "Shimmer", "Organza", "Jersey"];
export const rumaliFabrics = ["Cotton", "Lycra", "Hosiery"];
