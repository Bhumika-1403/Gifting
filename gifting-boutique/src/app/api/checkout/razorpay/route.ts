import { NextResponse } from "next/server";
import { getRazorpayGatewayStatus } from "@/lib/payments/razorpayService";

export async function GET() {
  const status = getRazorpayGatewayStatus();
  return NextResponse.json(status);
}
