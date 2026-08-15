import type { ProductCategory, ProductFilters } from "@/lib/types/product";

type SearchParams = Record<string, string | string[] | undefined>;

function one(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0];
  return value;
}

function many(value: string | string[] | undefined) {
  if (!value) return undefined;
  const raw = Array.isArray(value) ? value.join(",") : value;
  const list = raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  return list.length ? list : undefined;
}

export function parseFilters(
  searchParams: SearchParams,
  defaults: Partial<ProductFilters> = {},
): ProductFilters {
  const categoryList = many(searchParams.category);
  return {
    ...defaults,
    category: categoryList
      ? categoryList.length === 1
        ? (categoryList[0] as ProductCategory)
        : (categoryList as ProductCategory[])
      : defaults.category,
    sizes: many(searchParams.size),
    colors: many(searchParams.color),
    fabrics: many(searchParams.fabric),
    occasions: many(searchParams.occasion),
    minPrice: one(searchParams.minPrice)
      ? Number(one(searchParams.minPrice))
      : undefined,
    maxPrice: one(searchParams.maxPrice)
      ? Number(one(searchParams.maxPrice))
      : undefined,
    availability: one(searchParams.availability) as
      | ProductFilters["availability"]
      | undefined,
    collection: one(searchParams.collection) ?? defaults.collection,
    query: one(searchParams.q) ?? defaults.query,
    sort: (one(searchParams.sort) as ProductFilters["sort"]) ?? "featured",
  };
}

export function filtersToQuery(filters: ProductFilters) {
  const params = new URLSearchParams();
  if (Array.isArray(filters.category) && filters.category.length) {
    params.set("category", filters.category.join(","));
  } else if (typeof filters.category === "string") {
    params.set("category", filters.category);
  }
  if (filters.sizes?.length) params.set("size", filters.sizes.join(","));
  if (filters.colors?.length) params.set("color", filters.colors.join(","));
  if (filters.fabrics?.length) params.set("fabric", filters.fabrics.join(","));
  if (filters.occasions?.length) params.set("occasion", filters.occasions.join(","));
  if (filters.minPrice != null) params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice != null) params.set("maxPrice", String(filters.maxPrice));
  if (filters.availability) params.set("availability", filters.availability);
  if (filters.collection) params.set("collection", filters.collection);
  if (filters.query) params.set("q", filters.query);
  if (filters.sort && filters.sort !== "featured") params.set("sort", filters.sort);
  return params;
}
