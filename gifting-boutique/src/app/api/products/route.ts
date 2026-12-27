import { NextRequest, NextResponse } from "next/server";
import { createProductAdmin, listProducts } from "@/lib/db/repositories/productRepo";
import type { ProductCategory } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const products = listProducts({
    category: searchParams.get("category") ?? undefined,
    relationship: searchParams.get("relationship") ?? undefined,
    occasion: searchParams.get("occasion") ?? undefined,
    search: searchParams.get("search") ?? undefined,
    personalisable: searchParams.get("personalisable") === "true",
    hamperEligible: searchParams.get("hamperEligible") === "true",
    bestsellers: searchParams.get("bestsellers") === "true",
    sort: (searchParams.get("sort") as "featured" | "price-asc" | "price-desc" | "newest") ?? "featured",
  });

  return NextResponse.json({ products });
}

export async function POST(request: NextRequest) {
  try {
    const adminToken = process.env.ADMIN_ACCESS_TOKEN?.trim();
    if (adminToken) {
      const provided = request.headers.get("x-admin-token");
      if (provided !== adminToken) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const body = (await request.json()) as {
      name?: string;
      subtitle?: string;
      description?: string;
      priceInr?: number;
      category?: ProductCategory;
      stock?: number;
      isPersonalisable?: boolean;
      hamperEligible?: boolean;
      image?: string;
    };

    if (!body.name || !body.priceInr || !body.category) {
      return NextResponse.json(
        { error: "Product name, priceInr, and category are required." },
        { status: 400 }
      );
    }

    const created = createProductAdmin({
      name: body.name.trim(),
      subtitle: body.subtitle?.trim() || "Handcrafted boutique piece",
      description:
        body.description?.trim() ||
        "Thoughtfully curated and finished to order at BRAND NAME.",
      priceInr: Number(body.priceInr),
      category: body.category,
      stock: Number(body.stock ?? 10),
      isPersonalisable: Boolean(body.isPersonalisable),
      hamperEligible: Boolean(body.hamperEligible),
      image: body.image,
    });

    return NextResponse.json({ product: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create product" },
      { status: 500 }
    );
  }
}
