import { products } from "@/lib/data/products";
import type { Product, ProductFilters, ProductQueryResult } from "@/lib/types/product";

function asArray<T>(value?: T | T[]) {
  if (value == null) return [];
  return Array.isArray(value) ? value : [value];
}

function matchesQuery(product: Product, query: string) {
  const haystack = [
    product.name,
    product.category,
    product.subcategory,
    product.fabric,
    product.collection,
    product.description,
    ...product.occasion,
    ...product.colors.map((color) => `${color.name} ${color.slug} ${color.family}`),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token));
}

function sortProducts(list: Product[], sort: ProductFilters["sort"]) {
  const next = [...list];
  switch (sort) {
    case "newest":
      return next.sort((a, b) => Number(b.isNew) - Number(a.isNew) || a.name.localeCompare(b.name));
    case "price-asc":
      return next.sort((a, b) => a.price - b.price);
    case "price-desc":
      return next.sort((a, b) => b.price - a.price);
    case "name":
      return next.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return next.sort(
        (a, b) =>
          Number(b.isFeatured) - Number(a.isFeatured) ||
          Number(b.isBestSeller) - Number(a.isBestSeller) ||
          Number(b.isNew) - Number(a.isNew),
      );
  }
}

export async function getAllProducts(): Promise<Product[]> {
  return products;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return products.find((product) => product.slug === slug);
}

export async function getProductsBySlugs(slugs: string[]): Promise<Product[]> {
  return slugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is Product => Boolean(product));
}

export async function getNewArrivals(limit = 8): Promise<Product[]> {
  return products.filter((product) => product.isNew).slice(0, limit);
}

export async function getBestSellers(limit = 8): Promise<Product[]> {
  return products.filter((product) => product.isBestSeller).slice(0, limit);
}

export async function getFilteredProducts(
  filters: ProductFilters = {},
): Promise<ProductQueryResult> {
  const categories = asArray(filters.category);
  let list = products.filter((product) => {
    if (categories.length && !categories.includes(product.category)) return false;
    if (filters.collection && product.collection !== filters.collection) return false;
    if (filters.sizes?.length && !product.sizes.some((size) => filters.sizes?.includes(size))) {
      return false;
    }
    if (
      filters.colors?.length &&
      !product.colors.some(
        (color) =>
          filters.colors?.includes(color.slug) || filters.colors?.includes(color.family),
      )
    ) {
      return false;
    }
    if (
      filters.fabrics?.length &&
      !filters.fabrics.some((fabric) =>
        product.fabric.toLowerCase().includes(fabric.replace("-", " ")),
      )
    ) {
      return false;
    }
    if (
      filters.occasions?.length &&
      !product.occasion.some((occasion) => filters.occasions?.includes(occasion))
    ) {
      return false;
    }
    if (filters.minPrice != null && product.price < filters.minPrice) return false;
    if (filters.maxPrice != null && product.price > filters.maxPrice) return false;
    if (filters.availability === "in-stock" && product.stock <= 0) return false;
    if (filters.availability === "out-of-stock" && product.stock > 0) return false;
    if (filters.query && !matchesQuery(product, filters.query)) return false;
    return true;
  });

  list = sortProducts(list, filters.sort);
  const prices = products.map((product) => product.price);

  return {
    products: list,
    total: list.length,
    minPrice: Math.min(...prices),
    maxPrice: Math.max(...prices),
  };
}

export async function searchProducts(query: string, limit = 8): Promise<Product[]> {
  if (!query.trim()) return [];
  const result = await getFilteredProducts({ query, sort: "featured" });
  return result.products.slice(0, limit);
}
