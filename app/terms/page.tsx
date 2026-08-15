import { PolicyPage } from "@/components/content/policy-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <PolicyPage title="Terms">
      <p>Website terms of use will be published here once confirmed by the store.</p>
    </PolicyPage>
  );
}
