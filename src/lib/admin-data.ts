import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import Order from "@/models/Order";
import QuoteRequest from "@/models/QuoteRequest";
import ContactMessage from "@/models/ContactMessage";

export async function getDashboardStats() {
  await connectDB();

  const [
    totalProducts,
    activeProducts,
    totalOrders,
    pendingOrders,
    awaitingProofApproval,
    newQuotes,
    newMessages,
    recentOrders,
  ] = await Promise.all([
    Product.countDocuments(),
    Product.countDocuments({ status: "active" }),
    Order.countDocuments(),
    Order.countDocuments({ orderStatus: "pending" }),
    Order.countDocuments({ orderStatus: "proof-sent" }),
    QuoteRequest.countDocuments({ status: "new" }),
    ContactMessage.countDocuments({ status: "new" }),
    Order.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  const revenueResult = await Order.aggregate([
    { $match: { paymentStatus: "paid" } },
    { $group: { _id: null, total: { $sum: "$totalAmount" } } },
  ]);
  const totalRevenue = revenueResult[0]?.total ?? 0;

  return {
    totalProducts,
    activeProducts,
    totalOrders,
    pendingOrders,
    awaitingProofApproval,
    newQuotes,
    newMessages,
    totalRevenue,
    recentOrders: JSON.parse(JSON.stringify(recentOrders)),
  };
}
