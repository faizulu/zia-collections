export type ProductCategory =
  | "abayas"
  | "hijabs"
  | "jilbab"
  | "makhana"
  | "niqab"
  | "rumali"
  | "caps"
  | "prayer"
  | "cord-sets"
  | "pins";

export type ImageKind =
  | "front"
  | "back"
  | "side"
  | "detail"
  | "fabric"
  | "model"
  | "color";

export type ProductImage = {
  id: string;
  alt: string;
  kind: ImageKind;
  src?: string;
};

export type ColorFamily =
  | "black"
  | "brown"
  | "beige"
  | "pink"
  | "purple"
  | "blue"
  | "green"
  | "grey";

export type ProductColor = {
  id: string;
  name: string;
  slug: string;
  hex: string;
  family: ColorFamily;
  inStock: boolean;
};

export type FabricDetails = {
  name: string;
  composition?: string;
  weight?: string;
  feel?: string;
  opacity?: string;
  care?: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  subcategory?: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  currency: "INR";
  images: ProductImage[];
  colors: ProductColor[];
  sizes: string[];
  lengths?: string[];
  fabric: string;
  fabricDetails?: FabricDetails;
  fit?: string;
  coverage?: string;
  occasion: string[];
  collection?: string;
  isNew?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  stock: number;
  rating?: number;
  reviews?: number;
  careInstructions?: string;
  badge?: string;
  relatedSlugs?: string[];
};

export type ProductFilters = {
  category?: ProductCategory | ProductCategory[];
  sizes?: string[];
  colors?: string[];
  fabrics?: string[];
  occasions?: string[];
  minPrice?: number;
  maxPrice?: number;
  availability?: "in-stock" | "out-of-stock";
  collection?: string;
  query?: string;
  sort?: "featured" | "newest" | "price-asc" | "price-desc" | "name";
};

export type ProductQueryResult = {
  products: Product[];
  total: number;
  minPrice: number;
  maxPrice: number;
};
