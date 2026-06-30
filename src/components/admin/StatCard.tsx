import type { LucideIcon } from "lucide-react";

export default function StatCard({
  label,
  value,
  icon: Icon,
  highlight,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  highlight?: boolean;
}) {
  return (
    <div className="border border-[var(--color-hairline)] bg-[var(--color-surface)] p-5">
      <div className="flex items-center justify-between mb-3">
        <Icon size={18} className="text-[var(--color-gold)]" strokeWidth={1.5} />
        {highlight && (
          <span className="w-2 h-2 rounded-full bg-[var(--color-gold)]" />
        )}
      </div>
      <p className="text-2xl font-[var(--font-display)] text-[var(--color-paper)]">
        {value}
      </p>
      <p className="text-xs text-[var(--color-bronze)] mt-1">{label}</p>
    </div>
  );
}
