import type { CartItem, CheckoutPayload } from "@/lib/types/cart";

export type MockOrder = {
  id: string;
  createdAt: string;
  items: CartItem[];
  customer: CheckoutPayload;
  subtotal: number;
  status: "received";
  paymentStatus: "pending" | "mock-paid";
};

export async function createOrder(
  payload: CheckoutPayload,
  items: CartItem[],
): Promise<MockOrder> {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return {
    id: `ZIA-${Date.now().toString().slice(-8)}`,
    createdAt: new Date().toISOString(),
    items,
    customer: payload,
    subtotal,
    status: "received",
    paymentStatus: payload.paymentMethod === "cod" ? "pending" : "mock-paid",
  };
}
