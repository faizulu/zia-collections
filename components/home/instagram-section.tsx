import { instagramPosts } from "@/lib/data/instagram";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/constants/site";
import { cn } from "@/lib/utils/cn";
import Image from "next/image";

export function InstagramSection() {
  const [hero, wide, ...tiles] = instagramPosts;

  return (
    <section className="py-10 md:py-28">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">From the studio</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Follow the Zia Journey</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              A lookbook from @_z.i.a_collections — hijabs, abayas and the colours of the Zia hub.
            </p>
          </div>
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: "secondary" }))}
          >
            @{siteConfig.instagramHandle}
          </a>
        </div>

        <div className="mt-12 grid gap-3 md:grid-cols-12 md:grid-rows-2 md:h-[min(78vh,740px)]">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="group relative min-h-[320px] overflow-hidden md:col-span-7 md:row-span-2 md:min-h-0"
          >
            <Image src={hero.src} alt={hero.alt} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
            <p className="absolute bottom-5 left-5 font-serif text-2xl text-white">{hero.title}</p>
          </a>
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="group relative min-h-[220px] overflow-hidden md:col-span-5 md:min-h-0"
          >
            <Image src={wide.src} alt={wide.alt} fill sizes="40vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <p className="absolute bottom-4 left-4 text-[0.68rem] uppercase tracking-[0.16em] text-white">
              {wide.title}
            </p>
          </a>
          <div className="grid grid-cols-2 gap-3 md:col-span-5 md:h-full">
            {tiles.map((shot) => (
              <a
                key={shot.src}
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative min-h-[160px] overflow-hidden md:h-full md:min-h-0"
              >
                <Image src={shot.src} alt={shot.alt} fill sizes="20vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <p className="absolute bottom-3 left-3 text-[0.62rem] uppercase tracking-[0.14em] text-white">
                  {shot.title}
                </p>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
