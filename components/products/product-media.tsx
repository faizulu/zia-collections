"use client";

import { ProductVisual } from "@/components/products/product-visual";
import type { Product, ProductImage } from "@/lib/types/product";
import { cn } from "@/lib/utils/cn";
import Image from "next/image";

export function ProductMedia({
  product,
  image,
  className,
  sizes = "(min-width: 1024px) 25vw, 50vw",
  priority = false,
}: {
  product: Product;
  image?: ProductImage;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (image?.src) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn(
          image.src.endsWith(".png") && image.src.includes("/catalog/")
            ? "object-contain bg-surface"
            : "object-cover",
          className,
        )}
      />
    );
  }

  return <ProductVisual product={product} kind={image?.kind ?? "front"} className={cn("h-full w-full", className)} />;
}
