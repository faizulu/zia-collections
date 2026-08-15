"use client";

import { FilterCheck } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  COLOR_FAMILIES,
  FABRICS,
  OCCASIONS,
} from "@/lib/constants/site";
import { features } from "@/lib/constants/features";
import type { ProductCategory, ProductFilters } from "@/lib/types/product";
import { filtersToQuery } from "@/lib/utils/filters";
import { SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const CATEGORIES: { slug: ProductCategory; name: string }[] = [
  { slug: "abayas", name: "Abayas" },
  { slug: "hijabs", name: "Hijabs" },
  { slug: "jilbab", name: "Jilbab" },
  { slug: "makhana", name: "Makhana" },
  { slug: "prayer", name: "Prayer" },
  { slug: "niqab", name: "Nosepiece" },
  { slug: "caps", name: "Caps" },
  { slug: "pins", name: "Pins" },
];

export function ProductFilters({
  filters,
  priceBounds,
  hideCategory = false,
}: {
  filters: ProductFilters;
  priceBounds: { min: number; max: number };
  hideCategory?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="mb-4 flex w-full shrink-0 items-center justify-between gap-3 lg:hidden">
        <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>
          <SlidersHorizontal size={14} />
          Filter
        </Button>
        <SortSelect filters={filters} />
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 bg-background p-5 lg:hidden">
          <div className="mb-6 flex items-center justify-between">
            <p className="font-serif text-2xl">Filters</p>
            <button type="button" aria-label="Close filters" onClick={() => setOpen(false)}>
              <X />
            </button>
          </div>
          <div className="h-[calc(100%-80px)] overflow-y-auto">
            <FilterGroups filters={filters} priceBounds={priceBounds} hideCategory={hideCategory} />
          </div>
        </div>
      ) : null}
      <aside className="hidden w-56 shrink-0 lg:block">
        <FilterGroups filters={filters} priceBounds={priceBounds} hideCategory={hideCategory} />
      </aside>
    </>
  );
}

function FilterGroups({
  filters,
  priceBounds,
  hideCategory,
}: {
  filters: ProductFilters;
  priceBounds: { min: number; max: number };
  hideCategory?: boolean;
}) {
  const sizes = [
      "12 pcs",
      "6 pcs",
      "Single",
      "3 pcs",
      "2 pcs",
      "Adults 20–60 yrs",
      "Kids 3–18 yrs",
      "Enquire",
    ];

  return (
    <div className="space-y-8">
      {!hideCategory ? (
        <Group title="Category">
          {CATEGORIES.map((item) => (
            <Toggle key={item.slug} filters={filters} field="category" value={item.slug} label={item.name} exclusive />
          ))}
        </Group>
      ) : null}
      <Group title="Size">
        {sizes.map((size) => (
          <Toggle key={size} filters={filters} field="sizes" value={size} label={size} />
        ))}
      </Group>
      <Group title="Color">
        {COLOR_FAMILIES.map((color) => (
          <Toggle key={color.slug} filters={filters} field="colors" value={color.slug} label={color.name} />
        ))}
      </Group>
      <Group title="Fabric">
        {FABRICS.map((fabric) => (
          <Toggle key={fabric.slug} filters={filters} field="fabrics" value={fabric.slug} label={fabric.name} />
        ))}
      </Group>
      <Group title="Occasion">
        {OCCASIONS.map((occasion) => (
          <Toggle key={occasion.slug} filters={filters} field="occasions" value={occasion.slug} label={occasion.name} />
        ))}
      </Group>
      {features.ecommerce ? (
        <>
          <Group title="Price">
            <PriceInputs filters={filters} bounds={priceBounds} />
          </Group>
          <Group title="Availability">
            <Toggle filters={filters} field="availability" value="in-stock" label="In Stock" exclusive />
            <Toggle filters={filters} field="availability" value="out-of-stock" label="Out of Stock" exclusive />
          </Group>
        </>
      ) : null}
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow mb-3">{title}</p>
      <div>{children}</div>
    </div>
  );
}

function Toggle({
  filters,
  field,
  value,
  label,
  exclusive,
}: {
  filters: ProductFilters;
  field: keyof ProductFilters;
  value: string;
  label: string;
  exclusive?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const current = filters[field];
  const selected = exclusive
    ? current === value
    : Array.isArray(current) && (current as string[]).includes(value);

  return (
    <FilterCheck
      label={label}
      checked={Boolean(selected)}
      onChange={() => {
        const next: ProductFilters = { ...filters };
        if (exclusive) {
          next[field] = selected ? undefined : (value as never);
        } else {
          const list = Array.isArray(current) ? [...current] : [];
          next[field] = (
            selected ? list.filter((item) => item !== value) : [...list, value]
          ) as never;
        }
        const params = filtersToQuery(next);
        const query = params.toString();
        router.push(query ? `${pathname}?${query}` : pathname);
      }}
    />
  );
}

function PriceInputs({
  filters,
  bounds,
}: {
  filters: ProductFilters;
  bounds: { min: number; max: number };
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [min, setMin] = useState(String(filters.minPrice ?? bounds.min));
  const [max, setMax] = useState(String(filters.maxPrice ?? bounds.max));

  function apply() {
    const params = filtersToQuery({
      ...filters,
      minPrice: Number(min) || bounds.min,
      maxPrice: Number(max) || bounds.max,
    });
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <input
          aria-label="Minimum price"
          type="number"
          min={bounds.min}
          max={bounds.max}
          value={min}
          onChange={(event) => setMin(event.target.value)}
          className="h-10 w-full border border-border bg-surface-elevated px-2 text-sm"
        />
        <span className="text-muted">–</span>
        <input
          aria-label="Maximum price"
          type="number"
          min={bounds.min}
          max={bounds.max}
          value={max}
          onChange={(event) => setMax(event.target.value)}
          className="h-10 w-full border border-border bg-surface-elevated px-2 text-sm"
        />
      </div>
      <button type="button" onClick={apply} className="text-xs uppercase tracking-[0.16em] text-accent">
        Apply price
      </button>
    </div>
  );
}

export function SortSelect({ filters }: { filters: ProductFilters }) {
  const router = useRouter();
  const pathname = usePathname();
  return (
    <label className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted">
      Sort
      <select
        className="h-9 border border-border bg-transparent px-2 text-foreground"
        value={filters.sort ?? "featured"}
        onChange={(event) => {
          const params = filtersToQuery({
            ...filters,
            sort: event.target.value as ProductFilters["sort"],
          });
          router.push(`${pathname}?${params.toString()}`);
        }}
      >
        <option value="featured">Featured</option>
        <option value="newest">Newest</option>
        {features.ecommerce ? (
          <>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </>
        ) : null}
        <option value="name">Name</option>
      </select>
    </label>
  );
}
