import { SizeGuideContent } from "@/components/size-guide/size-guide-content";
import { Container } from "@/components/ui/container";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Size Guide" };

export default function SizeGuidePage() {
  return (
    <Container className="max-w-4xl py-12 md:py-16">
      <p className="eyebrow">Fit</p>
      <h1 className="mt-3 font-serif text-4xl">How to measure</h1>
      <div className="mt-10">
        <SizeGuideContent />
      </div>
    </Container>
  );
}
