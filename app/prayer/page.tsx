import { CatalogView } from "@/components/products/catalog-view";
import type { PageSearchProps } from "@/lib/types/pages";
import { parseFilters } from "@/lib/utils/filters";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prayer Essentials",
  description: "Prayer dress for kids and adults, tasbeeh box and prayer mats.",
};

export default async function PrayerPage({ searchParams }: PageSearchProps) {
  const params = await searchParams;
  return (
    <CatalogView
      title="Prayer Essentials"
      subtitle="Prayer dress (kids & adults), tasbeeh box and prayer mats."
      filters={parseFilters(params, { category: "prayer" })}
      hideCategory
    />
  );
}
