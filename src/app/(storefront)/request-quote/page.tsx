import { Suspense } from "react";
import QuoteRequestForm from "@/components/storefront/QuoteRequestForm";

export const metadata = {
  title: "Request a Quote | The Graphic Studio",
  description:
    "Tell us about your custom design project — logo, branding, business cards, or a bespoke Kankotri — and we'll get back to you with a quote.",
};

export default function RequestQuotePage() {
  return (
    <div className="max-w-2xl mx-auto px-5 md:px-8 py-14">
      <p className="eyebrow mb-3">Custom Design</p>
      <h1 className="font-[var(--font-display)] text-4xl md:text-5xl mb-4">
        Request a Quote
      </h1>
      <p className="text-[var(--color-paper)]/65 mb-10">
        Tell us a little about what you need, and our team will follow up
        with a quote and timeline — usually within 1–2 business days.
      </p>

      <Suspense fallback={<div className="text-[var(--color-bronze)] text-sm">Loading form…</div>}>
        <QuoteRequestForm />
      </Suspense>
    </div>
  );
}
