import { NextRequest, NextResponse } from "next/server";
import { uploadImageBase64 } from "@/lib/cloudinary";

// Used by the Request a Quote form (reference images) and the Admin product
// form (product photos). Accepts a base64 data URL and a target folder.
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { base64Data, folder } = body;

    if (!base64Data || !folder) {
      return NextResponse.json(
        { error: "Missing base64Data or folder" },
        { status: 400 }
      );
    }

    const url = await uploadImageBase64(base64Data, folder);
    return NextResponse.json({ url });
  } catch (err) {
    console.error("POST /api/upload error:", err);
    return NextResponse.json(
      { error: "Upload failed. Please try again." },
      { status: 500 }
    );
  }
}
