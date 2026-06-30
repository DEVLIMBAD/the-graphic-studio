"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { Loader2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { TextField } from "@/components/ui/FormField";
import Button from "@/components/ui/Button";
import PaymentMethodSelector from "@/components/storefront/PaymentMethodSelector";

type PaymentMethod = "card" | "upi" | "cod";

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim",
  "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
  "West Bengal", "Delhi",
];

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const totalAmount = useCartStore((s) => s.totalAmount());
  const clearCart = useCartStore((s) => s.clearCart);

  const [mounted, setMounted] = useState(false);
  const [razorpayReady, setRazorpayReady] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
  });

  useEffect(() => setMounted(true), []);

  // Redirect away if cart is empty (but only after mount, to avoid
  // bouncing the user before the persisted cart has loaded).
  useEffect(() => {
    if (mounted && items.length === 0) {
      router.replace("/cart");
    }
  }, [mounted, items.length, router]);

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Required";
    if (!form.email.trim()) newErrors.email = "Required";
    if (!form.phone.trim()) newErrors.phone = "Required";
    if (!form.line1.trim()) newErrors.line1 = "Required";
    if (!form.city.trim()) newErrors.city = "Required";
    if (!form.state.trim()) newErrors.state = "Required";
    if (!/^\d{6}$/.test(form.pincode.trim())) newErrors.pincode = "Enter a valid 6-digit pincode";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function buildOrderPayload(method: PaymentMethod) {
    return {
      customer: {
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: {
          line1: form.line1,
          line2: form.line2 || undefined,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
        },
      },
      items: items.map((item) => ({
        product: item.productId,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
        personalization: item.personalization,
      })),
      totalAmount,
      paymentMethod: method,
    };
  }

  async function handleCodOrder() {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildOrderPayload("cod")),
    });
    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error ?? "Failed to place order");
    }
    const data = await res.json();
    clearCart();
    router.push(`/order-confirmation?order=${data.orderNumber}`);
  }

  async function handleOnlinePayment(method: "card" | "upi") {
    const createRes = await fetch("/api/payment/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: totalAmount }),
    });
    if (!createRes.ok) {
      const data = await createRes.json();
      throw new Error(data.error ?? "Failed to initiate payment");
    }
    const { orderId, amount, currency } = await createRes.json();

    return new Promise<void>((resolve, reject) => {
      const razorpay = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID as string,
        amount,
        currency,
        name: "The Graphic Studio",
        description: `Order — ${items.length} item${items.length > 1 ? "s" : ""}`,
        order_id: orderId,
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: "#d4a73c" },
        handler: async (response) => {
          try {
            const verifyRes = await fetch("/api/payment/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...response,
                orderData: buildOrderPayload(method),
              }),
            });
            if (!verifyRes.ok) {
              const data = await verifyRes.json();
              throw new Error(data.error ?? "Payment verification failed");
            }
            const data = await verifyRes.json();
            clearCart();
            router.push(`/order-confirmation?order=${data.orderNumber}`);
            resolve();
          } catch (err) {
            reject(err);
          }
        },
        modal: {
          ondismiss: () => {
            reject(new Error("Payment cancelled"));
          },
        },
      });
      razorpay.open();
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!validate()) return;

    setProcessing(true);
    try {
      if (paymentMethod === "cod") {
        await handleCodOrder();
      } else {
        if (!razorpayReady) {
          throw new Error("Payment system is still loading. Please try again in a moment.");
        }
        await handleOnlinePayment(paymentMethod);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setProcessing(false);
    }
  }

  if (!mounted || items.length === 0) {
    return <div className="max-w-5xl mx-auto px-5 md:px-8 py-20" />;
  }

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        onLoad={() => setRazorpayReady(true)}
      />

      <div className="max-w-5xl mx-auto px-5 md:px-8 py-14">
        <h1 className="font-[var(--font-display)] text-4xl mb-10">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <p className="eyebrow mb-4 !text-[11px]">Contact Details</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <TextField label="Full Name" required value={form.name} onChange={(e) => update("name", e.target.value)} error={errors.name} />
                <TextField label="Phone Number" required type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} error={errors.phone} />
              </div>
              <div className="mt-5">
                <TextField label="Email" required type="email" value={form.email} onChange={(e) => update("email", e.target.value)} error={errors.email} />
              </div>
            </div>

            <div>
              <p className="eyebrow mb-4 !text-[11px]">Shipping Address</p>
              <div className="space-y-5">
                <TextField label="Address Line 1" required value={form.line1} onChange={(e) => update("line1", e.target.value)} error={errors.line1} />
                <TextField label="Address Line 2 (optional)" value={form.line2} onChange={(e) => update("line2", e.target.value)} />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <TextField label="City" required value={form.city} onChange={(e) => update("city", e.target.value)} error={errors.city} />
                  <div>
                    <label className="block text-sm text-[var(--color-paper)]/85 mb-1.5">
                      State <span className="text-[var(--color-gold)]">*</span>
                    </label>
                    <select
                      value={form.state}
                      onChange={(e) => update("state", e.target.value)}
                      className="w-full bg-[var(--color-ink)] border border-[var(--color-hairline)] px-3.5 py-3 text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none transition-colors appearance-none cursor-pointer"
                    >
                      <option value="">Select state</option>
                      {INDIAN_STATES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {errors.state && <p className="text-xs text-[var(--color-danger)] mt-1.5">{errors.state}</p>}
                  </div>
                  <TextField label="Pincode" required inputMode="numeric" maxLength={6} value={form.pincode} onChange={(e) => update("pincode", e.target.value)} error={errors.pincode} />
                </div>
              </div>
            </div>

            <div>
              <p className="eyebrow mb-4 !text-[11px]">Payment Method</p>
              <PaymentMethodSelector value={paymentMethod} onChange={setPaymentMethod} />
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-6 sticky top-24">
              <p className="eyebrow mb-4 !text-[11px]">Order Summary</p>
              <div className="space-y-3 mb-5">
                {items.map((item) => (
                  <div key={item.productId + JSON.stringify(item.personalization)} className="flex justify-between text-sm">
                    <span className="text-[var(--color-paper)]/75 pr-2">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="text-[var(--color-paper)] flex-shrink-0">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>
              <div className="hairline mb-4" />
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-[var(--color-bronze)]">Shipping</span>
                <span className="text-[var(--color-success)]">Free</span>
              </div>
              <div className="flex justify-between text-lg font-[var(--font-display)] mt-3">
                <span>Total</span>
                <span className="text-[var(--color-gold)]">₹{totalAmount.toLocaleString("en-IN")}</span>
              </div>

              {error && <p className="text-sm text-[var(--color-danger)] mt-4">{error}</p>}

              <Button type="submit" disabled={processing} className="w-full mt-6">
                {processing ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Processing…
                  </>
                ) : paymentMethod === "cod" ? (
                  "Place Order"
                ) : (
                  "Pay Now"
                )}
              </Button>
              <p className="text-xs text-[var(--color-bronze)] mt-4 text-center">
                We'll send a proof for your approval before printing.
              </p>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
