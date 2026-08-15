"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { formatPrice } from "@/lib/utils/format";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { cartSubtotal, useCartStore } from "@/stores/cart-store";
import { createOrder } from "@/services/orderService";
import type { CheckoutPayload } from "@/lib/types/cart";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function CheckoutForm() {
  const hydrated = useHydrated();
  const items = useCartStore((state) => state.items);
  const clear = useCartStore((state) => state.clear);
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!hydrated) return <div className="h-80 animate-pulse bg-surface" />;
  if (!items.length) {
    return (
      <EmptyState
        title="Your Zia bag is waiting."
        body="Add a piece before checking out."
        href="/shop"
        cta="Continue Shopping"
      />
    );
  }

  const subtotal = cartSubtotal(items);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const data = new FormData(event.currentTarget);
    const payload: CheckoutPayload = {
      customerName: String(data.get("customerName")),
      phone: String(data.get("phone")),
      email: String(data.get("email")),
      address: String(data.get("address")),
      city: String(data.get("city")),
      state: String(data.get("state")),
      pincode: String(data.get("pincode")),
      country: String(data.get("country") || "India"),
      paymentMethod: String(data.get("paymentMethod")) as CheckoutPayload["paymentMethod"],
      notes: String(data.get("notes") || ""),
    };
    try {
      const order = await createOrder(payload, items);
      sessionStorage.setItem("zia-last-order", JSON.stringify(order));
      clear();
      router.push(`/checkout/success?order=${order.id}`);
    } catch {
      setError("We couldn't place this mock order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-4">
        <h2 className="font-serif text-2xl">Your details</h2>
        <Field label="Customer name" name="customerName" required />
        <Field label="Phone" name="phone" type="tel" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Address" name="address" required />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="City" name="city" required />
          <Field label="State" name="state" required />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Pincode" name="pincode" required />
          <Field label="Country" name="country" defaultValue="India" required />
        </div>
        <fieldset className="space-y-3 pt-4">
          <legend className="eyebrow">Payment method</legend>
          <label className="flex items-center gap-3 text-sm">
            <input type="radio" name="paymentMethod" value="cod" defaultChecked className="accent-accent" />
            Pay on delivery
          </label>
          <label className="flex items-center gap-3 text-sm">
            <input type="radio" name="paymentMethod" value="online" className="accent-accent" />
            Online payment — mock flow, gateway to be connected
          </label>
        </fieldset>
        {error ? <p className="text-sm text-error">{error}</p> : null}
      </div>
      <aside className="h-fit border border-border bg-surface p-6">
        <h2 className="font-serif text-2xl">Order summary</h2>
        <ul className="mt-6 space-y-3 text-sm">
          {items.map((item) => (
            <li key={item.id} className="flex justify-between gap-4">
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex justify-between border-t border-border pt-4 font-medium">
          <span>Total</span>
          <span>{formatPrice(subtotal)}</span>
        </p>
        <p className="mt-3 text-xs leading-6 text-muted">
          Shipping cost will appear here once the store confirms its rates. Payment is currently a mock checkout.
        </p>
        <Button type="submit" className="mt-6 w-full" disabled={submitting}>
          {submitting ? "Placing order…" : "Place order"}
        </Button>
      </aside>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted">{label}</span>
      <Input name={name} type={type} required={required} defaultValue={defaultValue} />
    </label>
  );
}
