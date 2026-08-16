"use client";

import { BrandLogo } from "@/components/brand/brand-logo";
import { SearchOverlay } from "@/components/navigation/search-overlay";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { mainNav } from "@/lib/constants/navigation";
import { cn } from "@/lib/utils/cn";
import { Menu, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function SiteHeader() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 overflow-visible transition-all duration-300",
          solid
            ? "border-b border-border/70 bg-background/95 backdrop-blur-md"
            : "border-b border-transparent bg-background",
        )}
      >
        <div className="mx-auto grid min-h-[5.5rem] max-w-7xl grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] items-center px-2 py-2 md:flex md:min-h-[6.5rem] md:justify-between md:px-8">
          <button
            type="button"
            aria-label="Open menu"
            className="flex size-10 items-center justify-center md:hidden"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} />
          </button>

          <div className="flex justify-center md:justify-start">
            <BrandLogo />
          </div>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[0.72rem] uppercase tracking-[0.2em] transition-colors hover:text-accent",
                  pathname === item.href ? "text-foreground" : "text-muted",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-1 md:gap-2">
            <button
              type="button"
              aria-label="Search"
              className="flex size-10 items-center justify-center"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={18} />
            </button>
            <Link
              href="/contact"
              className="hidden text-[0.68rem] uppercase tracking-[0.18em] text-muted hover:text-foreground md:inline"
            >
              Enquire
            </Link>
          </div>
        </div>
      </header>
      <SearchOverlay open={searchOpen} onOpenChange={setSearchOpen} />
      <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />
    </>
  );
}
