import { fabricStories, type FabricStory as FabricStoryItem } from "@/lib/data/fabrics";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils/cn";
import Image from "next/image";
import Link from "next/link";

export function FabricStory() {
  const nida = fabricStories.find((item) => item.slug === "nida")!;
  const georgette = fabricStories.find((item) => item.slug === "georgette")!;
  const chiffon = fabricStories.find((item) => item.slug === "chiffon")!;
  const cotton = fabricStories.find((item) => item.slug === "cotton")!;

  return (
    <section className="relative overflow-hidden bg-surface py-10 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          background:
            "radial-gradient(ellipse at 12% 20%, color-mix(in srgb, var(--accent-soft) 45%, transparent), transparent 42%), radial-gradient(ellipse at 88% 80%, color-mix(in srgb, var(--rose) 22%, transparent), transparent 40%)",
        }}
      />

      <Container className="relative">
        <div className="flex flex-col gap-8 border-b border-border/80 pb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">The fabrics</p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight md:text-5xl">
              Feel the Difference
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-muted md:text-right md:text-base">
            Abaya fabrics and hijab fabrics exactly as listed in the Zia catalog.
            <Link href="/fabrics" className="mt-3 block text-[0.7rem] uppercase tracking-[0.18em] text-accent">
              See every fabric design
            </Link>
          </p>
        </div>

        <div className="mt-10 grid gap-3 md:h-[min(78vh,760px)] md:grid-cols-12 md:grid-rows-2">
          <FabricPanel
            fabric={nida}
            featured
            className="min-h-[440px] md:col-span-7 md:row-span-2 md:min-h-0"
          />
          <FabricPanel fabric={georgette} className="min-h-[260px] md:col-span-5 md:min-h-0" />
          <div className="grid gap-3 sm:grid-cols-2 md:col-span-5 md:h-full">
            <FabricPanel fabric={chiffon} className="min-h-[240px] md:h-full md:min-h-0" />
            <FabricPanel fabric={cotton} className="min-h-[240px] md:h-full md:min-h-0" />
          </div>
        </div>
      </Container>
    </section>
  );
}

function FabricPanel({
  fabric,
  className,
  featured = false,
}: {
  fabric: FabricStoryItem;
  className?: string;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/shop?fabric=${fabric.slug}`}
      className={cn("group relative isolate block overflow-hidden bg-foreground/5", className)}
    >
      <Image
        src={fabric.image}
        alt={`${fabric.name} fabric`}
        fill
        sizes={featured ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 42vw, 100vw"}
        className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/10 transition-colors duration-500 group-hover:from-black/70" />
      <div className="absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-40 [background:radial-gradient(circle_at_30%_20%,white,transparent_36%)]" />

      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 md:p-6">
        <span className="text-[0.65rem] tracking-[0.28em] text-white/80">{fabric.number}</span>
        <span className="text-[0.62rem] uppercase tracking-[0.22em] text-white/70">
          {fabric.label}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
        <h3
          className={cn(
            "font-serif text-white",
            featured ? "text-4xl md:text-5xl" : "text-2xl md:text-3xl",
          )}
        >
          {fabric.name}
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-white/80">{fabric.summary}</p>
        <span className="mt-4 inline-flex translate-y-1 items-center gap-2 text-[0.68rem] uppercase tracking-[0.22em] text-white/0 transition-all duration-500 group-hover:translate-y-0 group-hover:text-white">
          View this fabric
          <span aria-hidden className="block h-px w-8 bg-white/80" />
        </span>
      </div>
    </Link>
  );
}
