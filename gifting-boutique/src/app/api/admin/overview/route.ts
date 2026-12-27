import { NextRequest, NextResponse } from "next/server";
import {
  listCustomGiftRequests,
  listNewsletterSubscribers,
  updateCustomGiftRequestStatus,
} from "@/lib/db/repositories/customRequestRepo";
import { listOrders, updateOrderStatus } from "@/lib/db/repositories/orderRepo";
import { listProducts } from "@/lib/db/repositories/productRepo";
import { getRazorpayGatewayStatus } from "@/lib/payments/razorpayService";
import type { CustomGiftRequestRecord, OrderRecord } from "@/lib/types";

function checkAdminAuth(request: NextRequest): boolean {
  const token = process.env.ADMIN_ACCESS_TOKEN?.trim();
  if (!token) return true;
  return request.headers.get("x-admin-token") === token;
}

export async function GET(request: NextRequest) {
  if (!checkAdminAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const products = listProducts();
  const orders = listOrders();
  const customRequests = listCustomGiftRequests();
  const subscribers = listNewsletterSubscribers();
  const gateway = getRazorpayGatewayStatus();

  return NextResponse.json({
    products,
    orders,
    customRequests,
    subscribers,
    gateway,
    storageProvider: process.env.UPLOAD_STORAGE_PROVIDER || "local",
    authProtected: Boolean(process.env.ADMIN_ACCESS_TOKEN?.trim()),
  });
}

export async function PATCH(request: NextRequest) {
  if (!checkAdminAuth(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as {
    kind: "order" | "customRequest";
    id: string;
    status: string;
  };

  if (body.kind === "order") {
    const updated = updateOrderStatus(
      body.id,
      body.status as OrderRecord["orderStatus"]
    );
    return NextResponse.json({ order: updated });
  }

  if (body.kind === "customRequest") {
    const updated = updateCustomGiftRequestStatus(
      body.id,
      body.status as CustomGiftRequestRecord["status"]
    );
    return NextResponse.json({ request: updated });
  }

  return NextResponse.json({ error: "Invalid kind" }, { status: 400 });
}
