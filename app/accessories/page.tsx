import { CatalogView } from "@/components/products/catalog-view";
import type { PageSearchProps } from "@/lib/types/pages";
import { parseFilters } from "@/lib/utils/filters";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessories",
  description: "Nosepiece, namaz rumali, hijab caps and hijab pins from Zia Collections.",
};

export default async function AccessoriesPage({ searchParams }: PageSearchProps) {
  const params = await searchParams;
  return (
    <CatalogView
      title="Accessories"
      subtitle="Nosepiece collection, namaz rumali, hijab caps and hijab pins — as listed in the Zia catalog."
      filters={parseFilters(params, { category: ["niqab", "rumali", "caps", "pins"] })}
    />
  );
}
