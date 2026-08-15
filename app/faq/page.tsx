import { PolicyPage } from "@/components/content/policy-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <PolicyPage title="FAQ">
      <p>
        <strong className="text-foreground">Can I buy online?</strong>
        <br />
        Not yet. This site is a lookbook of the Zia catalog. Enquire on WhatsApp or visit the hub.
      </p>
      <p>
        <strong className="text-foreground">What is in the catalog?</strong>
        <br />
        Hijabs, abayas, jilbab, Malaysian makhana, nosepiece, namaz rumali, hijab caps, prayer essentials, cord sets and pins.
      </p>
      <p>
        <strong className="text-foreground">How do I choose a size?</strong>
        <br />
        Packs and ages are listed as on the catalog (12 pcs, 6 pcs, singles, 3 pcs, 2 pcs, adults 20–60 yrs, kids 3–18 yrs). Chat with Zia on WhatsApp for a specific piece.
      </p>
      <p>
        <strong className="text-foreground">Are fabric compositions listed?</strong>
        <br />
        Only fabric names from the printed catalog are shown. Composition is added when the hub provides it.
      </p>
    </PolicyPage>
  );
}
