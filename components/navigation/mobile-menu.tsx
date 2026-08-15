"use client";

import { BrandLogo } from "@/components/brand/brand-logo";
import { LunaraCredit } from "@/components/brand/lunara-credit";
import { buttonVariants } from "@/components/ui/button";
import { mobileMenuNav } from "@/lib/constants/navigation";
import { siteConfig } from "@/lib/constants/site";
import { cn } from "@/lib/utils/cn";
import { getWhatsAppUrl } from "@/lib/utils/whatsapp";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import Link from "next/link";

const highlights = [
  { href: "/hijabs", label: "Hijabs" },
  { href: "/abayas", label: "Abayas" },
  { href: "/makhana", label: "Makhana" },
  { href: "/lookbook", label: "Lookbook" },
];

export function MobileMenu({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const whatsapp = getWhatsAppUrl("Hello Zia, I would like to know more about the lookbook.");

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/30" />
        <Dialog.Content className="fixed inset-y-0 left-0 z-50 flex w-[min(92vw,380px)] flex-col overflow-y-auto bg-background shadow-soft">
          <div className="flex items-center justify-between px-5 pt-4">
            <BrandLogo size="header" />
            <Dialog.Close aria-label="Close menu" className="p-2">
              <X size={18} />
            </Dialog.Close>
          </div>
          <Dialog.Title className="sr-only">Menu</Dialog.Title>

          <div className="mx-5 mt-5 border border-border bg-surface px-4 py-5">
            <p className="eyebrow">Your Modesty Hub</p>
            <p className="mt-2 font-serif text-2xl font-bold leading-tight">
              Hijab · Abaya · Accessories
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">{siteConfig.hubNote}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {highlights.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => onOpenChange(false)}
                  className="border border-border px-3 py-1.5 font-kufi text-[0.68rem] uppercase tracking-[0.12em]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <a
                href={whatsapp ?? "#"}
                className={cn(buttonVariants({ size: "sm" }), "flex-1")}
              >
                WhatsApp
              </a>
              <Link
                href="/contact"
                onClick={() => onOpenChange(false)}
                className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "flex-1")}
              >
                Enquire
              </Link>
            </div>
          </div>

          <nav className="mt-4 flex flex-1 flex-col px-5">
            {mobileMenuNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onOpenChange(false)}
                className="border-b border-border py-3.5 font-serif text-xl"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="border-t border-border px-5 py-5">
            <LunaraCredit className="inline-flex items-center gap-3" />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
