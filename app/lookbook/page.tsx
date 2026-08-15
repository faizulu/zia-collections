import { lookbookSections } from "@/lib/data/lookbook";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/constants/site";
import { cn } from "@/lib/utils/cn";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lookbook",
  description: "The detailed Zia Collections lookbook — Your Modesty Hub.",
};

export default function LookbookPage() {
  return (
    <Container className="py-8 md:py-16">
      <header className="border-b border-border pb-8 text-center">
        <p className="font-kufi text-[0.7rem] tracking-[0.28em] text-muted">✦ &nbsp; ✦</p>
        <h1 className="mt-3 font-serif text-4xl font-bold md:text-6xl">Zia Collections</h1>
        <p className="mt-3 font-kufi text-sm uppercase tracking-[0.22em] text-muted">
          Your Modesty Hub
        </p>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted">
          The catalog in words — fabrics, styles and packs as listed at the hub. No prices yet.
        </p>
      </header>

      <ol className="mt-2 divide-y divide-border">
        {lookbookSections.map((section, index) => (
          <li key={section.slug}>
            <Link
              href={section.href}
              className="grid gap-3 py-7 md:grid-cols-[7rem_1fr] md:gap-10 md:py-9"
            >
              <p className="font-kufi text-[0.68rem] tracking-[0.18em] text-muted-soft">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div>
                <h2 className="font-serif text-3xl font-bold md:text-4xl">{section.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{section.intro}</p>
                <p className="mt-3 font-kufi text-[0.78rem] leading-6 text-foreground">
                  {section.facts.join("  ·  ")}
                </p>
                {section.fabrics ? (
                  <p className="mt-2 text-[0.7rem] uppercase tracking-[0.14em] text-muted-soft">
                    {section.fabrics.join(" · ")}
                  </p>
                ) : null}
              </div>
            </Link>
          </li>
        ))}
      </ol>

      <footer className="mt-4 border-t border-border py-10 text-center">
        <p className="font-kufi text-sm text-foreground">{siteConfig.hubNote}</p>
        <p className="mt-3 text-sm text-muted">
          Instagram @{siteConfig.instagramHandle}
          <span className="mx-2">·</span>
          WhatsApp {siteConfig.whatsappDisplay}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className={cn(buttonVariants())}>
            Browse every piece
          </Link>
          <a
            href={siteConfig.instagramUrl}
            className={cn(buttonVariants({ variant: "secondary" }))}
          >
            @{siteConfig.instagramHandle}
          </a>
        </div>
      </footer>
    </Container>
  );
}
