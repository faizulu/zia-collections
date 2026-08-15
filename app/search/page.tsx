import { CatalogView } from "@/components/products/catalog-view";
import { SearchPageClient } from "@/components/search/search-page-client";
import type { PageSearchProps } from "@/lib/types/pages";
import { parseFilters } from "@/lib/utils/filters";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Zia Collections for abayas, hijabs, colours and fabrics.",
};

export default async function SearchPage({ searchParams }: PageSearchProps) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q : "";
  if (!q) {
    return <SearchPageClient />;
  }
  return (
    <CatalogView
      title={`Results for “${q}”`}
      subtitle="Matching names, colours, fabrics, occasions and collections."
      filters={parseFilters(params, { query: q })}
    />
  );
}
