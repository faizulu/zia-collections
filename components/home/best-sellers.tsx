import { ProductCard } from "@/components/products/product-card";
import { Container, SectionHeading } from "@/components/ui/container";
import { getBestSellers } from "@/services/productService";

export async function BestSellers() {
  const products = await getBestSellers(8);
  return (
    <section className="py-8 md:py-16">
      <Container>
        <SectionHeading title="Loved by Zia Women" />
        <div className="mt-12 flex gap-4 overflow-x-auto pb-4 hide-scrollbar md:grid md:grid-cols-4 md:overflow-visible">
          {products.map((product) => (
            <div key={product.id} className="min-w-[220px] md:min-w-0">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
