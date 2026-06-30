"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Loader2, LogOut, Package } from "lucide-react";
import { TextField } from "@/components/ui/FormField";
import Button from "@/components/ui/Button";
import OrderStatusBadge from "@/components/admin/OrderStatusBadge";

interface AccountOrder {
  _id: string;
  orderNumber: string;
  totalAmount: number;
  orderStatus: string;
  createdAt: string;
  items: Array<{ name: string; quantity: number }>;
}

interface SavedAddress {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
}

export default function AccountPageContent() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [orders, setOrders] = useState<AccountOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState<SavedAddress>({
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [savingAddress, setSavingAddress] = useState(false);
  const [addressSaved, setAddressSaved] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/sign-in?redirect=/account");
    }
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;

    fetch("/api/account")
      .then((res) => res.json())
      .then((data) => {
        setOrders(data.orders ?? []);
        if (data.customer?.savedAddress) {
          setAddress(data.customer.savedAddress);
        }
      })
      .finally(() => setLoading(false));
  }, [status]);

  async function handleSaveAddress(e: React.FormEvent) {
    e.preventDefault();
    setSavingAddress(true);
    setAddressSaved(false);
    try {
      await fetch("/api/account", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ savedAddress: address }),
      });
      setAddressSaved(true);
      setTimeout(() => setAddressSaved(false), 2500);
    } finally {
      setSavingAddress(false);
    }
  }

  if (status === "loading" || loading) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 size={28} className="animate-spin text-[var(--color-gold)]" />
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="max-w-4xl mx-auto px-5 md:px-8 py-14">
      <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
        <div>
          <p className="eyebrow mb-2">My Account</p>
          <h1 className="font-[var(--font-display)] text-3xl">
            Welcome, {session.user?.name?.split(" ")[0]}
          </h1>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/", redirect: true })}
          className="inline-flex items-center gap-2 text-sm text-[var(--color-bronze)] hover:text-[var(--color-danger)] transition-colors"
        >
          <LogOut size={15} /> Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <p className="eyebrow mb-4 !text-[11px]">Order History</p>
          {orders.length === 0 ? (
            <div className="border border-dashed border-[var(--color-hairline)] py-14 text-center">
              <Package size={28} className="text-[var(--color-bronze)] mx-auto mb-3" strokeWidth={1.3} />
              <p className="text-[var(--color-bronze)] mb-4">You haven&apos;t placed an order yet.</p>
              <Button href="/shop" variant="outline">Browse the Collection</Button>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-5"
                >
                  <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                    <div>
                      <p className="text-[var(--color-gold)] font-medium">{order.orderNumber}</p>
                      <p className="text-xs text-[var(--color-bronze)] mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric", month: "short", year: "numeric",
                        })}
                      </p>
                    </div>
                    <OrderStatusBadge status={order.orderStatus} />
                  </div>
                  <p className="text-sm text-[var(--color-paper)]/70 mb-1">
                    {order.items.map((i) => `${i.name} × ${i.quantity}`).join(", ")}
                  </p>
                  <p className="text-sm text-[var(--color-paper)]">
                    ₹{order.totalAmount.toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="eyebrow mb-4 !text-[11px]">Saved Address</p>
          <form
            onSubmit={handleSaveAddress}
            className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-5 space-y-4"
          >
            <TextField
              label="Address Line 1"
              value={address.line1}
              onChange={(e) => setAddress({ ...address, line1: e.target.value })}
            />
            <TextField
              label="Address Line 2"
              value={address.line2 ?? ""}
              onChange={(e) => setAddress({ ...address, line2: e.target.value })}
            />
            <TextField
              label="City"
              value={address.city}
              onChange={(e) => setAddress({ ...address, city: e.target.value })}
            />
            <TextField
              label="State"
              value={address.state}
              onChange={(e) => setAddress({ ...address, state: e.target.value })}
            />
            <TextField
              label="Pincode"
              value={address.pincode}
              onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
            />
            <Button type="submit" disabled={savingAddress} className="w-full">
              {savingAddress ? (
                <Loader2 size={15} className="animate-spin" />
              ) : addressSaved ? (
                "Saved ✓"
              ) : (
                "Save Address"
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
