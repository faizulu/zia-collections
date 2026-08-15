import { fabricStories } from "@/lib/data/fabrics";
import { Container } from "@/components/ui/container";
import { getAllProducts } from "@/services/productService";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Fabric designs",
  description: "Every Zia fabric listed in the catalog — Nida, Parada, Zoom, Firdous, TikTok, cotton, chiffon, georgette, shimmer, organza, jersey, lycra and hosiery.",
};

export default async function FabricsPage() {
  const products = await getAllProducts();

  return (
    <Container className="py-12 md:py-16">
      <p className="eyebrow">The cloth</p>
      <h1 className="mt-3 max-w-2xl font-serif text-4xl md:text-5xl">All fabric designs</h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
        Fabrics as printed in the Zia catalog. Abayas: Nida, Parada, Zoom, Firdous, TikTok, Imported. Hijabs: Cotton, Chiffon, Georgette, Shimmer, Organza, Jersey. Rumali: Cotton, Lycra, Hosiery. No extra composition claims.
      </p>

      <div className="mt-14 space-y-16">
        {fabricStories.map((fabric) => {
          const colours = uniqueColours(
            products.filter((product) => matchesFabric(product.fabric, fabric.slug)),
          );
          return (
            <article key={fabric.slug} className="grid gap-8 border-t border-border pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <Link href={`/shop?fabric=${fabric.slug}`} className="relative aspect-[16/10] overflow-hidden bg-surface">
                <Image
                  src={fabric.image}
                  alt={`${fabric.name} fabric`}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </Link>
              <div>
                <p className="eyebrow">{fabric.number} · {fabric.pattern}</p>
                <h2 className="mt-3 font-serif text-3xl md:text-4xl">{fabric.name}</h2>
                <p className="mt-3 text-sm leading-7 text-muted">{fabric.summary}</p>
                <p className="mt-4 text-[0.7rem] uppercase tracking-[0.16em] text-muted-soft">
                  {fabric.label} · {fabric.uses.join(" · ")}
                </p>
                {colours.length ? (
                  <div className="mt-6">
                    <p className="eyebrow mb-3">Colours in this fabric</p>
                    <ul className="flex flex-wrap gap-3">
                      {colours.map((colour) => (
                        <li key={colour.slug} className="flex items-center gap-2">
                          <span className="size-5 border border-black/10" style={{ background: colour.hex }} />
                          <span className="text-xs tracking-wide">{colour.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <Link href={`/shop?fabric=${fabric.slug}`} className="mt-6 inline-block text-xs uppercase tracking-[0.18em] text-accent">
                  See pieces in {fabric.name}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </Container>
  );
}

function matchesFabric(name: string, slug: string) {
  const fabric = name.toLowerCase();
  if (slug === "nida") {
    return fabric === "nida" || fabric === "premium nida";
  }
  return fabric.includes(slug.replaceAll("-", " "));
}

function uniqueColours(products: Awaited<ReturnType<typeof getAllProducts>>) {
  const map = new Map<string, { slug: string; name: string; hex: string }>();
  for (const product of products) {
    for (const colour of product.colors) {
      map.set(colour.slug, { slug: colour.slug, name: colour.name, hex: colour.hex });
    }
  }
  return [...map.values()];
}
