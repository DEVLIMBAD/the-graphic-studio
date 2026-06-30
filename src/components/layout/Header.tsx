"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import CartIndicator from "./CartIndicator";
import AccountIndicator from "./AccountIndicator";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-ink)]/95 backdrop-blur-sm border-b border-[var(--color-hairline)]">
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          {/* Wordmark stands in for the logo mark itself in the header,
              kept small and letter-spaced to echo the full logo's type */}
          <span
            className="font-[var(--font-display)] text-2xl tracking-wide text-gold-gradient"
            style={{ fontWeight: 600 }}
          >
            TGS
          </span>
          <span className="hidden sm:block w-px h-6 bg-[var(--color-hairline)]" />
          <span className="hidden sm:block eyebrow !text-[var(--color-bronze)] tracking-[0.18em]">
            The Graphic Studio
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--color-paper)]/85 hover:text-[var(--color-gold)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <AccountIndicator />
          <CartIndicator />
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-hairline)]"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-[var(--color-hairline)] px-5 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm text-[var(--color-paper)]/85 hover:text-[var(--color-gold)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
