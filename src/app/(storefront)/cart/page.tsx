"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import CartLineItem from "@/components/storefront/CartLineItem";
import Button from "@/components/ui/Button";

export default function CartPage() {
  // Cart is read from localStorage on the client, so we wait for mount to
  // avoid a server/client mismatch (server always renders an empty cart).
  const [mounted, setMounted] = useState(false);
  const items = useCartStore((s) => s.items);
  const totalAmount = useCartStore((s) => s.totalAmount());

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="max-w-4xl mx-auto px-5 md:px-8 py-20" />;
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-5 md:px-8 py-24 text-center">
        <ShoppingBag size={36} strokeWidth={1.3} className="text-[var(--color-bronze)] mx-auto mb-5" />
        <h1 className="font-[var(--font-display)] text-3xl mb-3">Your Cart is Empty</h1>
        <p className="text-[var(--color-paper)]/65 mb-8">
          Browse our collection to find a design worth celebrating.
        </p>
        <Button href="/shop">Browse the Collection</Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-5 md:px-8 py-14">
      <h1 className="font-[var(--font-display)] text-4xl mb-2">Your Cart</h1>
      <p className="text-[var(--color-paper)]/60 mb-8 text-sm">
        {items.length} {items.length === 1 ? "item" : "items"}
      </p>

      <div>
        {items.map((item) => (
          <CartLineItem
            key={item.productId + JSON.stringify(item.personalization)}
            item={item}
          />
        ))}
      </div>

      <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <Link
          href="/shop"
          className="text-sm text-[var(--color-gold)] border-b border-[var(--color-gold)]/40 hover:border-[var(--color-gold)] transition-colors"
        >
          ← Continue Shopping
        </Link>

        <div className="text-right">
          <p className="text-sm text-[var(--color-bronze)] mb-1">
            Shipping included — Free across India
          </p>
          <p className="text-2xl font-[var(--font-display)] mb-4">
            Total: <span className="text-[var(--color-gold)]">₹{totalAmount.toLocaleString("en-IN")}</span>
          </p>
          <Button href="/checkout" className="w-full sm:w-auto">
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </div>
  );
}
