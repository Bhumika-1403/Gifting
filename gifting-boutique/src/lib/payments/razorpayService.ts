import crypto from "node:crypto";

export interface RazorpayGatewayStatus {
  configured: boolean;
  provider: "razorpay";
  mode: "live_or_test_configured" | "awaiting_credentials";
  keyIdPublic?: string;
  missingEnvVars: string[];
  message: string;
}

/**
 * Server-side Razorpay readiness service.
 * Never exposes RAZORPAY_KEY_SECRET or webhook secrets to the frontend.
 */
export function getRazorpayGatewayStatus(): RazorpayGatewayStatus {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();

  const missing: string[] = [];
  if (!keyId) missing.push("RAZORPAY_KEY_ID");
  if (!keySecret) missing.push("RAZORPAY_KEY_SECRET");

  if (missing.length > 0) {
    return {
      configured: false,
      provider: "razorpay",
      mode: "awaiting_credentials",
      missingEnvVars: missing,
      message:
        "Razorpay payment gateway credentials are not yet configured. Orders are recorded as awaiting payment gateway activation—no simulated payment is claimed.",
    };
  }

  return {
    configured: true,
    provider: "razorpay",
    mode: "live_or_test_configured",
    keyIdPublic: keyId,
    missingEnvVars: [],
    message: "Razorpay credentials detected on server.",
  };
}

export async function createRazorpayOrderIfConfigured(input: {
  amountInr: number;
  receipt: string;
}): Promise<{
  created: boolean;
  razorpayOrderId?: string;
  status: RazorpayGatewayStatus;
}> {
  const status = getRazorpayGatewayStatus();
  if (!status.configured) {
    return { created: false, status };
  }

  const keyId = process.env.RAZORPAY_KEY_ID!;
  const keySecret = process.env.RAZORPAY_KEY_SECRET!;
  const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${authHeader}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: Math.round(input.amountInr * 100),
      currency: "INR",
      receipt: input.receipt,
      payment_capture: 1,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Razorpay order creation failed (${response.status}): ${errText}`);
  }

  const data = (await response.json()) as { id: string };
  return {
    created: true,
    razorpayOrderId: data.id,
    status,
  };
}

export function verifyRazorpaySignature(params: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}): boolean {
  const secret = process.env.RAZORPAY_KEY_SECRET?.trim();
  if (!secret) return false;

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${params.razorpayOrderId}|${params.razorpayPaymentId}`)
    .digest("hex");

  return crypto.timingSafeEqual(
    Buffer.from(expected),
    Buffer.from(params.razorpaySignature)
  );
}
