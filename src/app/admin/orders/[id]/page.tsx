import { notFound } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import AdminOrderDetail from "@/components/admin/AdminOrderDetail";
import { connectDB } from "@/lib/db";
import OrderModel from "@/models/Order";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  await connectDB();
  const order = await OrderModel.findById(id).lean();

  if (!order) notFound();

  return (
    <AdminShell title={`Order ${order.orderNumber}`} description="Order details and fulfillment">
      <AdminOrderDetail order={JSON.parse(JSON.stringify(order))} />
    </AdminShell>
  );
}
