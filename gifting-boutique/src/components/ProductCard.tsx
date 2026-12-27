"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Sparkles } from "lucide-react";
import { formatInr } from "@/lib/format";
import type { Product } from "@/lib/types";
import { useCart } from "./CartContext";

export function ProductCard({ product }: { product: Product }) {
  const { addItem, toggleSavedProduct, isProductSaved } = useCart();
  const defaultVariant = product.variants[0];
  const saved = isProductSaved(product.id);

  const handleQuickAdd = () => {
    addItem({
      cartItemId: `${product.id}-${defaultVariant?.id || "std"}-${Date.now()}`,
      type: "standard",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0] || "/images/hero-gifting.jpg",
      unitPriceInr: product.priceInr + (defaultVariant?.priceDeltaInr || 0),
      quantity: 1,
      variantLabel: defaultVariant?.label,
    });
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#8d7568]/15 bg-white/80 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#3a2b24]/5">
      <div className="relative aspect-[4/4.3] overflow-hidden bg-[#f4ece1]">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5 pr-10">
          {product.badge && (
            <span className="rounded-full bg-[#faf6f0]/95 px-3 py-1 text-[11px] font-medium tracking-wide text-[#3a2b24] backdrop-blur-xs">
              {product.badge}
            </span>
          )}
          {product.isPersonalisable && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#f3e0dd]/95 px-3 py-1 text-[11px] font-medium text-[#945955] backdrop-blur-xs">
              <Sparkles className="h-3 w-3" />
              Personalised
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => toggleSavedProduct(product.id)}
          aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className={`absolute top-3 right-3 rounded-full p-2 backdrop-blur-xs transition ${
            saved
              ? "bg-[#945955] text-[#faf6f0]"
              : "bg-[#faf6f0]/90 text-[#6c574d] hover:text-[#945955]"
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <Link href={`/products/${product.slug}`} className="block">
          <h3 className="font-serif text-xl font-medium leading-snug text-[#3a2b24] transition group-hover:text-[#945955]">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6c574d]">
          {product.subtitle}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-base font-semibold text-[#3a2b24]">
                {formatInr(product.priceInr)}
              </span>
              {product.compareAtInr && (
                <span className="text-xs text-[#8d7568] line-through">
                  {formatInr(product.compareAtInr)}
                </span>
              )}
            </div>
            <span className="text-[11px] text-[#8d7568]">
              {product.stock > 0 ? "In stock" : "Made to order"}
            </span>
          </div>

          <div className="mt-3.5 flex gap-2">
            <button
              type="button"
              onClick={handleQuickAdd}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#3a2b24] px-4 py-2.5 text-xs font-medium tracking-wide text-[#faf6f0] transition hover:bg-[#523d33]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Add to Cart
            </button>
            <Link
              href={
                product.category === "personalised-diaries"
                  ? `/diaries?type=${product.slug.includes("couple") ? "couple" : product.slug.includes("travel") ? "travel" : "birthday"}`
                  : `/products/${product.slug}`
              }
              className="rounded-full border border-[#8d7568]/30 px-3.5 py-2.5 text-xs font-medium text-[#3a2b24] transition hover:bg-[#f4ece1]"
            >
              {product.isPersonalisable ? "Customise" : "View"}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
