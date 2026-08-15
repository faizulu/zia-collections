import { ProductFilters, SortSelect } from "@/components/products/product-filters";
import { ProductGrid } from "@/components/products/product-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Container } from "@/components/ui/container";
import { features } from "@/lib/constants/features";
import type { ProductCategory, ProductFilters as Filters } from "@/lib/types/product";
import { getFilteredProducts } from "@/services/productService";

export async function CatalogView({
  title,
  subtitle,
  filters,
  hideCategory,
}: {
  title: string;
  subtitle?: string;
  filters: Filters;
  hideCategory?: boolean;
}) {
  const result = await getFilteredProducts(filters);
  return (
    <Container className="py-6 md:py-16">
      <div className="mb-5 max-w-2xl md:mb-10">
        <p className="eyebrow">{features.ecommerce ? "Shop" : "Lookbook"}</p>
        <h1 className="mt-2 font-serif text-3xl md:mt-3 md:text-5xl">{title}</h1>
        {subtitle ? <p className="mt-2 text-sm leading-6 text-muted md:mt-3 md:leading-7">{subtitle}</p> : null}
        <p className="mt-2 text-xs uppercase tracking-[0.16em] text-muted-soft md:mt-4">
          {result.total} {result.total === 1 ? "style" : "styles"}
        </p>
      </div>
      <div className="flex flex-col gap-5 lg:flex-row lg:gap-10">
        <ProductFilters
          filters={filters}
          hideCategory={hideCategory}
          priceBounds={{ min: result.minPrice, max: result.maxPrice }}
        />
        <div className="min-w-0 w-full flex-1">
          <div className="mb-6 hidden justify-end lg:flex">
            <SortSelect filters={filters} />
          </div>
          {result.products.length ? (
            <ProductGrid products={result.products} />
          ) : (
            <EmptyState
              title="We couldn't find that style."
              body="Try another colour, fabric or category — or browse the full collection."
              href="/shop"
              cta="Browse all"
            />
          )}
        </div>
      </div>
    </Container>
  );
}

export function catalogMetadata(category?: ProductCategory) {
  const titles: Record<string, string> = {
    abayas: "Abayas",
    hijabs: "Hijabs",
    jilbab: "Jilbab",
    makhana: "Malaysian Makhana",
    niqab: "Nosepiece Collection",
    rumali: "Namaz Rumali",
    caps: "Hijab Caps",
    prayer: "Prayer Essentials",
    "cord-sets": "Women Cord Sets",
    pins: "Hijab Pins",
  };
  return category ? titles[category] ?? "Lookbook" : "Lookbook";
}
