"use client";

import { EmptyState } from "@/components/ui/empty-state";
import { formatPrice } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { cartSubtotal, useCartStore } from "@/stores/cart-store";
import { buttonVariants } from "@/components/ui/button";
import { ProductVisual } from "@/components/products/product-visual";
import type { Product } from "@/lib/types/product";
import Link from "next/link";
import Image from "next/image";

export function CartView() {
  const hydrated = useHydrated();
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  if (!hydrated) {
    return <div className="h-64 animate-pulse bg-surface" />;
  }

  if (!items.length) {
    return (
      <EmptyState
        title="Your Zia bag is waiting."
        body="When you find a piece you love, it will live here until you're ready."
        href="/shop"
        cta="Continue Shopping"
      />
    );
  }

  const subtotal = cartSubtotal(items);

  return (
    <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">
      <ul className="divide-y divide-border">
        {items.map((item) => (
          <li key={item.id} className="flex gap-4 py-6">
            <Link href={`/product/${item.slug}`} className="relative h-32 w-24 shrink-0 overflow-hidden bg-surface">
              {item.image?.src ? (
                <Image src={item.image.src} alt={item.image.alt} fill className="object-cover" sizes="96px" />
              ) : (
                <ProductVisual
                  product={
                    {
                      name: item.name,
                      category: "abayas",
                      colors: [{ id: item.colorId, name: item.colorName, slug: item.colorId, hex: item.colorHex, family: "brown", inStock: true }],
                    } as Product
                  }
                  className="h-full w-full"
                />
              )}
            </Link>
            <div className="flex flex-1 flex-col">
              <div className="flex justify-between gap-4">
                <div>
                  <Link href={`/product/${item.slug}`} className="font-serif text-xl">
                    {item.name}
                  </Link>
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">
                    {item.colorName} · {item.size}
                    {item.length ? ` · Length ${item.length}` : ""}
                  </p>
                </div>
                <p className="text-sm">{formatPrice(item.price * item.quantity)}</p>
              </div>
              <div className="mt-auto flex items-center justify-between">
                <div className="inline-flex border border-border">
                  <button type="button" className="px-3 py-2" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease">
                    –
                  </button>
                  <span className="px-2 py-2 text-sm">{item.quantity}</span>
                  <button type="button" className="px-3 py-2" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase">
                    +
                  </button>
                </div>
                <button type="button" onClick={() => removeItem(item.id)} className="text-xs uppercase tracking-[0.16em] text-muted">
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <aside className="h-fit border border-border bg-surface p-6">
        <h2 className="font-serif text-2xl">Order summary</h2>
        <p className="mt-6 flex justify-between text-sm">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </p>
        <p className="mt-3 flex justify-between text-sm text-muted">
          <span>Shipping</span>
          <span>Calculated at checkout</span>
        </p>
        <p className="mt-4 border-t border-border pt-4 text-[0.7rem] leading-6 text-muted">
          A free-shipping threshold can be added here once the store confirms it. No amount has been invented.
        </p>
        <p className="mt-6 flex justify-between font-medium">
          <span>Total</span>
          <span>{formatPrice(subtotal)}</span>
        </p>
        <Link href="/checkout" className={cn(buttonVariants(), "mt-6 flex")}>
          Proceed to Checkout
        </Link>
        <Link href="/shop" className="mt-4 block text-center text-xs uppercase tracking-[0.16em] text-muted">
          Continue Shopping
        </Link>
      </aside>
    </div>
  );
}
