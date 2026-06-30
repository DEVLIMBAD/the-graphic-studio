import AdminShell from "@/components/admin/AdminShell";
import AdminProductsList from "@/components/admin/AdminProductsList";

export default function AdminProductsPage() {
  return (
    <AdminShell
      title="Products"
      description="Manage your ready-made catalog"
    >
      <AdminProductsList />
    </AdminShell>
  );
}
