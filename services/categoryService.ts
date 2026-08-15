import { collections } from "@/lib/data/collections";
import { CATEGORY_META } from "@/lib/data/products";
import type { ProductCategory } from "@/lib/types/product";

export async function getCategories() {
  return (Object.keys(CATEGORY_META) as ProductCategory[]).map((slug) => ({
    slug,
    ...CATEGORY_META[slug],
  }));
}

export async function getCategory(slug: ProductCategory) {
  return { slug, ...CATEGORY_META[slug] };
}

export async function getCollections() {
  return collections;
}

export async function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}
