import Link from "next/link";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import FacetedMark from "@/components/storefront/FacetedMark";
import ProductCard from "@/components/storefront/ProductCard";
import { PRODUCT_CATEGORIES, SERVICES } from "@/lib/constants";
import { getFeaturedProducts } from "@/lib/data";

export const revalidate = 60;

export default async function HomePage() {
  let featured: Awaited<ReturnType<typeof getFeaturedProducts>> = [];
  try {
    featured = await getFeaturedProducts(8);
  } catch {
    // DB not configured yet during initial setup — page still renders.
    featured = [];
  }

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[var(--color-hairline)]">
        <FacetedMark className="absolute right-[-60px] top-1/2 -translate-y-1/2 w-[340px] md:w-[460px] opacity-[0.12] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-24 md:py-32 relative">
          <p className="eyebrow mb-5">Premium Design Studio</p>
          <h1 className="font-[var(--font-display)] text-5xl md:text-7xl leading-[1.05] max-w-3xl">
            Designing <span className="text-gold-gradient italic">First Impressions</span>
          </h1>
          <p className="mt-6 text-[var(--color-paper)]/75 max-w-xl text-lg">
            Kankotri, wedding cards, and invitations — ready to order or designed
            entirely around your story. Plus branding and print design built for
            people who care how they're remembered.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/shop">Browse the Collection</Button>
            <Button href="/request-quote" variant="outline">
              Request a Custom Design
            </Button>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-20">
        <SectionHeading eyebrow="Ready to Order" title="Shop by Category" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop?category=${cat.slug}`}
              className="facet-corner group relative bg-[var(--color-surface)] border border-[var(--color-hairline)] p-8 h-44 flex flex-col justify-end transition-colors hover:border-[var(--color-hairline)]"
            >
              <h3 className="font-[var(--font-display)] text-2xl group-hover:text-[var(--color-gold)] transition-colors">
                {cat.label}
              </h3>
              <span className="text-sm text-[var(--color-bronze)] mt-1">
                View collection →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      {featured.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 md:px-8 py-20">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <SectionHeading eyebrow="Latest Arrivals" title="Featured Designs" />
            <Link
              href="/shop"
              className="text-sm text-[var(--color-gold)] border-b border-[var(--color-gold)]/40 hover:border-[var(--color-gold)] transition-colors"
            >
              View all designs →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-10">
            {featured.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* SERVICES */}
      <section className="bg-[var(--color-surface)] border-y border-[var(--color-hairline)] py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading
            eyebrow="Bespoke Work"
            title="Or, Let's Design Something Just for You"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px mt-10 bg-[var(--color-hairline)]">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="bg-[var(--color-surface)] p-8 hover:bg-[var(--color-surface-2)] transition-colors group"
              >
                <h3 className="font-[var(--font-display)] text-xl mb-2 group-hover:text-[var(--color-gold)] transition-colors">
                  {s.title}
                </h3>
                <p className="text-sm text-[var(--color-paper)]/65 leading-relaxed">
                  {s.shortDescription}
                </p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button href="/services" variant="outline">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-24 text-center">
        <h2 className="font-[var(--font-display)] text-3xl md:text-4xl max-w-2xl mx-auto">
          Every detail, designed with intention.
        </h2>
        <p className="text-[var(--color-paper)]/70 mt-4 max-w-lg mx-auto">
          Tell us about your event or brand, and we'll bring it to print.
        </p>
        <div className="mt-8">
          <Button href="/contact">Get in Touch</Button>
        </div>
      </section>
    </div>
  );
}
