import type { Product } from "./product";

export type CartItem = {
  id: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  image?: Product["images"][number];
  colorId: string;
  colorName: string;
  colorHex: string;
  size: string;
  length?: string;
  quantity: number;
};

export type CheckoutPayload = {
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  paymentMethod: "cod" | "online";
  notes?: string;
};
