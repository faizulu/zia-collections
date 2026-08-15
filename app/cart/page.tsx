import { CommercePaused } from "@/components/content/commerce-paused";
import { Container } from "@/components/ui/container";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <Container>
      <CommercePaused />
    </Container>
  );
}
