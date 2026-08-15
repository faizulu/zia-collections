import { CatalogView } from "@/components/products/catalog-view";
import type { PageSearchProps } from "@/lib/types/pages";
import { parseFilters } from "@/lib/utils/filters";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lookbook",
  description: "The full Zia Collections lookbook — hijabs, abayas, jilbab, makhana, prayer and accessories.",
};

export default async function ShopPage({ searchParams }: PageSearchProps) {
  const params = await searchParams;
  return (
    <CatalogView
      title="The lookbook"
      subtitle="Every piece listed from the Zia catalog. Enquire at the hub — purchasing will open later."
      filters={parseFilters(params)}
    />
  );
}
