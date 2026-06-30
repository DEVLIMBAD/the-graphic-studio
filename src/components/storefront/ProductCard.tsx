import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  const image = product.images[0] ?? "/placeholder-card.png";

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="facet-corner group block bg-[var(--color-surface)] border border-[var(--color-hairline)] hover:border-[var(--color-hairline)] transition-colors"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-surface-2)]">
        <Image
          src={image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {product.stockStatus === "made-to-order" && (
          <span className="absolute top-3 left-3 eyebrow !text-[10px] bg-[var(--color-ink)]/80 px-2 py-1">
            Made to Order
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="eyebrow !text-[10px] mb-1.5">
          {product.category.replace("-", " ")}
        </p>
        <h3 className="font-[var(--font-display)] text-lg text-[var(--color-paper)] leading-snug mb-2">
          {product.name}
        </h3>
        <div className="flex items-baseline gap-2">
          <span className="text-[var(--color-gold)] font-medium">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-[var(--color-bronze-dim)] line-through">
              ₹{product.compareAtPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
