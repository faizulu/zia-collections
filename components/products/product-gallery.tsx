"use client";

import { ProductMedia } from "@/components/products/product-media";
import type { Product } from "@/lib/types/product";
import { cn } from "@/lib/utils/cn";
import { useState } from "react";

export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const image = product.images[active];

  return (
    <div className="grid gap-3 lg:grid-cols-[72px_1fr]">
      <div className="order-2 flex gap-2 overflow-x-auto lg:order-1 lg:flex-col">
        {product.images.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(index)}
            className={cn(
              "relative h-20 w-16 shrink-0 overflow-hidden border lg:h-auto lg:w-full lg:aspect-[3/4]",
              index === active ? "border-foreground" : "border-transparent",
            )}
            aria-label={item.alt}
          >
            <ProductMedia product={product} image={item} sizes="72px" />
          </button>
        ))}
      </div>
      <button
        type="button"
        className="relative order-1 aspect-[3/4] cursor-zoom-in overflow-hidden bg-surface lg:order-2"
        onClick={() => setZoom(true)}
        aria-label={`Zoom ${image.alt}`}
      >
        <ProductMedia product={product} image={image} sizes="(min-width: 1024px) 50vw, 100vw" priority />
      </button>
      {zoom ? (
        <button
          type="button"
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-6"
          onClick={() => setZoom(false)}
          aria-label="Close zoomed image"
        >
          <div className="relative h-[86vh] w-full max-w-3xl overflow-hidden">
            <ProductMedia product={product} image={image} sizes="80vw" />
          </div>
        </button>
      ) : null}
    </div>
  );
}
