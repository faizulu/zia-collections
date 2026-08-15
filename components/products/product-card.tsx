import { Badge } from "@/components/ui/badge";
import { ProductMedia } from "@/components/products/product-media";
import { features } from "@/lib/constants/features";
import { Price } from "@/components/ui/price";
import { WishlistButton } from "@/components/products/wishlist-button";
import type { Product } from "@/lib/types/product";
import Link from "next/link";

function leadImages(product: Product) {
  const photos = product.images.filter((image) => image.src);
  return {
    primary: photos[0] ?? product.images[0],
    hover: photos[1] ?? product.images[1] ?? photos[0] ?? product.images[0],
  };
}

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { primary, hover } = leadImages(product);

  return (
    <article className="group">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-surface">
          <div className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-0">
            <ProductMedia product={product} image={primary} priority={priority} />
          </div>
          <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <ProductMedia product={product} image={hover} />
          </div>
          {features.ecommerce ? (
            <WishlistButton
              productId={product.id}
              productName={product.name}
              className="absolute right-3 top-3 z-10"
            />
          ) : null}
          {product.badge ? (
            <Badge className="absolute left-3 top-3 z-10">{product.badge}</Badge>
          ) : null}
        </div>
        <div className="pt-3">
          <h3 className="font-serif text-[1.05rem] leading-snug md:text-lg">{product.name}</h3>
          <p className="mt-1 text-[0.7rem] uppercase tracking-[0.16em] text-muted">{product.fabric}</p>
          <div className="mt-2 flex items-center justify-between gap-3">
            {features.ecommerce ? (
              <Price price={product.price} compareAtPrice={product.compareAtPrice} />
            ) : (
              <p className="text-[0.7rem] uppercase tracking-[0.14em] text-muted-soft">
                {product.colors.length} {product.colors.length === 1 ? "Colour" : "Colours"}
              </p>
            )}
          </div>
          <div className="mt-2 flex gap-1.5">
            {product.colors.slice(0, 6).map((color) => (
              <span
                key={color.id}
                title={color.name}
                className="size-3 rounded-full border border-black/10"
                style={{ background: color.hex }}
              />
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-2.5 gap-y-7 md:grid-cols-3 md:gap-x-6 md:gap-y-10 lg:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} priority={index < 4} />
      ))}
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div>
      <div className="aspect-[3/4] animate-pulse bg-accent-soft/35" />
      <div className="mt-3 h-4 w-2/3 animate-pulse bg-accent-soft/35" />
      <div className="mt-2 h-3 w-1/3 animate-pulse bg-accent-soft/25" />
    </div>
  );
}
