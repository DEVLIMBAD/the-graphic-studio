import Link from "next/link";
import { SITE_TAGLINE, PRODUCT_CATEGORIES, SERVICES } from "@/lib/constants";
import { Camera, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-hairline)] bg-[var(--color-surface)] mt-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <span
            className="font-[var(--font-display)] text-2xl text-gold-gradient"
            style={{ fontWeight: 600 }}
          >
            The Graphic Studio
          </span>
          <p className="mt-3 text-sm text-[var(--color-bronze)] italic font-[var(--font-display)]">
            {SITE_TAGLINE}
          </p>
          <div className="flex gap-3 mt-5">
            <a
              href="#"
              aria-label="Follow our work"
              className="w-9 h-9 rounded-full border border-[var(--color-hairline)] flex items-center justify-center hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors"
            >
              <Camera size={15} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4">Shop</p>
          <ul className="space-y-2.5">
            {PRODUCT_CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/shop?category=${c.slug}`}
                  className="text-sm text-[var(--color-paper)]/75 hover:text-[var(--color-gold)] transition-colors"
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Services</p>
          <ul className="space-y-2.5">
            {SERVICES.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="text-sm text-[var(--color-paper)]/75 hover:text-[var(--color-gold)] transition-colors"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Get in touch</p>
          <ul className="space-y-3 text-sm text-[var(--color-paper)]/75">
            <li className="flex items-center gap-2.5">
              <Phone size={14} className="text-[var(--color-gold)]" />
              <span>+91 99792 21258</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={14} className="text-[var(--color-gold)]" />
              <span>hello@thegraphicstudio.com</span>
            </li>
          </ul>
          <Link
          
            href="/request-quote"
            className="inline-block mt-5 text-sm text-[var(--color-gold)] border-b border-[var(--color-gold)]/40 hover:border-[var(--color-gold)] transition-colors"
          >
            Request a custom quote →
          </Link>
        </div>
      </div>

      <div className="hairline" />
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-[var(--color-bronze-dim)]">
        <span>© {new Date().getFullYear()} The Graphic Studio. All rights reserved.</span>
        <span>Made with care, shipped across India.</span>
      </div>
    </footer>
  );
}
