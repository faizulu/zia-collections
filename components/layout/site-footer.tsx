import { BrandLogo } from "@/components/brand/brand-logo";
import { LunaraCredit } from "@/components/brand/lunara-credit";
import { footerNav } from "@/lib/constants/navigation";
import { siteConfig } from "@/lib/constants/site";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-surface pb-[calc(5.75rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4 md:px-8">
        <div>
          <BrandLogo size="footer" />
          <p className="mt-5 max-w-xs text-sm leading-7 text-muted">
            Modest fashion, thoughtful fabrics and graceful silhouettes. Your modesty hub.
          </p>
        </div>
        <FooterColumn title="The collection" links={footerNav.collection} />
        <FooterColumn title="The House" links={footerNav.house} />
        <FooterColumn title="Policies" links={footerNav.policies} />
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs tracking-wide text-muted md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} {siteConfig.name}</p>
          <a href={siteConfig.instagramUrl} className="hover:text-foreground">
            @{siteConfig.instagramHandle}
          </a>
        </div>
      </div>
      <div className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-7xl justify-center px-5 py-7 md:px-8">
          <LunaraCredit className="inline-flex items-center gap-3 overflow-visible" />
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="eyebrow mb-4">{title}</p>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-muted hover:text-foreground">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
