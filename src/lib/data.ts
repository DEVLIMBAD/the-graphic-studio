import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import type { Product as ProductType } from "@/types";

// These helpers are called directly from Server Components, so they hit
// MongoDB straight away rather than going through the /api/products HTTP
// route — faster, and avoids needing an absolute URL during the build.

export async function getActiveProducts(params?: {
  category?: string;
}): Promise<ProductType[]> {
  await connectDB();
  const filter: Record<string, unknown> = { status: "active" };
  if (params?.category) filter.category = params.category;

  const products = await Product.find(filter).sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(products));
}

export async function getProductBySlug(
  slug: string
): Promise<ProductType | null> {
  await connectDB();
  const product = await Product.findOne({ slug, status: "active" }).lean();
  if (!product) return null;
  return JSON.parse(JSON.stringify(product));
}

export async function getFeaturedProducts(limit = 8): Promise<ProductType[]> {
  await connectDB();
  const products = await Product.find({ status: "active" })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();
  return JSON.parse(JSON.stringify(products));
}
