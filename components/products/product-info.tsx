"use client";

import { SizeGuideContent } from "@/components/size-guide/size-guide-content";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Price } from "@/components/ui/price";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { features } from "@/lib/constants/features";
import { siteConfig } from "@/lib/constants/site";
import type { Product } from "@/lib/types/product";
import { cn } from "@/lib/utils/cn";
import { getWhatsAppUrl, productHelpMessage } from "@/lib/utils/whatsapp";
import { useCartStore } from "@/stores/cart-store";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export function ProductInfo({ product }: { product: Product }) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const [colorId, setColorId] = useState(product.colors[0]?.id);
  const [size, setSize] = useState(product.sizes[0]);
  const [length, setLength] = useState(product.lengths?.[0]);
  const [quantity, setQuantity] = useState(1);
  const color = product.colors.find((item) => item.id === colorId) ?? product.colors[0];
  const inStock = product.stock > 0 && color?.inStock;

  function addToBag() {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      colorId: color.id,
      colorName: color.name,
      colorHex: color.hex,
      size,
      length,
      quantity,
    });
    toast("Added to your bag");
  }

  const enquireMessage = color
    ? `Hello Zia, I would like to know more about ${product.name} in ${color.name}.`
    : productHelpMessage(product.name);
  const whatsapp = getWhatsAppUrl(enquireMessage);

  return (
    <div>
      <p className="eyebrow">{product.subcategory ?? product.category}</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">{product.name}</h1>
      {features.ecommerce ? (
        <div className="mt-4">
          <Price price={product.price} compareAtPrice={product.compareAtPrice} className="text-base" />
        </div>
      ) : null}
      <p className="mt-2 text-[0.7rem] uppercase tracking-[0.16em] text-muted">{product.fabric}</p>
      <p className="mt-5 text-sm leading-7 text-muted">{product.description}</p>

      <fieldset className="mt-8">
        <legend className="eyebrow mb-3">Colour — {color?.name}</legend>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setColorId(item.id)}
              aria-label={item.name}
              aria-pressed={item.id === colorId}
              className={cn(
                "size-8 border",
                item.id === colorId ? "border-foreground" : "border-transparent outline outline-1 outline-border",
              )}
              style={{ background: item.hex }}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="mb-3 flex w-full items-center justify-between">
          <span className="eyebrow">Size</span>
          <Dialog>
            <DialogTrigger className="text-xs uppercase tracking-[0.16em] text-accent">
              Size guide
            </DialogTrigger>
            <DialogContent title="Size Guide">
              <SizeGuideContent compact />
            </DialogContent>
          </Dialog>
        </legend>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSize(item)}
              className={cn(
                "min-w-12 border px-3 py-2 text-xs tracking-[0.12em]",
                size === item ? "border-foreground bg-foreground text-background" : "border-border",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>

      {product.lengths?.length ? (
        <fieldset className="mt-6">
          <legend className="eyebrow mb-3">Length</legend>
          <div className="flex flex-wrap gap-2">
            {product.lengths.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setLength(item)}
                className={cn(
                  "min-w-12 border px-3 py-2 text-xs tracking-[0.12em]",
                  length === item ? "border-foreground bg-foreground text-background" : "border-border",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {features.ecommerce ? (
        <>
          <div className="mt-6">
            <p className="eyebrow mb-3">Quantity</p>
            <div className="inline-flex border border-border">
              <button type="button" className="px-4 py-3" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity">
                –
              </button>
              <span className="min-w-8 py-3 text-center text-sm">{quantity}</span>
              <button type="button" className="px-4 py-3" onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity">
                +
              </button>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button disabled={!inStock} onClick={addToBag} className="flex-1">
              {inStock ? "Add to Cart" : "Out of Stock"}
            </Button>
            <Button
              variant="secondary"
              disabled={!inStock}
              className="flex-1"
              onClick={() => {
                addToBag();
                router.push("/checkout");
              }}
            >
              Buy Now
            </Button>
          </div>
        </>
      ) : (
        <div className="mt-8 space-y-4">
          <a
            href={whatsapp ?? "#"}
            onClick={(event) => {
              if (!siteConfig.whatsappNumber) {
                event.preventDefault();
                toast("Add NEXT_PUBLIC_WHATSAPP_NUMBER to enable WhatsApp enquiries.");
              }
            }}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 bg-foreground px-6 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-background"
          >
            <MessageCircle size={16} />
            Enquire about this piece
          </a>
          <p className="text-xs leading-6 text-muted">
            Purchasing will open later. For now, this is a lookbook — ask Zia about fabric, colour and size.
          </p>
          <Link href="/fabrics" className="block text-xs uppercase tracking-[0.16em] text-accent">
            View fabric designs
          </Link>
        </div>
      )}

      {features.ecommerce ? (
        <a
          href={whatsapp ?? "#"}
          onClick={(event) => {
            if (!siteConfig.whatsappNumber) {
              event.preventDefault();
              toast("Add NEXT_PUBLIC_WHATSAPP_NUMBER to enable WhatsApp assistance.");
            }
          }}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-sm text-muted hover:text-foreground"
        >
          <MessageCircle size={16} />
          Need help choosing a size? Chat with Zia
        </a>
      ) : null}

      <Accordion type="multiple" className="mt-10" defaultValue={["fabric"]}>
        {product.fabricDetails?.name ? (
          <AccordionItem value="fabric" title="Fabric">
            {product.fabricDetails.name}
          </AccordionItem>
        ) : null}
        {product.fabricDetails?.feel ? (
          <AccordionItem value="feel" title="Feel">
            {product.fabricDetails.feel}
          </AccordionItem>
        ) : null}
        {product.fit ? <AccordionItem value="fit" title="Fit">{product.fit}</AccordionItem> : null}
        {product.coverage ? (
          <AccordionItem value="coverage" title="Coverage">
            {product.coverage}
          </AccordionItem>
        ) : null}
        {product.careInstructions || product.fabricDetails?.care ? (
          <AccordionItem value="care" title="Care">
            {product.careInstructions ?? product.fabricDetails?.care}
          </AccordionItem>
        ) : null}
      </Accordion>
    </div>
  );
}
