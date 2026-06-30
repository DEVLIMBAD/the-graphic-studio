import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { customerAuthOptions } from "@/lib/customer-auth";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import Customer from "@/models/Customer";

export async function GET() {
  const session = await getServerSession(customerAuthOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const customerId = (session.user as { id: string }).id;

    const [orders, customer] = await Promise.all([
      Order.find({ customerId }).sort({ createdAt: -1 }).lean(),
      Customer.findById(customerId).select("-passwordHash").lean(),
    ]);

    return NextResponse.json({ orders, customer });
  } catch (err) {
    console.error("GET /api/account error:", err);
    return NextResponse.json({ error: "Failed to load account" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getServerSession(customerAuthOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const customerId = (session.user as { id: string }).id;
    const body = await req.json();

    const customer = await Customer.findByIdAndUpdate(
      customerId,
      { savedAddress: body.savedAddress, phone: body.phone },
      { new: true, runValidators: true }
    ).select("-passwordHash");

    return NextResponse.json({ customer });
  } catch (err) {
    console.error("PUT /api/account error:", err);
    return NextResponse.json({ error: "Failed to update account" }, { status: 500 });
  }
}
