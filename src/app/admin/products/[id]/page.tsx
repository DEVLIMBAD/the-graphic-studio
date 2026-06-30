import { notFound } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import ProductForm from "@/components/admin/ProductForm";
import { connectDB } from "@/lib/db";
import ProductModel from "@/models/Product";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  await connectDB();
  const product = await ProductModel.findById(id).lean();

  if (!product) notFound();

  return (
    <AdminShell title="Edit Product" description={product.name}>
      <ProductForm product={JSON.parse(JSON.stringify(product))} />
    </AdminShell>
  );
}
