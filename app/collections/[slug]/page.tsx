import { CatalogView } from "@/components/products/catalog-view";
import { getCollection } from "@/services/categoryService";
import type { PageSlugProps } from "@/lib/types/pages";
import { parseFilters } from "@/lib/utils/filters";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: PageSlugProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollection(slug);
  return { title: collection?.name ?? "Collection" };
}

export default async function CollectionPage({
  params,
  searchParams,
}: PageSlugProps) {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) notFound();
  const query = await searchParams;
  return (
    <CatalogView
      title={collection.name}
      subtitle={collection.description}
      filters={parseFilters(query, { collection: slug })}
    />
  );
}
