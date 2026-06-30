import AdminShell from "@/components/admin/AdminShell";
import AdminQuotesInbox from "@/components/admin/AdminQuotesInbox";

export default function AdminQuotesPage() {
  return (
    <AdminShell
      title="Quotes & Messages"
      description="Custom design requests and general inquiries"
    >
      <AdminQuotesInbox />
    </AdminShell>
  );
}
