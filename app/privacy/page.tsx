import { PolicyPage } from "@/components/content/policy-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <PolicyPage title="Privacy">
      <p>A full privacy policy will replace this placeholder after legal review.</p>
      <p>This lookbook stores recent searches in your browser only. Purchasing is not open yet.</p>
    </PolicyPage>
  );
}
