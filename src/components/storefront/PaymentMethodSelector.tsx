"use client";

import { CreditCard, Smartphone, Banknote } from "lucide-react";

type PaymentMethod = "card" | "upi" | "cod";

const METHODS: { value: PaymentMethod; label: string; icon: typeof CreditCard; note: string }[] = [
  { value: "card", label: "Credit / Debit Card", icon: CreditCard, note: "Visa, Mastercard, Rupay" },
  { value: "upi", label: "UPI", icon: Smartphone, note: "GPay, PhonePe, Paytm & more" },
  { value: "cod", label: "Cash on Delivery", icon: Banknote, note: "Pay when your order arrives" },
];

export default function PaymentMethodSelector({
  value,
  onChange,
}: {
  value: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
}) {
  return (
    <div className="space-y-3">
      {METHODS.map((method) => {
        const Icon = method.icon;
        const active = value === method.value;
        return (
          <button
            key={method.value}
            type="button"
            onClick={() => onChange(method.value)}
            className={`w-full flex items-center gap-4 p-4 border text-left transition-colors ${
              active
                ? "border-[var(--color-gold)] bg-[var(--color-surface)]"
                : "border-[var(--color-hairline)] hover:border-[var(--color-bronze)]"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 ${
                active ? "border-[var(--color-gold)]" : "border-[var(--color-hairline)]"
              }`}
            >
              {active && <div className="w-2.5 h-2.5 rounded-full bg-[var(--color-gold)]" />}
            </div>
            <Icon size={18} className="text-[var(--color-gold)] flex-shrink-0" />
            <div>
              <p className="text-sm text-[var(--color-paper)]">{method.label}</p>
              <p className="text-xs text-[var(--color-bronze)]">{method.note}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
