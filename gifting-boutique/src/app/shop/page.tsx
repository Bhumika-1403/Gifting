import type { Metadata } from "next";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";
import { listProducts } from "@/lib/db/repositories/productRepo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop All Gifts | BRAND NAME",
  description:
    "Browse personalised diaries, handmade hampers, hand-painted jars, artisanal chocolates, and bouquets.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const products = listProducts();

  const pick = (k: string) => {
    const val = params[k];
    return Array.isArray(val) ? val[0] : val;
  };

  return (
    <ShopCatalogClient
      initialProducts={products}
      initialCategory={pick("category") || "all"}
      initialRelationship={pick("relationship") || "all"}
      initialOccasion={pick("occasion") || "all"}
      initialPersonalisable={pick("personalisable") === "true"}
      initialSearch={pick("search") || ""}
    />
  );
}
