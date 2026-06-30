import { ORDER_STATUS_LABELS } from "@/lib/constants";

const STATUS_COLORS: Record<string, string> = {
  pending: "text-[var(--color-bronze)] border-[var(--color-bronze)]/40",
  "proof-sent": "text-[var(--color-gold)] border-[var(--color-gold)]/40",
  "proof-approved": "text-[var(--color-success)] border-[var(--color-success)]/40",
  printing: "text-[var(--color-gold)] border-[var(--color-gold)]/40",
  shipped: "text-[var(--color-success)] border-[var(--color-success)]/40",
  delivered: "text-[var(--color-success)] border-[var(--color-success)]/40",
  cancelled: "text-[var(--color-danger)] border-[var(--color-danger)]/40",
};

export default function OrderStatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-block text-xs px-2.5 py-1 border rounded-full ${
        STATUS_COLORS[status] ?? "text-[var(--color-bronze)] border-[var(--color-hairline)]"
      }`}
    >
      {ORDER_STATUS_LABELS[status] ?? status}
    </span>
  );
}
