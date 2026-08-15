import { ALL_COLORS } from "@/lib/constants/colors";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils/cn";
import Link from "next/link";

export function ShopByColor() {
  return (
    <section className="py-10 md:py-28">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">The palette</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Find Your Colour</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Every shade from the catalog flyer — muted, fabric-inspired, made to sit together.
            </p>
          </div>
          <Link href="/colors" className={cn(buttonVariants({ variant: "secondary" }))}>
            View all colours
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-4 sm:grid-cols-5">
          {ALL_COLORS.map((color) => (
            <Link
              key={color.slug}
              href={`/shop?color=${color.slug}`}
              className="group flex flex-col gap-3"
            >
              <span
                className="block aspect-square w-full border border-black/5 shadow-soft transition-transform duration-500 group-hover:scale-[1.04]"
                style={{ background: color.hex }}
                aria-hidden
              />
              <span className="text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                {color.name}
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
