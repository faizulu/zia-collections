import { EmptyState } from "@/components/ui/empty-state";

export function CommercePaused() {
  return (
    <EmptyState
      title="Purchasing will open later."
      body="This is a lookbook first. Browse the catalog, fabrics and colours, then enquire with Zia."
      href="/lookbook"
      cta="Open the lookbook"
    />
  );
}
