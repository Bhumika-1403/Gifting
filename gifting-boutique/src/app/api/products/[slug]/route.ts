import { NextRequest, NextResponse } from "next/server";
import { getProductBySlug, updateProductAdmin } from "@/lib/db/repositories/productRepo";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const product = getProductBySlug(slug);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
  return NextResponse.json({ product });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const adminToken = process.env.ADMIN_ACCESS_TOKEN?.trim();
    if (adminToken) {
      const provided = request.headers.get("x-admin-token");
      if (provided !== adminToken) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const { slug } = await context.params;
    const existing = getProductBySlug(slug);
    if (!existing) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const body = (await request.json()) as {
      priceInr?: number;
      stock?: number;
      isBestseller?: boolean;
      badge?: string;
    };

    const updated = updateProductAdmin(existing.id, body);
    return NextResponse.json({ product: updated });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update product" },
      { status: 500 }
    );
  }
}
