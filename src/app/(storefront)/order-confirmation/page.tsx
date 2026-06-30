import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import OrderConfirmationContent from "@/components/storefront/OrderConfirmationContent";

export const metadata = {
  title: "Order Confirmation | The Graphic Studio",
};

export default function OrderConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-24">
          <Loader2 size={28} className="animate-spin text-[var(--color-gold)]" />
        </div>
      }
    >
      <OrderConfirmationContent />
    </Suspense>
  );
}
