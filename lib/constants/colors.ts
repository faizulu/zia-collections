import type { ColorFamily, ProductColor } from "@/lib/types/product";

export type ColorSwatch = {
  name: string;
  slug: string;
  hex: string;
  family: ColorFamily;
};

export const COLOR_CATALOG: Record<string, ColorSwatch> = {
  black: { name: "Black", slug: "black", hex: "#1C1A19", family: "black" },
  espresso: { name: "Espresso", slug: "espresso", hex: "#3E2C23", family: "brown" },
  brown: { name: "Brown", slug: "brown", hex: "#5C4033", family: "brown" },
  cappuccino: {
    name: "Cappuccino",
    slug: "cappuccino",
    hex: "#A78B71",
    family: "beige",
  },
  nude: { name: "Nude", slug: "nude", hex: "#D4B8A0", family: "beige" },
  stone: { name: "Stone", slug: "stone", hex: "#C5B8A8", family: "beige" },
  "dusty-pink": {
    name: "Dusty Pink",
    slug: "dusty-pink",
    hex: "#C9A3A0",
    family: "pink",
  },
  mauve: { name: "Mauve", slug: "mauve", hex: "#B08A96", family: "purple" },
  rosewood: { name: "Rosewood", slug: "rosewood", hex: "#8E5A5A", family: "brown" },
  lavender: { name: "Lavender", slug: "lavender", hex: "#B7A7C2", family: "purple" },
  olive: { name: "Olive", slug: "olive", hex: "#6F7355", family: "green" },
  "moon-grey": {
    name: "Moon Grey",
    slug: "moon-grey",
    hex: "#8E8A86",
    family: "grey",
  },
  "deep-blue": {
    name: "Deep Blue",
    slug: "deep-blue",
    hex: "#2C3A56",
    family: "blue",
  },
  "peacock-blue": {
    name: "Peacock Blue",
    slug: "peacock-blue",
    hex: "#2F5A5A",
    family: "blue",
  },
  cream: { name: "Cream", slug: "cream", hex: "#EFE6DC", family: "beige" },
  tan: { name: "Tan", slug: "tan", hex: "#C4A882", family: "beige" },
  navy: { name: "Navy", slug: "navy", hex: "#2C3A56", family: "blue" },
  pink: { name: "Pink", slug: "pink", hex: "#D4A5B0", family: "pink" },
  blue: { name: "Blue", slug: "blue", hex: "#7A9BB8", family: "blue" },
};

export const ALL_COLORS: ColorSwatch[] = [
  COLOR_CATALOG.black,
  COLOR_CATALOG.mauve,
  COLOR_CATALOG["dusty-pink"],
  COLOR_CATALOG.cream,
  COLOR_CATALOG.brown,
  COLOR_CATALOG.tan,
  COLOR_CATALOG.navy,
  COLOR_CATALOG.pink,
  COLOR_CATALOG.blue,
];

export const SHOP_BY_COLORS = ALL_COLORS;

export function colorFrom(
  slug: string,
  inStock = true,
): ProductColor {
  const swatch = COLOR_CATALOG[slug];
  if (!swatch) {
    throw new Error(`Unknown color slug: ${slug}`);
  }
  return { ...swatch, id: slug, inStock };
}

export function colorsFrom(slugs: string[], outOfStock: string[] = []): ProductColor[] {
  return slugs.map((slug) => colorFrom(slug, !outOfStock.includes(slug)));
}
