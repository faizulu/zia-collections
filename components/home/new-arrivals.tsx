import { ProductGrid } from "@/components/products/product-card";
import { buttonVariants } from "@/components/ui/button";
import { Container, SectionHeading } from "@/components/ui/container";
import { cn } from "@/lib/utils/cn";
import { getNewArrivals } from "@/services/productService";
import Link from "next/link";

export async function NewArrivals() {
  const products = await getNewArrivals(8);
  return (
    <section className="py-8 md:py-16">
      <Container>
        <SectionHeading
          title="From the lookbook"
          subtitle="Styles from the Zia catalog — fabric and colour before price."
        />
        <div className="mt-12">
          <ProductGrid products={products} />
        </div>
        <div className="mt-10 text-center">
          <Link href="/lookbook" className={cn(buttonVariants({ variant: "secondary" }))}>
            Open the lookbook
          </Link>
        </div>
      </Container>
    </section>
  );
}
