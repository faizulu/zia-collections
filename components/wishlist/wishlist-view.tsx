"use client";

import { ProductGrid } from "@/components/products/product-card";
import { EmptyState } from "@/components/ui/empty-state";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import type { Product } from "@/lib/types/product";
import { useWishlistStore } from "@/stores/wishlist-store";
import { useCartStore } from "@/stores/cart-store";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function WishlistView({ products }: { products: Product[] }) {
  const hydrated = useHydrated();
  const ids = useWishlistStore((state) => state.ids);
  const addItem = useCartStore((state) => state.addItem);
  const saved = products.filter((product) => ids.includes(product.id));

  if (!hydrated) return <div className="h-64 animate-pulse bg-surface" />;

  if (!saved.length) {
    return (
      <EmptyState
        title="Save what you love."
        body="Your favorite Zia pieces will appear here."
        href="/shop"
        cta="Explore the collection"
      />
    );
  }

  return (
    <div>
      <div className="mb-8">
        <Button
          variant="secondary"
          onClick={() => {
            saved.forEach((product) => {
              const color = product.colors[0];
              addItem({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                image: product.images[0],
                colorId: color.id,
                colorName: color.name,
                colorHex: color.hex,
                size: product.sizes[0],
                length: product.lengths?.[0],
              });
            });
            toast("Moved saved pieces to your bag");
          }}
        >
          Move all to cart
        </Button>
      </div>
      <ProductGrid products={saved} />
    </div>
  );
}
