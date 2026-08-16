"use client";

import { cn } from "@/lib/utils/cn";
import { BookOpen, Home, Search, Sparkles, User } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const tabs = [
  { href: "/", label: "Home", icon: Home },
  { href: "/abayas", label: "Abayas", icon: Sparkles },
  { href: "/lookbook", label: "Lookbook", icon: BookOpen },
  { href: "/search", label: "Search", icon: Search, search: true },
  { href: "/contact", label: "Enquire", icon: User },
];

export function MobileNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 z-40 overflow-visible border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <ul className="grid grid-cols-5">
        {tabs.map((tab) => {
          const active = pathname === tab.href;
          const Icon = tab.icon;
          return (
            <li key={tab.href} className="overflow-visible">
              <Link
                href={tab.href}
                onClick={(event) => {
                  if (tab.search) {
                    event.preventDefault();
                    router.push("/search");
                  }
                }}
                className={cn(
                  "relative flex min-h-[3.75rem] flex-col items-center justify-center gap-1 overflow-visible px-1 pt-2.5 pb-2 text-[0.62rem] uppercase tracking-[0.14em]",
                  active ? "text-foreground" : "text-muted",
                )}
              >
                <Icon size={18} strokeWidth={1.75} className="shrink-0" />
                <span className="leading-none">{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
