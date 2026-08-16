import { siteConfig } from "@/lib/constants/site";
import { cn } from "@/lib/utils/cn";
import Image from "next/image";
import Link from "next/link";

export function BrandLogo({
  className,
  size = "header",
}: {
  className?: string;
  size?: "header" | "footer" | "menu";
}) {
  if (size === "header") {
    return (
      <Link
        href="/"
        className={cn("inline-flex shrink-0 items-center gap-3", className)}
        aria-label={`${siteConfig.name} home`}
      >
        <span className="relative block h-16 w-16 shrink-0 overflow-visible md:h-[4.75rem] md:w-[4.75rem]">
          <Image
            src={siteConfig.logo.emblem}
            alt=""
            fill
            unoptimized
            priority
            sizes="76px"
            className="object-contain object-center"
          />
        </span>
        <span className="leading-none">
          <span className="block font-serif text-[1.7rem] font-bold leading-none md:text-3xl">
            Zia
          </span>
          <span className="mt-1 block font-kufi text-[0.62rem] uppercase tracking-[0.18em] text-muted">
            Collections
          </span>
        </span>
      </Link>
    );
  }

  const sizes = {
    menu: { width: 200, height: 135, className: "h-14 w-auto" },
    footer: { width: 176, height: 192, className: "h-[7.5rem] w-auto" },
  };
  const current = sizes[size];
  const src = size === "footer" ? siteConfig.logo.src : siteConfig.logo.emblem;

  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label={`${siteConfig.name} home`}
    >
      <Image
        src={src}
        alt="Zia Collections — Hijab, Abaya, Accessories"
        width={current.width}
        height={current.height}
        className={cn("object-contain object-left", current.className)}
        priority
      />
    </Link>
  );
}
