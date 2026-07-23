import AdminShell from "@/components/admin/AdminShell";
import AdminCategoriesManager from "@/components/admin/AdminCategoriesManager";

export default function AdminCategoriesPage() {
  return (
    <AdminShell
      title="Categories"
      description="Manage your shop categories — add Baby Shower, Video Invitations, or any new type"
    >
      <AdminCategoriesManager />
    </AdminShell>
  );
}
