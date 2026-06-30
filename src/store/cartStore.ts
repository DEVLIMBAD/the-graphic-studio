"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/types";

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, personalization: Record<string, string>) => void;
  updateQuantity: (
    productId: string,
    personalization: Record<string, string>,
    quantity: number
  ) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalAmount: () => number;
}

// Two cart lines for the same product are only "the same line" if the
// personalization details also match — e.g. two different couples ordering
// the same Kankotri design must NOT be merged into one line with qty 2.
function sameLine(a: CartItem, productId: string, personalization: Record<string, string>) {
  return (
    a.productId === productId &&
    JSON.stringify(a.personalization) === JSON.stringify(personalization)
  );
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        const existing = get().items.find((i) =>
          sameLine(i, item.productId, item.personalization)
        );
        if (existing) {
          set({
            items: get().items.map((i) =>
              sameLine(i, item.productId, item.personalization)
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            ),
          });
        } else {
          set({ items: [...get().items, item] });
        }
      },

      removeItem: (productId, personalization) => {
        set({
          items: get().items.filter(
            (i) => !sameLine(i, productId, personalization)
          ),
        });
      },

      updateQuantity: (productId, personalization, quantity) => {
        set({
          items: get().items.map((i) =>
            sameLine(i, productId, personalization)
              ? { ...i, quantity: Math.max(1, quantity) }
              : i
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      totalAmount: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    { name: "tgs-cart-storage" }
  )
);
