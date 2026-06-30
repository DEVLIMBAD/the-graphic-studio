"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { ORDER_STATUS_LABELS } from "@/lib/constants";

interface OrderSummary {
  orderNumber: string;
  totalAmount: number;
  paymentMethod: string;
  orderStatus: string;
  items: Array<{ name: string; quantity: number; price: number }>;
  customer: { name: string; email: string };
}

export default function OrderConfirmationContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order");

  const [order, setOrder] = useState<OrderSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!orderNumber) {
      setLoading(false);
      setNotFound(true);
      return;
    }

    fetch(`/api/orders/${orderNumber}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => setOrder(data.order))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [orderNumber]);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 size={28} className="animate-spin text-[var(--color-gold)]" />
      </div>
    );
  }

  if (notFound || !order) {
    return (
      <div className="max-w-xl mx-auto px-5 py-24 text-center">
        <h1 className="font-[var(--font-display)] text-3xl mb-3">Order Not Found</h1>
        <p className="text-[var(--color-paper)]/65 mb-8">
          We couldn't find that order. If you just completed a purchase,
          check your email for confirmation.
        </p>
        <Button href="/shop">Back to Shop</Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 md:px-8 py-16">
      <div className="text-center mb-10">
        <CheckCircle2 size={44} className="text-[var(--color-gold)] mx-auto mb-5" />
        <h1 className="font-[var(--font-display)] text-3xl md:text-4xl mb-3">
          Thank You, {order.customer.name.split(" ")[0]}!
        </h1>
        <p className="text-[var(--color-paper)]/65">
          Your order has been placed successfully.
        </p>
      </div>

      <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-6 md:p-8">
        <div className="flex justify-between items-start mb-6 flex-wrap gap-2">
          <div>
            <p className="text-xs text-[var(--color-bronze)] mb-1">Order Number</p>
            <p className="font-medium text-[var(--color-gold)]">{order.orderNumber}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[var(--color-bronze)] mb-1">Status</p>
            <p className="text-sm">
              {ORDER_STATUS_LABELS[order.orderStatus] ?? order.orderStatus}
            </p>
          </div>
        </div>

        <div className="hairline mb-6" />

        <div className="space-y-3 mb-6">
          {order.items.map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="text-[var(--color-paper)]/75">
                {item.name} × {item.quantity}
              </span>
              <span>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
            </div>
          ))}
        </div>

        <div className="hairline mb-6" />

        <div className="flex justify-between items-center mb-2">
          <span className="text-[var(--color-paper)]/75 text-sm">
            Payment Method
          </span>
          <span className="text-sm uppercase">{order.paymentMethod}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-[var(--font-display)] text-lg">Total</span>
          <span className="font-[var(--font-display)] text-lg text-[var(--color-gold)]">
            ₹{order.totalAmount.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      <p className="text-sm text-[var(--color-bronze)] text-center mt-8 max-w-md mx-auto">
        We'll email a proof of your personalized design to{" "}
        <span className="text-[var(--color-paper)]/80">{order.customer.email}</span>{" "}
        for your approval before we print and ship.
      </p>

      <div className="flex justify-center mt-8">
        <Button href="/shop" variant="outline">
          Continue Shopping
        </Button>
      </div>
    </div>
  );
}
