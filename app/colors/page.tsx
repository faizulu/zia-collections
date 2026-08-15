import { ALL_COLORS } from "@/lib/constants/colors";
import { Container } from "@/components/ui/container";
import { getAllProducts } from "@/services/productService";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Colours",
  description: "Colours from the Zia catalog — black, mauve, dusty pink, cream, brown, tan, navy, pink and blue.",
};

export default async function ColorsPage() {
  const products = await getAllProducts();

  return (
    <Container className="py-12 md:py-16">
      <p className="eyebrow">The palette</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">All colours</h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
        Colours shown on the Zia catalog flyer. Each shade links to lookbook pieces in that tone.
      </p>

      <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {ALL_COLORS.map((colour, index) => {
          const usedIn = products.filter((product) =>
            product.colors.some((item) => item.slug === colour.slug),
          );
          const fabrics = [...new Set(usedIn.map((product) => product.fabric))];
          return (
            <li key={colour.slug}>
              <Link href={`/shop?color=${colour.slug}`} className="group block">
                <span
                  className="block aspect-[5/4] border border-black/5 shadow-soft transition-transform duration-500 group-hover:scale-[1.02]"
                  style={{ background: colour.hex }}
                />
                <p className="mt-4 text-[0.65rem] tracking-[0.22em] text-muted">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-1 font-serif text-2xl">{colour.name}</h2>
                <p className="mt-2 text-xs leading-6 text-muted">
                  {fabrics.length ? fabrics.join(" · ") : "Shown across the lookbook"}
                </p>
              </Link>
            </li>
          );
        })}
      </ol>
    </Container>
  );
}
