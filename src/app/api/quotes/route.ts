import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import QuoteRequest from "@/models/QuoteRequest";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { name, email, phone, serviceType, description } = body;
    if (!name || !email || !phone || !serviceType || !description) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    await connectDB();

    const quote = await QuoteRequest.create({
      name,
      email,
      phone,
      serviceType,
      budgetRange: body.budgetRange,
      description,
      referenceFiles: body.referenceFiles ?? [],
    });

    // TODO: send notification email to studio inbox via Resend once
    // RESEND_API_KEY is configured (see .env.example).

    return NextResponse.json({ quote }, { status: 201 });
  } catch (err) {
    console.error("POST /api/quotes error:", err);
    return NextResponse.json(
      { error: "Failed to submit request. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  // Admin-only: viewing quote requests requires an authenticated session.
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;

    const quotes = await QuoteRequest.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ quotes });
  } catch (err) {
    console.error("GET /api/quotes error:", err);
    return NextResponse.json(
      { error: "Failed to fetch quote requests" },
      { status: 500 }
    );
  }
}
