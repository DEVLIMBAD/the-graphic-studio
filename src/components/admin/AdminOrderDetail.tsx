"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Loader2 } from "lucide-react";
import OrderStatusBadge from "./OrderStatusBadge";
import { ORDER_STATUS_LABELS } from "@/lib/constants";
import type { IOrder } from "@/models/Order";

// The workflow is linear: each status can only advance to the next step
// (or be cancelled), which mirrors how a print order actually progresses
// and prevents accidentally skipping the proof-approval safeguard.
const STATUS_FLOW: Record<string, string[]> = {
  pending: ["proof-sent", "cancelled"],
  "proof-sent": ["proof-approved", "cancelled"],
  "proof-approved": ["printing", "cancelled"],
  printing: ["shipped"],
  shipped: ["delivered"],
  delivered: [],
  cancelled: [],
};

interface OrderDetail {
  _id: string;
  orderNumber: string;
  customer: IOrder["customer"];
  items: IOrder["items"];
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  trackingNumber?: string;
  createdAt: string;
}

export default function AdminOrderDetail({ order: initialOrder }: { order: OrderDetail }) {
  const router = useRouter();
  const [order, setOrder] = useState(initialOrder);
  const [updating, setUpdating] = useState(false);
  const [trackingInput, setTrackingInput] = useState(order.trackingNumber ?? "");

  async function updateStatus(newStatus: string) {
    setUpdating(true);
    try {
      const body: Record<string, unknown> = { orderStatus: newStatus };
      if (newStatus === "shipped" && trackingInput) {
        body.trackingNumber = trackingInput;
      }
      const res = await fetch(`/api/orders/${order._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        const data = await res.json();
        setOrder(data.order);
        router.refresh();
      } else {
        alert("Failed to update order status.");
      }
    } finally {
      setUpdating(false);
    }
  }

  const nextSteps = STATUS_FLOW[order.orderStatus] ?? [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl">
      <div className="lg:col-span-2 space-y-6">
        <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-6">
          <p className="eyebrow mb-4 !text-[11px]">Items</p>
          <div className="space-y-5">
            {order.items.map((item, i) => (
              <div key={i} className="flex gap-4 pb-5 border-b border-[var(--color-hairline)] last:border-0 last:pb-0">
                <div className="relative w-16 h-20 bg-[var(--color-ink)] flex-shrink-0 overflow-hidden">
                  <Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between">
                    <p className="text-[var(--color-paper)]">{item.name}</p>
                    <p className="text-[var(--color-gold)]">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                  <p className="text-xs text-[var(--color-bronze)] mb-2">
                    Qty: {item.quantity} × ₹{item.price}
                  </p>
                  {Object.entries(item.personalization ?? {}).filter(([, v]) => v).length > 0 && (
                    <div className="bg-[var(--color-ink)] border border-[var(--color-hairline)] p-3 mt-2 space-y-1">
                      <p className="text-xs text-[var(--color-gold)] mb-1.5">
                        Personalization Details
                      </p>
                      {Object.entries(item.personalization).map(
                        ([label, value]) =>
                          value && (
                            <p key={label} className="text-xs text-[var(--color-paper)]/75">
                              <span className="text-[var(--color-bronze)]">{label}:</span> {value}
                            </p>
                          )
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="hairline my-5" />
          <div className="flex justify-between font-[var(--font-display)] text-lg">
            <span>Total</span>
            <span className="text-[var(--color-gold)]">
              ₹{order.totalAmount.toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-6">
          <p className="eyebrow mb-4 !text-[11px]">Customer & Shipping</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs text-[var(--color-bronze)] mb-1">Name</p>
              <p className="text-[var(--color-paper)]">{order.customer.name}</p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-bronze)] mb-1">Phone</p>
              <p className="text-[var(--color-paper)]">{order.customer.phone}</p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-bronze)] mb-1">Email</p>
              <p className="text-[var(--color-paper)]">{order.customer.email}</p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-bronze)] mb-1">Payment</p>
              <p className="text-[var(--color-paper)] uppercase">
                {order.paymentMethod} · {order.paymentStatus}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs text-[var(--color-bronze)] mb-1">Shipping Address</p>
              <p className="text-[var(--color-paper)]">
                {order.customer.address.line1}
                {order.customer.address.line2 && `, ${order.customer.address.line2}`},{" "}
                {order.customer.address.city}, {order.customer.address.state} -{" "}
                {order.customer.address.pincode}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-6">
          <p className="eyebrow mb-4 !text-[11px]">Order Status</p>
          <div className="mb-5">
            <OrderStatusBadge status={order.orderStatus} />
          </div>

          {order.orderStatus === "shipped" || nextSteps.includes("shipped") ? (
            <div className="mb-4">
              <label className="block text-xs text-[var(--color-bronze)] mb-1.5">
                Tracking Number
              </label>
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder="Enter courier tracking ID"
                className="w-full bg-[var(--color-ink)] border border-[var(--color-hairline)] px-3 py-2 text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none"
              />
            </div>
          ) : null}

          {nextSteps.length === 0 ? (
            <p className="text-xs text-[var(--color-bronze)]">
              This order has reached its final state.
            </p>
          ) : (
            <div className="space-y-2">
              {nextSteps.map((status) => (
                <button
                  key={status}
                  onClick={() => updateStatus(status)}
                  disabled={updating}
                  className={`w-full text-sm py-2.5 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 ${
                    status === "cancelled"
                      ? "border border-[var(--color-danger)]/40 text-[var(--color-danger)] hover:bg-[var(--color-danger)]/10"
                      : "bg-[var(--color-gold)] text-[var(--color-ink)] hover:bg-[var(--color-gold-light)]"
                  }`}
                >
                  {updating && <Loader2 size={14} className="animate-spin" />}
                  {status === "cancelled"
                    ? "Cancel Order"
                    : `Mark as ${ORDER_STATUS_LABELS[status]}`}
                </button>
              ))}
            </div>
          )}

          {order.orderStatus === "pending" && (
            <p className="text-xs text-[var(--color-bronze)] mt-4 leading-relaxed">
              Prepare a proof of the personalized design and send it to the
              customer's email before marking as &ldquo;Proof Sent&rdquo;.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
