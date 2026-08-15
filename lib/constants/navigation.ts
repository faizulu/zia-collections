export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/abayas", label: "Abayas" },
  { href: "/hijabs", label: "Hijabs" },
  { href: "/jilbab", label: "Jilbab" },
  { href: "/makhana", label: "Makhana" },
  { href: "/lookbook", label: "Lookbook" },
] as const;

export const mobileMenuNav = [
  ...mainNav,
  { href: "/prayer", label: "Prayer" },
  { href: "/accessories", label: "Accessories" },
  { href: "/fabrics", label: "Fabrics" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNav = {
  collection: [
    { href: "/abayas", label: "Abayas" },
    { href: "/hijabs", label: "Hijabs" },
    { href: "/jilbab", label: "Jilbab" },
    { href: "/makhana", label: "Malaysian Makhana" },
    { href: "/prayer", label: "Prayer Essentials" },
    { href: "/accessories", label: "Accessories" },
    { href: "/fabrics", label: "Fabrics" },
    { href: "/lookbook", label: "Full lookbook" },
  ],
  house: [
    { href: "/about", label: "Your Modesty Hub" },
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "FAQ" },
  ],
  policies: [
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
  ],
};
