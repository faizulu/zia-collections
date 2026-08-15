import { OCCASIONS } from "@/lib/constants/site";
import { Container, SectionHeading } from "@/components/ui/container";
import Image from "next/image";
import Link from "next/link";

const images: Record<string, string> = {
  regular: "/images/occasions/everyday.jpg",
  party: "/images/occasions/wedding.jpg",
  office: "/images/occasions/office.jpg",
  prayer: "/images/occasions/ramadan.jpg",
};

export function ShopByOccasion() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading title="Worn for" subtitle="Party wear, regular wear, office and prayer — as listed in the catalog." />
        <div className="mt-12 flex gap-4 overflow-x-auto pb-2 hide-scrollbar md:grid md:grid-cols-4 lg:grid-cols-7 md:overflow-visible">
          {OCCASIONS.map((occasion) => (
            <Link
              key={occasion.slug}
              href={`/shop?occasion=${occasion.slug}`}
              className="group min-w-[160px]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={images[occasion.slug]}
                  alt={`${occasion.name} modestwear`}
                  fill
                  sizes="160px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="mt-3 text-[0.72rem] uppercase tracking-[0.18em]">{occasion.name}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
