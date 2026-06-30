import AdminShell from "@/components/admin/AdminShell";
import AdminOrdersList from "@/components/admin/AdminOrdersList";

export default function AdminOrdersPage() {
  return (
    <AdminShell title="Orders" description="Track and fulfill customer orders">
      <AdminOrdersList />
    </AdminShell>
  );
}
