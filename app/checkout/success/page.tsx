import { CommercePaused } from "@/components/content/commerce-paused";
import { Container } from "@/components/ui/container";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutSuccessPage() {
  return (
    <Container>
      <CommercePaused />
    </Container>
  );
}
