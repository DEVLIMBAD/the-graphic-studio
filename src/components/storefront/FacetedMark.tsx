export default function FacetedMark({ className = "" }: { className?: string }) {
  // A simplified line-art echo of the brand mark's faceted hexagonal G —
  // used as ambient background art on the hero, never as a logo replacement.
  return (
    <svg
      viewBox="0 0 400 460"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M260 40 L340 110 L340 180 L300 210 L300 150 L260 110 L140 110 L100 150 L100 310 L140 350 L200 350 L200 280 L260 280 L300 240 L300 380 L260 420 L140 420 L60 350 L60 110 L140 40 Z"
        stroke="url(#facetGrad)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M200 280 L260 280"
        stroke="url(#facetGrad)"
        strokeWidth="1.5"
      />
      <defs>
        <linearGradient id="facetGrad" x1="0" y1="0" x2="400" y2="460">
          <stop offset="0%" stopColor="var(--color-gold-deep)" />
          <stop offset="50%" stopColor="var(--color-gold-light)" />
          <stop offset="100%" stopColor="var(--color-gold-deep)" />
        </linearGradient>
      </defs>
    </svg>
  );
}
