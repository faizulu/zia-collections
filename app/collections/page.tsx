import { Container } from "@/components/ui/container";
import { getCollections } from "@/services/categoryService";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore the Zia Collections lookbook — abayas, hijabs, makhana, prayer and accessories.",
};

export default async function CollectionsPage() {
  const collections = await getCollections();
  return (
    <Container className="py-12 md:py-16">
      <p className="eyebrow">The edit</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">Collections</h1>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {collections.map((collection) => (
          <Link key={collection.slug} href={`/collections/${collection.slug}`} className="group">
            <div className="relative aspect-[16/10] overflow-hidden bg-surface">
              {collection.image ? (
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-0 p-6 text-white">
                <p className="text-[0.68rem] uppercase tracking-[0.2em] text-white/80">{collection.eyebrow}</p>
                <h2 className="mt-2 font-serif text-3xl">{collection.name}</h2>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
