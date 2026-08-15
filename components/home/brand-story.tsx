import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/constants/site";
import { cn } from "@/lib/utils/cn";
import Link from "next/link";

export function BrandStory() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-2xl px-6 py-12 text-center md:py-28">
        <p className="eyebrow">Our hub</p>
        <h2 className="mt-4 font-serif text-4xl font-medium">Your Modesty Hub</h2>
        <p className="mt-6 text-sm leading-8 text-muted md:text-base">
          Zia Collections is a modestwear hub for hijabs, abayas, jilbab, Malaysian makhana, prayer essentials and accessories.
          {" "}
          {siteConfig.hubNote}
        </p>
        <Link href="/about" className={cn(buttonVariants({ variant: "secondary" }), "mt-8 inline-flex")}>
          Discover Zia
        </Link>
      </div>
    </section>
  );
}
