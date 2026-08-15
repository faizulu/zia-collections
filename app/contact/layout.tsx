import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Zia Collections for styling help, orders and size questions.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
