import { CatalogView } from "@/components/products/catalog-view";
import type { PageSearchProps } from "@/lib/types/pages";
import { parseFilters } from "@/lib/utils/filters";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Malaysian Makhana",
  description: "Malaysian makhana for adults 20–60 yrs and kids 3–18 yrs.",
};

export default async function MakhanaPage({ searchParams }: PageSearchProps) {
  const params = await searchParams;
  return (
    <CatalogView
      title="Malaysian Makhana"
      subtitle="Adults 20–60 yrs and kids 3–18 yrs, as listed in the Zia catalog."
      filters={parseFilters(params, { category: "makhana" })}
      hideCategory
    />
  );
}
