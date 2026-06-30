"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import type { CartItem } from "@/types";

export default function CartLineItem({ item }: { item: CartItem }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  const personalizationEntries = Object.entries(item.personalization).filter(
    ([, v]) => v
  );

  return (
    <div className="flex gap-4 sm:gap-6 py-6 border-b border-[var(--color-hairline)]">
      <Link
        href={`/shop/${item.slug}`}
        className="relative w-20 h-24 sm:w-24 sm:h-28 flex-shrink-0 bg-[var(--color-surface)] overflow-hidden"
      >
        <Image src={item.image} alt={item.name} fill className="object-cover" />
      </Link>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between gap-3">
          <Link
            href={`/shop/${item.slug}`}
            className="font-[var(--font-display)] text-lg hover:text-[var(--color-gold)] transition-colors"
          >
            {item.name}
          </Link>
          <span className="text-[var(--color-gold)] font-medium flex-shrink-0">
            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
          </span>
        </div>

        {personalizationEntries.length > 0 && (
          <div className="mt-2 space-y-0.5">
            {personalizationEntries.map(([label, value]) => (
              <p key={label} className="text-xs text-[var(--color-bronze)]">
                <span className="text-[var(--color-bronze-dim)]">{label}:</span>{" "}
                {value}
              </p>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center border border-[var(--color-hairline)]">
            <button
              aria-label="Decrease quantity"
              onClick={() =>
                updateQuantity(item.productId, item.personalization, item.quantity - 1)
              }
              className="w-8 h-8 flex items-center justify-center text-[var(--color-paper)]/70 hover:text-[var(--color-gold)] transition-colors"
            >
              <Minus size={13} />
            </button>
            <span className="w-8 text-center text-sm">{item.quantity}</span>
            <button
              aria-label="Increase quantity"
              onClick={() =>
                updateQuantity(item.productId, item.personalization, item.quantity + 1)
              }
              className="w-8 h-8 flex items-center justify-center text-[var(--color-paper)]/70 hover:text-[var(--color-gold)] transition-colors"
            >
              <Plus size={13} />
            </button>
          </div>

          <button
            onClick={() => removeItem(item.productId, item.personalization)}
            aria-label={`Remove ${item.name} from cart`}
            className="text-[var(--color-bronze)] hover:text-[var(--color-danger)] transition-colors flex items-center gap-1.5 text-xs"
          >
            <Trash2 size={13} /> Remove
          </button>
        </div>
      </div>
    </div>
  );
}
