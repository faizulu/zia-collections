import { Container } from "@/components/ui/container";
import { ProductCardSkeleton } from "@/components/products/product-card";

export default function Loading() {
  return (
    <Container className="py-16">
      <div className="h-10 w-48 animate-pulse bg-accent-soft/40" />
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </Container>
  );
}
