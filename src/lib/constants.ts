import type { ServiceInfo } from "@/types";

export const SITE_NAME = "The Graphic Studio";
export const SITE_TAGLINE = "Designing First Impressions";

// Ready-made product categories (shown in Shop, with cart + price)
export const PRODUCT_CATEGORIES = [
  { slug: "kankotri", label: "Kankotri" },
  { slug: "wedding-card", label: "Wedding Cards" },
  { slug: "invitation-card", label: "Invitation Cards" },
] as const;

// Custom / quote-based services (no fixed price, "Request a Quote" only)
export const SERVICES: ServiceInfo[] = [
  {
    slug: "custom-kankotri",
    title: "Custom Kankotri",
    shortDescription: "Fully bespoke Kankotri designed around your story.",
    longDescription:
      "Work with our designers to create a one-of-a-kind Kankotri — custom motifs, family traditions, regional styles, and premium finishes, tailored exactly to your wedding theme.",
    icon: "BookOpen",
  },
  {
    slug: "custom-wedding-card",
    title: "Custom Wedding Cards",
    shortDescription: "Wedding cards designed from scratch for your day.",
    longDescription:
      "If our ready-made collection doesn't fit your vision, our team designs a fully custom wedding card — your colors, your story, your finish.",
    icon: "Heart",
  },
  {
    slug: "custom-invitation",
    title: "Custom Invitation Cards",
    shortDescription: "Invitations for any event, designed around you.",
    longDescription:
      "Birthdays, anniversaries, corporate events, baby showers — we design custom invitation cards for any occasion, in any style.",
    icon: "Mail",
  },
  {
    slug: "business-cards",
    title: "Business Cards",
    shortDescription: "Professional business cards that make an impression.",
    longDescription:
      "Premium business card design with print-ready files — choose from matte, glossy, embossed, or foil finishes.",
    icon: "CreditCard",
  },
  {
    slug: "logo-design",
    title: "Logo Design",
    shortDescription: "A distinctive logo built around your brand identity.",
    longDescription:
      "From concept to final files — we design logos that are unique, scalable, and built to represent your brand for years to come.",
    icon: "PenTool",
  },
  {
    slug: "branding",
    title: "Branding",
    shortDescription: "Complete brand identity systems, end to end.",
    longDescription:
      "Logo, color palette, typography, brand guidelines, social media kits — a cohesive identity across every touchpoint of your business.",
    icon: "Palette",
  },
  {
    slug: "premium-print-design",
    title: "Premium Print Design",
    shortDescription: "High-end print collateral for brands and events.",
    longDescription:
      "Brochures, packaging, menus, certificates, and other premium print materials — designed with production-ready precision.",
    icon: "Printer",
  },
];

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export const ORDER_STATUS_LABELS: Record<string, string> = {
  pending: "Order Received",
  "proof-sent": "Proof Sent — Awaiting Your Approval",
  "proof-approved": "Proof Approved",
  printing: "Printing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};
