import { PolicyPage } from "@/components/content/policy-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Shipping" };

export default function ShippingPage() {
  return (
    <PolicyPage title="Shipping">
      <p>Shipping methods, regions and timeframes will be published here once confirmed by the store.</p>
      <p>No shipping prices have been invented for this first version.</p>
    </PolicyPage>
  );
}
