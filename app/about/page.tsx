import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/constants/site";
import { cn } from "@/lib/utils/cn";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Zia Collections — Your Modesty Hub.",
};

export default function AboutPage() {
  return (
    <Container className="max-w-3xl py-16 md:py-24">
      <p className="eyebrow">Our hub</p>
      <h1 className="mt-4 font-serif text-4xl md:text-5xl">Your Modesty Hub</h1>
      <div className="mt-8 space-y-6 text-sm leading-8 text-muted md:text-base">
        <p>
          Zia Collections is a modestwear hub for hijabs, abayas, jilbab, Malaysian makhana, prayer essentials and accessories.
        </p>
        <p>
          This website is a lookbook of the catalog — fabrics, styles and packs as listed at the hub. Purchasing will open later.
        </p>
        <p>{siteConfig.hubNote}</p>
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/lookbook" className={cn(buttonVariants())}>
          Open the lookbook
        </Link>
        <Link href="/contact" className={cn(buttonVariants({ variant: "secondary" }))}>
          Enquire
        </Link>
      </div>
    </Container>
  );
}
