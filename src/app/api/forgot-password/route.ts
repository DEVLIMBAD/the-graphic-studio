import { NextResponse } from "next/server";
import crypto from "crypto";

import { connectDB } from "@/lib/db";
import Customer from "@/models/Customer";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    console.log("===========");
    console.log("BODY:", body);
    console.log("===========");

    const { email } = body;

    if (!email) {
      console.log("❌ Email missing");

      return NextResponse.json(
        {
          message: "Email is required.",
        },
        {
          status: 400,
        }
      );
    }

    await connectDB();

    const customer = await Customer.findOne({
      email: email.toLowerCase(),
    });

    // Never reveal whether email exists
    if (!customer) {
      return NextResponse.json({
        message:
          "If an account exists with this email, a reset link will be sent.",
      });
    }

    // Generate secure token
    const resetToken = crypto.randomBytes(32).toString("hex");

    // Hash token before storing
    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    customer.resetPasswordToken = hashedToken;
    customer.resetPasswordExpires = new Date(
      Date.now() + 30 * 60 * 1000 // 30 minutes
    );

    await customer.save();

    // We'll send email in the next step
    console.log("Reset Token:", resetToken);

    return NextResponse.json({
      message:
        "If an account exists with this email, a reset link will be sent.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Something went wrong.",
      },
      {
        status: 500,
      }
    );
  }
}