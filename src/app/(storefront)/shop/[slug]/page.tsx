import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductBySlug, getActiveProducts } from "@/lib/data";
import ProductGallery from "@/components/storefront/ProductGallery";
import PersonalizationForm from "@/components/storefront/PersonalizationForm";
import ProductCard from "@/components/storefront/ProductCard";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import type { Metadata } from "next";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const product = await getProductBySlug(slug);
    if (!product) return { title: "Product Not Found | The Graphic Studio" };
    return {
      title: `${product.name} | The Graphic Studio`,
      description: product.description,
    };
  } catch {
    return { title: "The Graphic Studio" };
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let product;
  try {
    product = await getProductBySlug(slug);
  } catch {
    product = null;
  }

  if (!product) notFound();

  let related: Awaited<ReturnType<typeof getActiveProducts>> = [];
  try {
    related = (await getActiveProducts({ category: product.category }))
      .filter((p) => p._id !== product._id)
      .slice(0, 4);
  } catch {
    related = [];
  }

  const categoryLabel = PRODUCT_CATEGORIES.find(
    (c) => c.slug === product.category
  )?.label;

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="text-xs text-[var(--color-bronze)] mb-8 flex items-center gap-2">
        <Link href="/shop" className="hover:text-[var(--color-gold)]">
          Shop
        </Link>
        <span>/</span>
        <Link
          href={`/shop?category=${product.category}`}
          className="hover:text-[var(--color-gold)]"
        >
          {categoryLabel}
        </Link>
        <span>/</span>
        <span className="text-[var(--color-paper)]/60">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <ProductGallery images={product.images} productName={product.name} />

        <div>
          <p className="eyebrow mb-3">{categoryLabel}</p>
          <h1 className="font-[var(--font-display)] text-4xl mb-4">
            {product.name}
          </h1>
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-2xl text-[var(--color-gold)] font-medium">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.compareAtPrice && (
              <span className="text-base text-[var(--color-bronze-dim)] line-through">
                ₹{product.compareAtPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <p className="text-[var(--color-paper)]/70 leading-relaxed mb-8">
            {product.description}
          </p>

          <PersonalizationForm product={product} />
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-24">
          <p className="eyebrow mb-3">You May Also Like</p>
          <h2 className="font-[var(--font-display)] text-3xl mb-8">
            More from {categoryLabel}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
