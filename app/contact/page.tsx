"use client";

import { LunaraCredit } from "@/components/brand/lunara-credit";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/lib/constants/site";
import { getWhatsAppUrl } from "@/lib/utils/whatsapp";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    toast("Message saved locally. Connect an inbox to receive enquiries.");
  }

  const whatsapp = getWhatsAppUrl("Hello Zia, I have a question.");

  return (
    <Container className="max-w-3xl py-16">
      <p className="eyebrow">Reach us</p>
      <h1 className="mt-3 font-serif text-4xl">Contact</h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
        WhatsApp {siteConfig.whatsappDisplay}. Instagram @{siteConfig.instagramHandle}. {siteConfig.hubNote}
      </p>
      {sent ? (
        <p className="mt-10 font-serif text-2xl">Thank you. We&apos;ll be in touch.</p>
      ) : (
        <form onSubmit={onSubmit} className="mt-10 space-y-4">
          <label className="block">
            <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">Name</span>
            <Input name="name" required />
          </label>
          <label className="block">
            <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">Email</span>
            <Input name="email" type="email" required />
          </label>
          <label className="block">
            <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">Message</span>
            <textarea
              name="message"
              required
              rows={5}
              className="w-full border border-border bg-surface-elevated p-4 text-sm"
            />
          </label>
          <Button type="submit">Send message</Button>
        </form>
      )}
      <a
        href={whatsapp ?? "#"}
        onClick={(event) => {
          if (!siteConfig.whatsappNumber) {
            event.preventDefault();
            toast("Add NEXT_PUBLIC_WHATSAPP_NUMBER to enable WhatsApp.");
          }
        }}
        className="mt-8 inline-block text-sm text-accent"
      >
        Chat on WhatsApp — {siteConfig.whatsappDisplay}
      </a>
      <section className="mt-16 border-t border-border pt-10">
        <p className="eyebrow">Studio</p>
        <h2 className="mt-3 font-serif text-3xl">Built by Lunara</h2>
        <p className="mt-3 max-w-md text-sm leading-7 text-muted">
          This lookbook was designed and developed by Lunara.
        </p>
        <LunaraCredit className="mt-6 inline-flex items-center gap-3" />
      </section>
    </Container>
  );
}
