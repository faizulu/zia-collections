"use client";

import { siteConfig } from "@/lib/constants/site";
import { getWhatsAppUrl } from "@/lib/utils/whatsapp";
import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { toast } from "sonner";

export function WhatsAppButton({ productName }: { productName?: string }) {
  const pathname = usePathname();
  const hideOnCheckout = pathname.startsWith("/checkout");
  if (hideOnCheckout) return null;

  const message = productName
    ? `Hello Zia, I would like help choosing a size for ${productName}.`
    : "Hello Zia, I would like to know more about a piece from the lookbook.";

  return (
    <a
      href={getWhatsAppUrl(message) ?? "#"}
      onClick={(event) => {
        if (!siteConfig.whatsappNumber) {
          event.preventDefault();
          toast("Add NEXT_PUBLIC_WHATSAPP_NUMBER to enable WhatsApp chat.");
        }
      }}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Zia on WhatsApp"
      className="fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] right-4 z-40 flex size-12 items-center justify-center bg-[#5B7F5A] text-white shadow-soft md:bottom-6 md:right-6"
    >
      <MessageCircle size={20} />
    </a>
  );
}
