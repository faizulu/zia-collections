"use client";

import { POPULAR_SEARCHES } from "@/lib/constants/site";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { useSearchStore } from "@/stores/search-store";
import { searchProducts } from "@/services/productService";
import type { Product } from "@/lib/types/product";
import { ProductMedia } from "@/components/products/product-media";
import * as Dialog from "@radix-ui/react-dialog";
import { Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export function SearchOverlay({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const hydrated = useHydrated();
  const recent = useSearchStore((state) => state.recent);
  const addRecent = useSearchStore((state) => state.addRecent);
  const clearRecent = useSearchStore((state) => state.clearRecent);

  useEffect(() => {
    if (!open) return;
    const handle = window.setTimeout(async () => {
      const next = query.trim() ? await searchProducts(query, 6) : [];
      setResults(next);
    }, 160);
    return () => window.clearTimeout(handle);
  }, [query, open]);

  const showEmpty = query.trim().length > 1 && results.length === 0;

  const suggestions = useMemo(
    () => (hydrated ? recent : []),
    [hydrated, recent],
  );

  function go(value: string) {
    const q = value.trim();
    if (!q) return;
    addRecent(q);
    onOpenChange(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/25" />
        <Dialog.Content className="fixed inset-x-0 top-0 z-50 max-h-[92vh] overflow-y-auto bg-background shadow-soft">
          <Dialog.Title className="sr-only">Search Zia Collections</Dialog.Title>
          <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-5">
            <Search size={18} className="text-muted" />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") go(query);
              }}
              placeholder="Search abayas, hijabs, colours, fabrics…"
              className="h-12 flex-1 bg-transparent text-base outline-none placeholder:text-muted-soft"
            />
            <Dialog.Close className="p-2" aria-label="Close search">
              <X size={18} />
            </Dialog.Close>
          </div>
          <div className="mx-auto max-w-3xl border-t border-border px-4 py-6">
            {showEmpty ? (
              <div className="py-10 text-center">
                <p className="font-serif text-2xl">We couldn&apos;t find that style.</p>
                <p className="mt-2 text-sm text-muted">Try a colour, fabric, or category — like “black abaya”.</p>
              </div>
            ) : results.length > 0 ? (
              <ul className="space-y-3">
                {results.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/product/${product.slug}`}
                      onClick={() => {
                        addRecent(query);
                        onOpenChange(false);
                      }}
                      className="flex gap-4 py-2 hover:bg-surface"
                    >
                      <div className="relative h-20 w-16 overflow-hidden bg-surface">
                        <ProductMedia product={product} image={product.images[0]} sizes="64px" />
                      </div>
                      <div>
                        <p className="font-serif text-lg">{product.name}</p>
                        <p className="text-xs uppercase tracking-[0.16em] text-muted">{product.fabric}</p>
                        <p className="mt-1 text-sm text-muted">
                          {product.colors.length} {product.colors.length === 1 ? "colour" : "colours"}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
                <li>
                  <button type="button" className="text-xs uppercase tracking-[0.18em] text-accent" onClick={() => go(query)}>
                    View all results
                  </button>
                </li>
              </ul>
            ) : (
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <p className="eyebrow mb-3">Recent searches</p>
                  {suggestions.length ? (
                    <>
                      <ul className="space-y-2">
                        {suggestions.map((item) => (
                          <li key={item}>
                            <button type="button" onClick={() => go(item)} className="text-sm hover:text-accent">
                              {item}
                            </button>
                          </li>
                        ))}
                      </ul>
                      <button type="button" onClick={clearRecent} className="mt-3 text-xs text-muted">
                        Clear
                      </button>
                    </>
                  ) : (
                    <p className="text-sm text-muted">Your recent searches will appear here.</p>
                  )}
                </div>
                <div>
                  <p className="eyebrow mb-3">Popular searches</p>
                  <ul className="space-y-2">
                    {POPULAR_SEARCHES.map((item) => (
                      <li key={item}>
                        <button type="button" onClick={() => go(item)} className="text-sm hover:text-accent">
                          {item}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
