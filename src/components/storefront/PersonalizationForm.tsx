"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingBag, Check } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import Button from "@/components/ui/Button";
import type { Product } from "@/types";

export default function PersonalizationForm({ product }: { product: Product }) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);

  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(product.personalizationFields.map((f) => [f.label, ""]))
  );
  const [quantity, setQuantity] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [added, setAdded] = useState(false);

  function handleChange(label: string, value: string) {
    setValues((prev) => ({ ...prev, [label]: value }));
    if (errors[label]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[label];
        return next;
      });
    }
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    for (const field of product.personalizationFields) {
      if (field.required && !values[field.label]?.trim()) {
        newErrors[field.label] = `${field.label} is required`;
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleAddToCart() {
    if (!validate()) return;

    addItem({
      productId: product._id,
      slug: product.slug,
      name: product.name,
      image: product.images[0] ?? "/placeholder-card.png",
      price: product.price,
      quantity,
      personalization: values,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  function handleBuyNow() {
    if (!validate()) return;
    handleAddToCart();
    router.push("/cart");
  }

  const isOutOfStock = product.stockStatus === "out-of-stock";

  return (
    <div className="space-y-7">
      {product.personalizationFields.length > 0 && (
        <div className="space-y-5 border border-[var(--color-hairline)] bg-[var(--color-surface)] p-6">
          <p className="eyebrow !text-[11px]">Personalize Your Card</p>
          {product.personalizationFields.map((field) => (
            <div key={field.label}>
              <label
                htmlFor={field.label}
                className="block text-sm text-[var(--color-paper)]/85 mb-1.5"
              >
                {field.label}
                {field.required && (
                  <span className="text-[var(--color-gold)]"> *</span>
                )}
              </label>
              {field.fieldType === "textarea" ? (
                <textarea
                  id={field.label}
                  value={values[field.label]}
                  maxLength={field.maxLength}
                  onChange={(e) => handleChange(field.label, e.target.value)}
                  rows={3}
                  className="w-full bg-[var(--color-ink)] border border-[var(--color-hairline)] px-3 py-2.5 text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none transition-colors resize-none"
                />
              ) : (
                <input
                  id={field.label}
                  type={field.fieldType === "date" ? "date" : "text"}
                  value={values[field.label]}
                  maxLength={field.maxLength}
                  onChange={(e) => handleChange(field.label, e.target.value)}
                  className="w-full bg-[var(--color-ink)] border border-[var(--color-hairline)] px-3 py-2.5 text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none transition-colors"
                />
              )}
              {errors[field.label] && (
                <p className="text-xs text-[var(--color-danger)] mt-1.5">
                  {errors[field.label]}
                </p>
              )}
            </div>
          ))}
          <p className="text-xs text-[var(--color-bronze)] pt-1">
            We'll send you a proof to approve before printing — no surprises.
          </p>
        </div>
      )}

      <div className="flex items-center gap-5">
        <span className="text-sm text-[var(--color-paper)]/75">Quantity</span>
        <div className="flex items-center border border-[var(--color-hairline)]">
          <button
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-9 h-9 flex items-center justify-center text-[var(--color-paper)]/70 hover:text-[var(--color-gold)] transition-colors"
          >
            <Minus size={14} />
          </button>
          <span className="w-10 text-center text-sm">{quantity}</span>
          <button
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
            className="w-9 h-9 flex items-center justify-center text-[var(--color-paper)]/70 hover:text-[var(--color-gold)] transition-colors"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          variant="outline"
          className="flex-1"
        >
          {added ? (
            <>
              <Check size={16} /> Added to Cart
            </>
          ) : (
            <>
              <ShoppingBag size={16} /> Add to Cart
            </>
          )}
        </Button>
        <Button onClick={handleBuyNow} disabled={isOutOfStock} className="flex-1">
          {isOutOfStock ? "Out of Stock" : "Buy Now"}
        </Button>
      </div>
    </div>
  );
}
