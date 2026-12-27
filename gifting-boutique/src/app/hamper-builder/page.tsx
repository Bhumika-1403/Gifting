import type { Metadata } from "next";
import { HamperBuilderClient } from "@/components/HamperBuilderClient";
import { listProducts } from "@/lib/db/repositories/productRepo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Build Your Own Hamper | BRAND NAME",
  description:
    "Mix and match keepsake boxes, chocolates, flowers, customised diaries, hand-painted jars, and cards into a custom gift hamper.",
};

export default async function HamperBuilderPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const preselect = Array.isArray(params.preselect)
    ? params.preselect[0]
    : params.preselect;

  const eligibleProducts = listProducts({ hamperEligible: true });

  return (
    <HamperBuilderClient
      eligibleProducts={eligibleProducts}
      preselectedProductId={preselect}
    />
  );
}
