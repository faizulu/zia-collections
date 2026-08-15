import { CatalogView } from "@/components/products/catalog-view";
import type { PageSearchProps } from "@/lib/types/pages";
import { parseFilters } from "@/lib/utils/filters";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Abayas",
  description: "Party wear, regular wear, piping, zipper and shrug style abayas from Zia Collections.",
};

export default async function AbayasPage({ searchParams }: PageSearchProps) {
  const params = await searchParams;
  return (
    <CatalogView
      title="Abayas"
      subtitle="Party wear, regular wear, piping, zipper and shrug style. Fabrics: Nida, Parada, Zoom, Firdous, TikTok and imported."
      filters={parseFilters(params, { category: "abayas" })}
      hideCategory
    />
  );
}
