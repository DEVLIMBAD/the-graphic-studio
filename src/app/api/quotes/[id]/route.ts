import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import QuoteRequest from "@/models/QuoteRequest";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const { id } = await params;
    const body = await req.json();

    const quote = await QuoteRequest.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    if (!quote) {
      return NextResponse.json({ error: "Quote not found" }, { status: 404 });
    }
    return NextResponse.json({ quote });
  } catch (err) {
    console.error("PUT /api/quotes/[id] error:", err);
    return NextResponse.json({ error: "Failed to update quote" }, { status: 500 });
  }
}
