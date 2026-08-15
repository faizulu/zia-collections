import { EmptyState } from "@/components/ui/empty-state";

export default function NotFound() {
  return (
    <EmptyState
      title="We couldn't find that style."
      body="The page may have moved. Browse the collection instead."
      href="/shop"
      cta="Shop Zia"
    />
  );
}
