import ProductCard from "@/components/storefront/ProductCard";
import CategoryFilter from "@/components/storefront/CategoryFilter";
import { getActiveProducts, getActiveCategories } from "@/lib/data";

export const revalidate = 60;

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  let products: Awaited<ReturnType<typeof getActiveProducts>> = [];
  let categories: Awaited<ReturnType<typeof getActiveCategories>> = [];

  try {
    [products, categories] = await Promise.all([
      getActiveProducts({ category }),
      getActiveCategories(),
    ]);
  } catch {
    products = [];
    categories = [];
  }

  const categoryLabel = categories.find((c) => c.slug === category)?.name;

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-14">
      <p className="eyebrow mb-3">Ready to Order</p>
      <h1 className="font-[var(--font-display)] text-4xl md:text-5xl mb-2">
        {categoryLabel ?? "The Collection"}
      </h1>
      <p className="text-[var(--color-paper)]/65 max-w-xl mb-8">
        Pick a design, personalize the details, and we'll print and ship it to
        your door. Don't see exactly what you need?{" "}
        <a
          href="/request-quote"
          className="text-[var(--color-gold)] border-b border-[var(--color-gold)]/40 hover:border-[var(--color-gold)]"
        >
          Request a custom design
        </a>
        .
      </p>

      <CategoryFilter active={category} categories={categories} />

      {products.length === 0 ? (
        <div className="mt-16 text-center py-20 border border-dashed border-[var(--color-hairline)]">
          <p className="text-[var(--color-paper)]/60">
            No designs here yet — check back soon, or request a custom design.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-10">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
