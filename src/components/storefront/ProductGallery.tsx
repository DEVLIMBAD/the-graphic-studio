"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({
  images,
  productName,
}: {
  images: string[];
  productName: string;
}) {
  const displayImages = images.length > 0 ? images : ["/placeholder-card.png"];
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-[4/5] bg-[var(--color-surface)] border border-[var(--color-hairline)] overflow-hidden">
        <Image
          src={displayImages[active]}
          alt={productName}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority
        />
      </div>
      {displayImages.length > 1 && (
        <div className="flex gap-3 mt-4">
          {displayImages.map((img, i) => (
            <button
              key={img + i}
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              className={`relative w-16 h-16 border overflow-hidden transition-colors ${
                active === i
                  ? "border-[var(--color-gold)]"
                  : "border-[var(--color-hairline)] hover:border-[var(--color-bronze)]"
              }`}
            >
              <Image src={img} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
