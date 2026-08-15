import { CatalogView } from "@/components/products/catalog-view";
import type { PageSearchProps } from "@/lib/types/pages";
import { parseFilters } from "@/lib/utils/filters";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hijabs",
  description: "Hijabs in 12 pcs, 6 pcs or singles — cotton, chiffon, georgette, shimmer, organza and jersey.",
};

export default async function HijabsPage({ searchParams }: PageSearchProps) {
  const params = await searchParams;
  return (
    <CatalogView
      title="Hijabs"
      subtitle="12 pcs, 6 pcs or singles. Cotton, chiffon, georgette, shimmer, organza and jersey. Zera, Moja, Solo Women, Vienpolo and imported."
      filters={parseFilters(params, { category: "hijabs" })}
      hideCategory
    />
  );
}
