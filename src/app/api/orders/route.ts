import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

function generateOrderNumber(): string {
  const date = new Date();
  const datePart = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(
    date.getDate()
  ).padStart(2, "0")}`;
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `TGS-${datePart}-${randomPart}`;
}

// Cash on Delivery orders skip Razorpay entirely — created directly here
// with paymentStatus "pending" (collected at delivery, not online).
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customer, items, totalAmount, paymentMethod } = body;

    if (!customer || !items?.length || !totalAmount || paymentMethod !== "cod") {
      return NextResponse.json(
        { error: "Invalid order data" },
        { status: 400 }
      );
    }

    await connectDB();

    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      customer,
      items,
      totalAmount,
      paymentMethod: "cod",
      paymentStatus: "pending",
      orderStatus: "pending",
    });

    // TODO: send order confirmation email + notify admin via Resend.

    return NextResponse.json({ orderNumber: order.orderNumber }, { status: 201 });
  } catch (err) {
    console.error("POST /api/orders error:", err);
    return NextResponse.json(
      { error: "Failed to place order. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  // Admin-only: viewing all orders requires an authenticated session.
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    const filter: Record<string, unknown> = {};
    if (status) filter.orderStatus = status;

    const orders = await Order.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ orders });
  } catch (err) {
    console.error("GET /api/orders error:", err);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
