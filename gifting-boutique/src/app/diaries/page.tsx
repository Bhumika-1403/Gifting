import type { Metadata } from "next";
import { DiaryStudioClient } from "@/components/DiaryStudioClient";
import type { DiaryType } from "@/lib/types";

export const metadata: Metadata = {
  title: "Customised Diary Studio | BRAND NAME",
  description:
    "Design your personalised Birthday, Anniversary, Couple, Best Friend, Travel, or Memory Diary with photo uploads.",
};

const VALID_TYPES = new Set<DiaryType>([
  "birthday",
  "anniversary",
  "couple",
  "best-friend",
  "travel",
  "custom-memory",
]);

export default async function DiariesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const rawType = Array.isArray(params.type) ? params.type[0] : params.type;
  const initialType: DiaryType =
    rawType && VALID_TYPES.has(rawType as DiaryType)
      ? (rawType as DiaryType)
      : "couple";

  return <DiaryStudioClient initialType={initialType} />;
}
