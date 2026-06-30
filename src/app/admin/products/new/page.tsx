import AdminShell from "@/components/admin/AdminShell";
import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <AdminShell title="Add Product" description="Create a new ready-made design">
      <ProductForm />
    </AdminShell>
  );
}
