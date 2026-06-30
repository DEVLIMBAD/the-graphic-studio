"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useEffect, useState } from "react";

export default function CartIndicator() {
  // Avoid hydration mismatch: cart count is read from localStorage on the
  // client only, so we render a static icon on first paint and swap in the
  // real count once mounted.
  const [mounted, setMounted] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems());

  useEffect(() => setMounted(true), []);

  return (
    <Link
      href="/cart"
      aria-label="View cart"
      className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-hairline)] text-[var(--color-paper)] hover:border-[var(--color-gold)] transition-colors"
    >
      <ShoppingBag size={18} strokeWidth={1.5} />
      {mounted && totalItems > 0 && (
        <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--color-gold)] text-[var(--color-ink)] text-[10px] font-semibold flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </Link>
  );
}
