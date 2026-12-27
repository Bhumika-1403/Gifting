import { NextRequest, NextResponse } from "next/server";
import {
  calculateOrderTotals,
  createOrder,
  listOrders,
} from "@/lib/db/repositories/orderRepo";
import { createRazorpayOrderIfConfigured } from "@/lib/payments/razorpayService";
import type { CartItem, OrderRecord } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get("email") ?? undefined;
  const orders = listOrders(email);
  return NextResponse.json({ orders });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      customerName?: string;
      customerEmail?: string;
      customerPhone?: string;
      shippingAddress?: OrderRecord["shippingAddress"];
      giftMessage?: string;
      items?: CartItem[];
      couponCode?: string;
    };

    if (
      !body.customerName?.trim() ||
      !body.customerEmail?.trim() ||
      !body.customerPhone?.trim() ||
      !body.shippingAddress?.line1?.trim() ||
      !body.shippingAddress?.city?.trim() ||
      !body.shippingAddress?.state?.trim() ||
      !body.shippingAddress?.pincode?.trim()
    ) {
      return NextResponse.json(
        { error: "Please complete all required customer and shipping address fields." },
        { status: 400 }
      );
    }

    if (!body.items || body.items.length === 0) {
      return NextResponse.json(
        { error: "Your shopping bag is empty." },
        { status: 400 }
      );
    }

    const totals = calculateOrderTotals(body.items, body.couponCode);
    const receipt = `rcpt_${Date.now()}`;
    const razorpay = await createRazorpayOrderIfConfigured({
      amountInr: totals.totalInr,
      receipt,
    });

    const paymentStatus = razorpay.created
      ? "pending_payment"
      : "awaiting_gateway_setup";

    const order = createOrder({
      customerName: body.customerName.trim(),
      customerEmail: body.customerEmail.trim(),
      customerPhone: body.customerPhone.trim(),
      shippingAddress: {
        line1: body.shippingAddress.line1.trim(),
        line2: body.shippingAddress.line2?.trim() || "",
        city: body.shippingAddress.city.trim(),
        state: body.shippingAddress.state.trim(),
        pincode: body.shippingAddress.pincode.trim(),
      },
      giftMessage: body.giftMessage?.trim(),
      items: body.items,
      couponCode: body.couponCode,
      paymentStatus,
      razorpayOrderId: razorpay.razorpayOrderId,
    });

    return NextResponse.json(
      {
        order,
        gateway: razorpay.status,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not place order" },
      { status: 500 }
    );
  }
}
