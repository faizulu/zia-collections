import { ProductGallery } from "@/components/products/product-gallery";
import { ProductInfo } from "@/components/products/product-info";
import { ProductGrid } from "@/components/products/product-card";
import { Container } from "@/components/ui/container";
import { features } from "@/lib/constants/features";
import { siteConfig } from "@/lib/constants/site";
import { getAllProducts, getProductBySlug, getProductsBySlugs } from "@/services/productService";
import type { PageSlugProps } from "@/lib/types/pages";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: Omit<PageSlugProps, "searchParams">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: PageSlugProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const related = await getProductsBySlugs(product.relatedSlugs ?? []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((image) => image.src).filter(Boolean),
    brand: { "@type": "Brand", name: siteConfig.name },
    ...(features.ecommerce
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: product.currency,
            price: product.price,
            availability:
              product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
          },
        }
      : {}),
  };

  return (
    <Container className="py-8 md:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery product={product} />
        <ProductInfo product={product} />
      </div>
      {related.length ? (
        <section className="mt-20">
          <h2 className="font-serif text-3xl">You may also like</h2>
          <div className="mt-8">
            <ProductGrid products={related} />
          </div>
        </section>
      ) : null}
    </Container>
  );
}
