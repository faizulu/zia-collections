import { PolicyPage } from "@/components/content/policy-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Returns" };

export default function ReturnsPage() {
  return (
    <PolicyPage title="Returns">
      <p>Return and exchange terms will be published here once confirmed by the store.</p>
      <p>Until then, please treat this page as a placeholder.</p>
    </PolicyPage>
  );
}
