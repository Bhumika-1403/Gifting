import { NextRequest, NextResponse } from "next/server";
import { saveContactMessage } from "@/lib/db/repositories/customRequestRepo";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    };

    if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const saved = saveContactMessage({
      name: body.name.trim(),
      email: body.email.trim(),
      subject: body.subject?.trim() || "General Inquiry",
      message: body.message.trim(),
    });

    return NextResponse.json({ id: saved.id, status: "received" }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to send message" },
      { status: 500 }
    );
  }
}
