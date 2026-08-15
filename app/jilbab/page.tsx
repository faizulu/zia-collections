import { CatalogView } from "@/components/products/catalog-view";
import type { PageSearchProps } from "@/lib/types/pages";
import { parseFilters } from "@/lib/utils/filters";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jilbab",
  description: "Jilbab in 3 pcs or 2 pcs with attached rumali, from Zia Collections.",
};

export default async function JilbabPage({ searchParams }: PageSearchProps) {
  const params = await searchParams;
  return (
    <CatalogView
      title="Jilbab"
      subtitle="3 pcs or 2 pcs, with attached rumali — as listed in the Zia catalog."
      filters={parseFilters(params, { category: "jilbab" })}
      hideCategory
    />
  );
}
