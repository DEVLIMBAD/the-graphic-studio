import Link from "next/link";
import { SERVICES } from "@/lib/constants";
import {
  BookOpen,
  Heart,
  Mail,
  CreditCard,
  PenTool,
  Palette,
  Printer,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  BookOpen,
  Heart,
  Mail,
  CreditCard,
  PenTool,
  Palette,
  Printer,
};

export const metadata = {
  title: "Services | The Graphic Studio",
  description:
    "Custom Kankotri, wedding cards, invitations, business cards, logo design, branding and premium print design — designed around you.",
};

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-14">
      <p className="eyebrow mb-3">Bespoke Work</p>
      <h1 className="font-[var(--font-display)] text-4xl md:text-5xl mb-4 max-w-2xl">
        Designed Entirely Around You
      </h1>
      <p className="text-[var(--color-paper)]/65 max-w-xl mb-12">
        Beyond our ready-made collection, our studio designs from a blank
        page — built around your story, your brand, and your event. Every
        custom project starts with a conversation, not a price tag.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--color-hairline)]">
        {SERVICES.map((service) => {
          const Icon = ICONS[service.icon] ?? PenTool;
          return (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="facet-corner relative bg-[var(--color-surface)] p-8 hover:bg-[var(--color-surface-2)] transition-colors group flex flex-col"
            >
              <Icon
                size={26}
                strokeWidth={1.3}
                className="text-[var(--color-gold)] mb-5"
              />
              <h2 className="font-[var(--font-display)] text-2xl mb-2 group-hover:text-[var(--color-gold)] transition-colors">
                {service.title}
              </h2>
              <p className="text-sm text-[var(--color-paper)]/65 leading-relaxed flex-1">
                {service.shortDescription}
              </p>
              <span className="text-sm text-[var(--color-gold)] mt-5 inline-block">
                Learn more →
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
