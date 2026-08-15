import { lookbookSections } from "@/lib/data/lookbook";
import { Container } from "@/components/ui/container";
import Image from "next/image";
import Link from "next/link";

export function LookbookIndex() {
  return (
    <section className="py-10 md:py-28">
      <Container>
        <div className="max-w-2xl">
          <p className="eyebrow">The catalog</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">A detailed lookbook</h2>
          <p className="mt-4 text-sm leading-7 text-muted">
            Every category from the Zia Collections catalog — fabrics, styles and packs as listed at the hub. No prices yet.
          </p>
        </div>
        <div className="mt-8 grid gap-px bg-border md:grid-cols-2">
          {lookbookSections.map((section) => (
            <Link
              key={section.slug}
              href={section.href}
              className="group grid gap-0 bg-background sm:grid-cols-2"
            >
              <div className="relative min-h-[200px] overflow-hidden md:min-h-[240px]">
                <Image
                  src={section.image}
                  alt={section.alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center px-4 py-5 md:px-6 md:py-8">
                <p className="eyebrow">{section.facts.slice(0, 2).join(" · ")}</p>
                <h3 className="mt-3 font-serif text-3xl">{section.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{section.intro}</p>
                {section.fabrics ? (
                  <p className="mt-4 text-[0.68rem] uppercase tracking-[0.14em] text-muted-soft">
                    {section.fabrics.join(" · ")}
                  </p>
                ) : (
                  <ul className="mt-4 space-y-1 text-sm text-muted">
                    {section.facts.map((fact) => (
                      <li key={fact}>{fact}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
