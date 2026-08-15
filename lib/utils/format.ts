import { siteConfig } from "@/lib/constants/site";

export function formatPrice(amount: number, currency = siteConfig.currency) {
  return new Intl.NumberFormat(siteConfig.locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function uniqueId(parts: Array<string | number>) {
  return parts.join("::");
}
