import Link from "next/link";
import { SITE_TAGLINE, PRODUCT_CATEGORIES, SERVICES } from "@/lib/constants";
import { Mail, Phone } from "lucide-react";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/thegraphicstudio" },
  { label: "Facebook", href: "https://facebook.com/thegraphicstudio" },
  { label: "YouTube", href: "https://youtube.com/@thegraphicstudio" },
  { label: "X", href: "https://x.com/thegraphicstudio" },
  { label: "LinkedIn", href: "https://linkedin.com/company/thegraphicstudio" },
];

const SocialIcon = ({ label }: { label: string }) => {
  if (label === "Instagram") return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" width={15} height={15}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
  if (label === "Facebook") return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={15} height={15}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
  if (label === "YouTube") return (
    <svg viewBox="0 0 24 24" width={15} height={15}>
      <path fill="currentColor" d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon fill="#0e0d0c" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
    </svg>
  );
  if (label === "X") return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={15} height={15}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={15} height={15}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
};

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
          <div className="flex gap-2 mt-5 flex-wrap">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-full border border-[var(--color-hairline)] flex items-center justify-center hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors"
              >
                <SocialIcon label={s.label} />
              </a>
            ))}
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
