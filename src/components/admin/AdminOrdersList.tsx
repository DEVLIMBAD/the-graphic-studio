"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import OrderStatusBadge from "./OrderStatusBadge";
import { ORDER_STATUS_LABELS } from "@/lib/constants";

interface OrderListItem {
  _id: string;
  orderNumber: string;
  customer: { name: string; phone: string };
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
}

export default function AdminOrdersList() {
  const [orders, setOrders] = useState<OrderListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    setLoading(true);
    const url = statusFilter ? `/api/orders?status=${statusFilter}` : "/api/orders";
    fetch(url)
      .then((res) => res.json())
      .then((data) => setOrders(data.orders ?? []))
      .finally(() => setLoading(false));
  }, [statusFilter]);

  return (
    <div>
      <div className="flex gap-2 mb-6 flex-wrap">
        <button
          onClick={() => setStatusFilter("")}
          className={`px-3 py-1.5 text-xs border transition-colors ${
            !statusFilter
              ? "border-[var(--color-gold)] text-[var(--color-gold)]"
              : "border-[var(--color-hairline)] text-[var(--color-paper)]/60"
          }`}
        >
          All
        </button>
        {Object.entries(ORDER_STATUS_LABELS).map(([value, label]) => (
          <button
            key={value}
            onClick={() => setStatusFilter(value)}
            className={`px-3 py-1.5 text-xs border transition-colors ${
              statusFilter === value
                ? "border-[var(--color-gold)] text-[var(--color-gold)]"
                : "border-[var(--color-hairline)] text-[var(--color-paper)]/60"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 size={24} className="animate-spin text-[var(--color-gold)]" />
        </div>
      ) : orders.length === 0 ? (
        <div className="border border-dashed border-[var(--color-hairline)] py-16 text-center">
          <p className="text-[var(--color-bronze)]">No orders found.</p>
        </div>
      ) : (
        <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[var(--color-bronze)] text-xs border-b border-[var(--color-hairline)]">
                <th className="px-5 py-3 font-normal">Order</th>
                <th className="px-5 py-3 font-normal">Customer</th>
                <th className="px-5 py-3 font-normal">Payment</th>
                <th className="px-5 py-3 font-normal">Amount</th>
                <th className="px-5 py-3 font-normal">Status</th>
                <th className="px-5 py-3 font-normal">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order._id}
                  className="border-b border-[var(--color-hairline)] last:border-0 hover:bg-[var(--color-surface-2)] transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <Link
                      href={`/admin/orders/${order._id}`}
                      className="text-[var(--color-gold)] hover:underline"
                    >
                      {order.orderNumber}
                    </Link>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--color-paper)]/80">
                    <div>{order.customer.name}</div>
                    <div className="text-xs text-[var(--color-bronze)]">{order.customer.phone}</div>
                  </td>
                  <td className="px-5 py-3.5 uppercase text-xs text-[var(--color-paper)]/60">
                    {order.paymentMethod}
                    {order.paymentStatus === "paid" && (
                      <span className="ml-1.5 text-[var(--color-success)]">✓</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5">₹{order.totalAmount.toLocaleString("en-IN")}</td>
                  <td className="px-5 py-3.5">
                    <OrderStatusBadge status={order.orderStatus} />
                  </td>
                  <td className="px-5 py-3.5 text-[var(--color-bronze)] text-xs">
                    {new Date(order.createdAt).toLocaleDateString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
