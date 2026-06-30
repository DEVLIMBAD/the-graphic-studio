import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import StatCard from "@/components/admin/StatCard";
import OrderStatusBadge from "@/components/admin/OrderStatusBadge";
import { getDashboardStats } from "@/lib/admin-data";
import {
  Package,
  ShoppingCart,
  Clock,
  FileCheck,
  MessageSquare,
  IndianRupee,
} from "lucide-react";

interface RecentOrder {
  _id: string;
  orderNumber: string;
  customer: { name: string };
  totalAmount: number;
  orderStatus: string;
  paymentMethod: string;
}

interface DashboardStats {
  totalProducts: number;
  activeProducts: number;
  totalOrders: number;
  pendingOrders: number;
  awaitingProofApproval: number;
  newQuotes: number;
  newMessages: number;
  totalRevenue: number;
  recentOrders: RecentOrder[];
}

export default async function AdminDashboardPage() {
  let stats: DashboardStats;
  try {
    stats = await getDashboardStats();
  } catch {
    stats = {
      totalProducts: 0,
      activeProducts: 0,
      totalOrders: 0,
      pendingOrders: 0,
      awaitingProofApproval: 0,
      newQuotes: 0,
      newMessages: 0,
      totalRevenue: 0,
      recentOrders: [],
    };
  }

  return (
    <AdminShell title="Dashboard" description="Overview of your store">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
        <StatCard label="Active Products" value={stats.activeProducts} icon={Package} />
        <StatCard label="Total Orders" value={stats.totalOrders} icon={ShoppingCart} />
        <StatCard
          label="New Orders"
          value={stats.pendingOrders}
          icon={Clock}
          highlight={stats.pendingOrders > 0}
        />
        <StatCard
          label="Awaiting Proof Approval"
          value={stats.awaitingProofApproval}
          icon={FileCheck}
          highlight={stats.awaitingProofApproval > 0}
        />
        <StatCard
          label="New Quote Requests"
          value={stats.newQuotes}
          icon={MessageSquare}
          highlight={stats.newQuotes > 0}
        />
        <StatCard
          label="Total Revenue"
          value={`₹${stats.totalRevenue.toLocaleString("en-IN")}`}
          icon={IndianRupee}
        />
      </div>

      <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-hairline)]">
          <h2 className="font-[var(--font-display)] text-lg">Recent Orders</h2>
          <Link
            href="/admin/orders"
            className="text-sm text-[var(--color-gold)] hover:underline"
          >
            View all →
          </Link>
        </div>

        {stats.recentOrders.length === 0 ? (
          <p className="text-sm text-[var(--color-bronze)] px-6 py-8 text-center">
            No orders yet.
          </p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[var(--color-bronze)] text-xs border-b border-[var(--color-hairline)]">
                <th className="px-6 py-3 font-normal">Order</th>
                <th className="px-6 py-3 font-normal">Customer</th>
                <th className="px-6 py-3 font-normal">Payment</th>
                <th className="px-6 py-3 font-normal">Amount</th>
                <th className="px-6 py-3 font-normal">Status</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentOrders.map((order) => (
                <tr
                  key={order._id}
                  className="border-b border-[var(--color-hairline)] last:border-0 hover:bg-[var(--color-surface-2)] transition-colors"
                >
                  <td className="px-6 py-3.5">
                    <Link
                      href={`/admin/orders/${order._id}`}
                      className="text-[var(--color-gold)] hover:underline"
                    >
                      {order.orderNumber}
                    </Link>
                  </td>
                  <td className="px-6 py-3.5 text-[var(--color-paper)]/80">
                    {order.customer.name}
                  </td>
                  <td className="px-6 py-3.5 uppercase text-[var(--color-paper)]/60 text-xs">
                    {order.paymentMethod}
                  </td>
                  <td className="px-6 py-3.5">
                    ₹{order.totalAmount.toLocaleString("en-IN")}
                  </td>
                  <td className="px-6 py-3.5">
                    <OrderStatusBadge status={order.orderStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminShell>
  );
}
