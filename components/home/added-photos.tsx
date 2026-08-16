import { ProductCard } from "@/components/products/product-card";
import { Container } from "@/components/ui/container";
import { getProductsBySlugs } from "@/services/productService";

const ADDED_PHOTO_SLUGS = [
  "luch-extra-flap-nosepiece",
  "niqab-13x15",
  "stripes-latkan-nakab",
  "zigzag-handwork-nakab",
  "tie-hijab-cap",
  "volumiser-hijab-cap",
  "prayer-dress-adults",
];

export async function AddedPhotos() {
  const products = await getProductsBySlugs(ADDED_PHOTO_SLUGS);
  if (!products.length) return null;

  return (
    <section className="py-10 md:py-20">
      <Container>
        <p className="eyebrow">Just added</p>
        <h2 className="mt-3 font-serif text-4xl md:text-5xl">Your new pieces</h2>
        <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
          The photos you sent — Luch extra flap, 13×15, latkan, zig-zag nakab, MOJA tie-back, lace volumiser, and the embroidered khimar set.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-x-2.5 gap-y-7 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 4} />
          ))}
        </div>
      </Container>
    </section>
  );
}
