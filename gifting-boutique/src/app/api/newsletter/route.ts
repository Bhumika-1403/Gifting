import { NextRequest, NextResponse } from "next/server";
import { subscribeNewsletter } from "@/lib/db/repositories/customRequestRepo";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim() || "";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const result = subscribeNewsletter(email);
    return NextResponse.json({
      ...result,
      message: result.alreadyExists
        ? "You are already on our thoughtful gifting list."
        : "Welcome to BRAND NAME — thank you for joining our notes.",
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Subscription failed" },
      { status: 500 }
    );
  }
}
