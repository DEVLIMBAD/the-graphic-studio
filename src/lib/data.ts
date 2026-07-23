import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import Category from "@/models/Category";
import type { Product as ProductType } from "@/types";
import type { ICategory } from "@/models/Category";

export type CategoryData = {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  deliveryType: "physical" | "digital";
  sortOrder: number;
};

let seeded = false;
async function ensureCategoriesSeeded() {
  if (seeded) return;
  const { seedCategories } = await import("@/lib/seed-categories");
  await seedCategories();
  seeded = true;
}

export async function getActiveCategories(): Promise<CategoryData[]> {
  await connectDB();
  await ensureCategoriesSeeded();
  const categories = await Category.find({ isActive: true })
    .sort({ sortOrder: 1, name: 1 })
    .select("name slug description deliveryType sortOrder")
    .lean();
  return JSON.parse(JSON.stringify(categories));
}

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
