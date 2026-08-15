import { siteConfig } from "@/lib/constants/site";

export function getWhatsAppUrl(message: string) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function productHelpMessage(productName: string) {
  return `Hello Zia, I would like help choosing a size for ${productName}.`;
}
