import { Container, SectionHeading } from "@/components/ui/container";
import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    href: "/abayas",
    title: "Abayas",
    subtitle: "Party, regular, piping, zipper, shrug",
    image: "/images/categories/women.jpg",
    alt: "Black zipper abaya from the Zia lookbook",
  },
  {
    href: "/hijabs",
    title: "Hijabs",
    subtitle: "12 pcs, 6 pcs or singles",
    image: "/images/categories/hijabs.jpg",
    alt: "Mauve and dusty rose hijabs from the Zia lookbook",
  },
  {
    href: "/makhana",
    title: "Makhana",
    subtitle: "Adults 20–60 yrs · Kids 3–18 yrs",
    image: "/images/editorial/mother-daughter.jpg",
    alt: "Adult and kids Malaysian makhana in dusty rose",
  },
  {
    href: "/fabrics",
    title: "Fabrics",
    subtitle: "Nida, chiffon, georgette, cotton",
    image: "/images/fabrics/nida.jpg",
    alt: "Nida fabric from the Zia catalog",
  },
];

export function ExploreZia() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading title="Start with the cloth" subtitle="Abayas and hijabs first, then the fabrics and colours listed in the catalog." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <Link key={card.href} href={card.href} className="group relative block aspect-[3/4] overflow-hidden">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="font-serif text-2xl">{card.title}</p>
                <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-white/80">
                  {card.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
