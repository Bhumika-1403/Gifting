import { NextRequest, NextResponse } from "next/server";
import {
  createCustomGiftRequest,
  listCustomGiftRequests,
} from "@/lib/db/repositories/customRequestRepo";
import type { UploadedAsset } from "@/lib/types";

export async function GET() {
  const requests = listCustomGiftRequests();
  return NextResponse.json({ requests });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      customerName?: string;
      email?: string;
      phone?: string;
      recipientFor?: string;
      occasion?: string;
      budgetInr?: string;
      giftDescription?: string;
      preferredDeliveryDate?: string;
      referenceImages?: UploadedAsset[];
    };

    if (
      !body.customerName?.trim() ||
      !body.email?.trim() ||
      !body.phone?.trim() ||
      !body.recipientFor?.trim() ||
      !body.occasion?.trim() ||
      !body.budgetInr?.trim() ||
      !body.giftDescription?.trim()
    ) {
      return NextResponse.json(
        { error: "Please fill in all required fields to share your custom gift idea." },
        { status: 400 }
      );
    }

    const created = createCustomGiftRequest({
      customerName: body.customerName.trim(),
      email: body.email.trim(),
      phone: body.phone.trim(),
      recipientFor: body.recipientFor.trim(),
      occasion: body.occasion.trim(),
      budgetInr: body.budgetInr.trim(),
      giftDescription: body.giftDescription.trim(),
      preferredDeliveryDate: body.preferredDeliveryDate?.trim(),
      referenceImages: body.referenceImages ?? [],
    });

    return NextResponse.json({ request: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to save request" },
      { status: 500 }
    );
  }
}
