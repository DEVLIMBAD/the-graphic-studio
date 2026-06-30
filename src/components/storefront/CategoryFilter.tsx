import Link from "next/link";
import { PRODUCT_CATEGORIES } from "@/lib/constants";

export default function CategoryFilter({
  active,
}: {
  active?: string;
}) {
  return (
    <div className="flex flex-wrap gap-3">
      <Link
        href="/shop"
        className={`px-4 py-2 text-sm border transition-colors ${
          !active
            ? "border-[var(--color-gold)] text-[var(--color-gold)]"
            : "border-[var(--color-hairline)] text-[var(--color-paper)]/70 hover:border-[var(--color-bronze)]"
        }`}
      >
        All Designs
      </Link>
      {PRODUCT_CATEGORIES.map((c) => (
        <Link
          key={c.slug}
          href={`/shop?category=${c.slug}`}
          className={`px-4 py-2 text-sm border transition-colors ${
            active === c.slug
              ? "border-[var(--color-gold)] text-[var(--color-gold)]"
              : "border-[var(--color-hairline)] text-[var(--color-paper)]/70 hover:border-[var(--color-bronze)]"
          }`}
        >
          {c.label}
        </Link>
      ))}
    </div>
  );
}
