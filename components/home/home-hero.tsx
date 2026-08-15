import { ArabicBurst } from "@/components/home/arabic-burst";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import Image from "next/image";
import Link from "next/link";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <ArabicBurst />

      <div className="relative z-10 lg:grid lg:min-h-[calc(100dvh-6rem)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
        <div className="px-4 pt-2 pb-0 text-center lg:px-12 lg:py-16 lg:text-left">
          <p className="eyebrow">Your Modesty Hub</p>
          <h1 className="mt-1 font-serif text-[2.05rem] font-bold leading-[1.05] md:mt-4 md:text-6xl">
            Zia Collections
          </h1>
          <p className="mt-2 hidden max-w-md font-kufi text-sm leading-7 text-muted lg:mt-4 lg:block lg:text-base">
            Premium kids organza hijabs, Malaysian makhana, abayas and prayer essentials — a detailed lookbook from the Zia hub.
          </p>
          <div className="mt-6 hidden flex-wrap gap-3 lg:flex">
            <Link href="/product/kids-organza-hijab" className={cn(buttonVariants())}>
              Kids organza hijabs
            </Link>
            <Link href="/lookbook" className={cn(buttonVariants({ variant: "secondary" }))}>
              Open the lookbook
            </Link>
          </div>
        </div>

        <div className="mt-1 grid grid-cols-[1.2fr_0.9fr] items-end gap-0 px-1 lg:mt-0 lg:h-full lg:px-4 lg:pb-6">
          <Link href="/product/kids-organza-hijab" className="relative block">
            <Image
              src="/images/editorial/hero-kids-organza.png"
              alt="Premium kids organza hijab in sage green, three-quarter view"
              width={1024}
              height={1536}
              priority
              quality={100}
              unoptimized
              sizes="(min-width: 1024px) 40vw, 60vw"
              className="h-auto w-full object-contain object-bottom"
            />
            <div className="absolute inset-x-2 bottom-2 text-right lg:inset-x-4 lg:bottom-4">
              <p className="font-kufi text-[0.7rem] text-foreground">Premium</p>
              <p className="font-serif text-[1.35rem] font-bold leading-[1.05] text-foreground md:text-3xl">
                Kids Organza Hijabs
              </p>
              <p className="mt-0.5 font-kufi text-[0.65rem] tracking-[0.12em] text-muted">
                150 × 50 cm
              </p>
            </div>
          </Link>
          <Link href="/product/malaysian-makhana-kids" className="mb-[6%] block">
            <Image
              src="/images/editorial/hero-kids-makhana.png"
              alt="Kids Malaysian makhana in dusty rose, three-quarter view"
              width={1024}
              height={1536}
              priority
              quality={100}
              unoptimized
              sizes="(min-width: 1024px) 28vw, 40vw"
              className="h-auto w-full object-contain object-bottom"
            />
          </Link>
        </div>

        <div className="flex gap-2 px-4 pt-3 pb-[5.5rem] lg:hidden">
          <Link href="/product/kids-organza-hijab" className={cn(buttonVariants(), "flex-1")}>
            Organza hijabs
          </Link>
          <Link href="/lookbook" className={cn(buttonVariants({ variant: "secondary" }), "flex-1")}>
            Lookbook
          </Link>
        </div>
      </div>
    </section>
  );
}
