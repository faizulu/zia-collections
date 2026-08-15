"use client";

import { uniqueId } from "@/lib/utils/format";
import type { CartItem } from "@/lib/types/cart";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "id" | "quantity"> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const id = uniqueId([item.productId, item.colorId, item.size, item.length ?? ""]);
        const existing = get().items.find((entry) => entry.id === id);
        if (existing) {
          set({
            items: get().items.map((entry) =>
              entry.id === id
                ? { ...entry, quantity: entry.quantity + (item.quantity ?? 1) }
                : entry,
            ),
          });
          return;
        }
        set({
          items: [...get().items, { ...item, id, quantity: item.quantity ?? 1 }],
        });
      },
      removeItem: (id) => set({ items: get().items.filter((item) => item.id !== id) }),
      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          set({ items: get().items.filter((item) => item.id !== id) });
          return;
        }
        set({
          items: get().items.map((item) => (item.id === id ? { ...item, quantity } : item)),
        });
      },
      clear: () => set({ items: [] }),
    }),
    { name: "zia-cart" },
  ),
);

export function cartCount(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function cartSubtotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
