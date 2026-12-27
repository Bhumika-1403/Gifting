"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Filter, Search, Sparkles, X } from "lucide-react";
import { ProductCard } from "./ProductCard";
import {
  CATEGORY_LABELS,
  OCCASION_CARDS,
  RELATIONSHIP_CARDS,
} from "@/lib/catalog/constants";
import type { Product, ProductCategory } from "@/lib/types";

interface ShopCatalogClientProps {
  initialProducts: Product[];
  initialCategory?: string;
  initialRelationship?: string;
  initialOccasion?: string;
  initialPersonalisable?: boolean;
  initialSearch?: string;
}

export function ShopCatalogClient({
  initialProducts,
  initialCategory = "all",
  initialRelationship = "all",
  initialOccasion = "all",
  initialPersonalisable = false,
  initialSearch = "",
}: ShopCatalogClientProps) {
  const [category, setCategory] = useState(initialCategory);
  const [relationship, setRelationship] = useState(initialRelationship);
  const [occasion, setOccasion] = useState(initialOccasion);
  const [onlyPersonalisable, setOnlyPersonalisable] = useState(initialPersonalisable);
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const filtered = useMemo(() => {
    let list = [...initialProducts];

    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }
    if (relationship !== "all") {
      list = list.filter((p) => p.relationships.includes(relationship as never));
    }
    if (occasion !== "all") {
      list = list.filter((p) => p.occasions.includes(occasion as never));
    }
    if (onlyPersonalisable) {
      list = list.filter((p) => p.isPersonalisable);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (sort === "price-asc") {
      list.sort((a, b) => a.priceInr - b.priceInr);
    } else if (sort === "price-desc") {
      list.sort((a, b) => b.priceInr - a.priceInr);
    } else {
      list.sort(
        (a, b) => Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller))
      );
    }

    return list;
  }, [initialProducts, category, relationship, occasion, onlyPersonalisable, search, sort]);

  const hasActiveFilters =
    category !== "all" ||
    relationship !== "all" ||
    occasion !== "all" ||
    onlyPersonalisable ||
    search.trim().length > 0;

  const resetAll = () => {
    setCategory("all");
    setRelationship("all");
    setOccasion("all");
    setOnlyPersonalisable(false);
    setSearch("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#8d7568]/15 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#945955]">
            Curated Boutique Catalogue
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-[#3a2b24] sm:text-5xl">
            Thoughtful Gifts for Every Story
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#6c574d]">
            Explore customised diaries, handmade hampers, hand-painted jars, flowers,
            chocolates, and keepsakes crafted to feel deeply personal.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/diaries"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#945955]/40 bg-[#f3e0dd]/50 px-4 py-2 text-xs font-medium text-[#3a2b24] transition hover:bg-[#f3e0dd]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#945955]" />
            Diary Personalisation Studio
          </Link>
          <Link
            href="/hamper-builder"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#3a2b24] px-4 py-2 text-xs font-medium text-[#faf6f0] transition hover:bg-[#523d33]"
          >
            Build Your Own Hamper
          </Link>
        </div>
      </div>

      {/* Search & Sort Toolbar */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#8d7568]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products, keepsakes, or themes..."
            className="w-full rounded-full border border-[#8d7568]/25 bg-white/80 py-2.5 pr-4 pl-10 text-sm text-[#3a2b24] placeholder:text-[#8d7568] focus:border-[#945955] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowFiltersMobile((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#8d7568]/30 bg-white px-4 py-2 text-xs font-medium text-[#3a2b24] lg:hidden"
          >
            <Filter className="h-3.5 w-3.5" />
            Filters
          </button>

          <span className="text-xs text-[#6c574d]">
            {filtered.length} {filtered.length === 1 ? "gift" : "gifts"}
          </span>

          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as "featured" | "price-asc" | "price-desc")
            }
            aria-label="Sort products"
            className="rounded-full border border-[#8d7568]/25 bg-white/90 px-4 py-2 text-xs font-medium text-[#3a2b24] focus:border-[#945955] focus:outline-none"
          >
            <option value="featured">Featured &amp; Bestsellers</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Quick Pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
            category === "all"
              ? "bg-[#3a2b24] text-[#faf6f0]"
              : "border border-[#8d7568]/25 bg-white/70 text-[#6c574d] hover:bg-[#f4ece1]"
          }`}
        >
          All Categories
        </button>
        {(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
              category === cat
                ? "bg-[#3a2b24] text-[#faf6f0]"
                : "border border-[#8d7568]/25 bg-white/70 text-[#6c574d] hover:bg-[#f4ece1]"
            }`}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Sidebar Filters */}
        <aside
          className={`space-y-6 lg:col-span-3 ${
            showFiltersMobile ? "block" : "hidden lg:block"
          }`}
        >
          <div className="rounded-3xl border border-[#8d7568]/15 bg-white/75 p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-medium text-[#3a2b24]">
                Refine Gifts
              </h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1 text-xs text-[#945955] hover:underline"
                >
                  <X className="h-3 w-3" /> Reset
                </button>
              )}
            </div>

            {/* Personalisable Toggle */}
            <label className="mt-4 flex cursor-pointer items-center justify-between rounded-2xl bg-[#f4ece1]/70 px-3.5 py-2.5 text-xs font-medium text-[#3a2b24]">
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#945955]" />
                Personalisable Only
              </span>
              <input
                type="checkbox"
                checked={onlyPersonalisable}
                onChange={(e) => setOnlyPersonalisable(e.target.checked)}
                className="h-4 w-4 accent-[#945955]"
              />
            </label>

            {/* Relationship Filter */}
            <div className="mt-6">
              <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8d7568]">
                By Relationship
              </h3>
              <div className="mt-2.5 space-y-1">
                <button
                  type="button"
                  onClick={() => setRelationship("all")}
                  className={`block w-full rounded-xl px-3 py-1.5 text-left text-xs transition ${
                    relationship === "all"
                      ? "bg-[#f3e0dd] font-semibold text-[#945955]"
                      : "text-[#6c574d] hover:bg-[#f4ece1]"
                  }`}
                >
                  Anyone Special
                </button>
                {RELATIONSHIP_CARDS.map((rel) => (
                  <button
                    key={rel.slug}
                    type="button"
                    onClick={() => setRelationship(rel.slug)}
                    className={`block w-full rounded-xl px-3 py-1.5 text-left text-xs transition ${
                      relationship === rel.slug
                        ? "bg-[#f3e0dd] font-semibold text-[#945955]"
                        : "text-[#6c574d] hover:bg-[#f4ece1]"
                    }`}
                  >
                    {rel.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Occasion Filter */}
            <div className="mt-6">
              <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8d7568]">
                By Occasion
              </h3>
              <div className="mt-2.5 space-y-1">
                <button
                  type="button"
                  onClick={() => setOccasion("all")}
                  className={`block w-full rounded-xl px-3 py-1.5 text-left text-xs transition ${
                    occasion === "all"
                      ? "bg-[#f3e0dd] font-semibold text-[#945955]"
                      : "text-[#6c574d] hover:bg-[#f4ece1]"
                  }`}
                >
                  All Occasions
                </button>
                {OCCASION_CARDS.map((occ) => (
                  <button
                    key={occ.slug}
                    type="button"
                    onClick={() => setOccasion(occ.slug)}
                    className={`block w-full rounded-xl px-3 py-1.5 text-left text-xs transition ${
                      occasion === occ.slug
                        ? "bg-[#f3e0dd] font-semibold text-[#945955]"
                        : "text-[#6c574d] hover:bg-[#f4ece1]"
                    }`}
                  >
                    {occ.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#8d7568]/15 bg-[#f3e0dd]/45 p-5">
            <h3 className="font-serif text-xl text-[#3a2b24]">
              Don&apos;t see your exact idea?
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6c574d]">
              Share your inspiration or reference image and our team will design a bespoke gift around your vision.
            </p>
            <Link
              href="/tell-us-your-idea"
              className="mt-4 inline-block rounded-full bg-[#3a2b24] px-4 py-2 text-xs font-medium text-[#faf6f0]"
            >
              Tell Us Your Idea
            </Link>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-[#8d7568]/15 bg-white/75 p-12 text-center">
              <h2 className="font-serif text-3xl text-[#3a2b24]">
                No gifts match those filters yet
              </h2>
              <p className="mt-2 text-sm text-[#6c574d]">
                Try resetting your filters, or tell us what you&apos;re imagining and we&apos;ll craft it for you.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={resetAll}
                  className="rounded-full bg-[#3a2b24] px-6 py-2.5 text-xs font-medium text-[#faf6f0]"
                >
                  Clear All Filters
                </button>
                <Link
                  href="/tell-us-your-idea"
                  className="rounded-full border border-[#8d7568]/30 px-6 py-2.5 text-xs font-medium text-[#3a2b24]"
                >
                  Tell Us Your Idea
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
