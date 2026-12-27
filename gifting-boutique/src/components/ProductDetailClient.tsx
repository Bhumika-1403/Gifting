"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  Gift,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { useCart } from "./CartContext";
import { ProductCard } from "./ProductCard";
import { CATEGORY_LABELS } from "@/lib/catalog/constants";
import { formatInr } from "@/lib/format";
import type { Product, UploadedAsset } from "@/lib/types";

export function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const { addItem } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id || ""
  );
  const [quantity, setQuantity] = useState(1);

  const [recipientName, setRecipientName] = useState("");
  const [specialDate, setSpecialDate] = useState("");
  const [customMessage, setCustomMessage] = useState("");
  const [uploadedPhotos, setUploadedPhotos] = useState<UploadedAsset[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const unitPrice = product.priceInr + (activeVariant?.priceDeltaInr || 0);
  const effectiveStock = activeVariant?.stock ?? product.stock;

  const handlePhotoUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setUploadError(null);
    try {
      const formData = new FormData();
      Array.from(files).forEach((file) => formData.append("files", file));
      const res = await fetch("/api/uploads", { method: "POST", body: formData });
      const data = (await res.json()) as { files?: UploadedAsset[]; error?: string };
      if (!res.ok || !data.files) {
        setUploadError(data.error || "Could not upload image.");
        return;
      }
      setUploadedPhotos((prev) => [...prev, ...data.files!]);
    } catch {
      setUploadError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleAddToCart = () => {
    const hasPersonalisation =
      recipientName.trim() ||
      specialDate.trim() ||
      customMessage.trim() ||
      uploadedPhotos.length > 0;

    addItem({
      cartItemId: `${product.id}-${activeVariant?.id || "std"}-${Date.now()}`,
      type: "standard",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0] || "/images/hero-gifting.jpg",
      unitPriceInr: unitPrice,
      quantity,
      variantLabel: activeVariant?.label,
      personalisation: hasPersonalisation
        ? {
            recipientName: recipientName.trim() || undefined,
            specialDate: specialDate.trim() || undefined,
            customMessage: customMessage.trim() || undefined,
            uploadedPhotos: uploadedPhotos.length > 0 ? uploadedPhotos : undefined,
          }
        : undefined,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#8d7568]">
        <Link href="/" className="hover:text-[#3a2b24]">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-[#3a2b24]">
          Shop
        </Link>
        <span>/</span>
        <Link
          href={`/shop?category=${product.category}`}
          className="hover:text-[#3a2b24]"
        >
          {CATEGORY_LABELS[product.category]}
        </Link>
        <span>/</span>
        <span className="text-[#3a2b24]">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Photo Gallery */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[2rem] border border-[#8d7568]/15 bg-[#f4ece1]">
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={product.name}
              className="aspect-[4/4.2] w-full object-cover"
            />
          </div>

          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`overflow-hidden rounded-2xl border-2 transition ${
                    selectedImage === idx
                      ? "border-[#945955]"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="h-20 w-20 object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info & Personalisation */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#f4ece1] px-3 py-1 text-[11px] font-medium text-[#6c574d]">
              {CATEGORY_LABELS[product.category]}
            </span>
            {product.isPersonalisable && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#f3e0dd] px-3 py-1 text-[11px] font-medium text-[#945955]">
                <Sparkles className="h-3 w-3" />
                Personalisation Available
              </span>
            )}
          </div>

          <h1 className="mt-4 font-serif text-4xl font-medium text-[#3a2b24] sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-[#8d7568]">{product.subtitle}</p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-serif text-3xl font-semibold text-[#3a2b24]">
              {formatInr(unitPrice)}
            </span>
            {product.compareAtInr && (
              <span className="text-base text-[#8d7568] line-through">
                {formatInr(product.compareAtInr)}
              </span>
            )}
            <span className="ml-auto rounded-full bg-[#f4ece1] px-3 py-1 text-xs font-medium text-[#3a2b24]">
              {effectiveStock > 0 ? `${effectiveStock} ready in studio` : "Made to order"}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#6c574d] sm:text-base">
            {product.description}
          </p>

          {product.category === "personalised-diaries" && (
            <div className="mt-5 rounded-2xl border border-[#b87b77]/35 bg-[#f3e0dd]/45 p-4">
              <p className="text-xs font-medium text-[#3a2b24]">
                Want full multi-page photo spreads &amp; dedicated memory chapters?
              </p>
              <Link
                href="/diaries"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#945955] underline"
              >
                Open the Dedicated Customised Diary Studio →
              </Link>
            </div>
          )}

          {/* Variant Selector */}
          {product.variants.length > 0 && (
            <div className="mt-6">
              <label className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8d7568]">
                Select Edition / Option
              </label>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                {product.variants.map((variant) => {
                  const active = variant.id === activeVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-xs transition ${
                        active
                          ? "border-[#945955] bg-[#f3e0dd]/50 font-semibold text-[#3a2b24]"
                          : "border-[#8d7568]/25 bg-white/80 text-[#6c574d] hover:bg-[#f4ece1]"
                      }`}
                    >
                      <span>{variant.label}</span>
                      <span className="ml-2 shrink-0 text-[#3a2b24]">
                        {formatInr(product.priceInr + variant.priceDeltaInr)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Optional Personalisation Box */}
          {product.isPersonalisable && (
            <div className="mt-6 rounded-3xl border border-[#8d7568]/20 bg-[#f4ece1]/60 p-5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#945955]" />
                <h2 className="font-serif text-xl font-medium text-[#3a2b24]">
                  Personalise This Gift
                </h2>
              </div>
              {product.personalisationHint && (
                <p className="mt-1 text-xs text-[#6c574d]">
                  {product.personalisationHint}
                </p>
              )}

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Recipient's Name / Initials"
                  className="rounded-xl border border-[#8d7568]/25 bg-white px-3.5 py-2.5 text-xs text-[#3a2b24] placeholder:text-[#8d7568] focus:border-[#945955] focus:outline-none"
                />
                <input
                  type="text"
                  value={specialDate}
                  onChange={(e) => setSpecialDate(e.target.value)}
                  placeholder="Special Date (optional)"
                  className="rounded-xl border border-[#8d7568]/25 bg-white px-3.5 py-2.5 text-xs text-[#3a2b24] placeholder:text-[#8d7568] focus:border-[#945955] focus:outline-none"
                />
              </div>

              <textarea
                rows={2}
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder="Personal note, ribbon tag wording, or special instructions..."
                className="mt-3 w-full rounded-xl border border-[#8d7568]/25 bg-white px-3.5 py-2.5 text-xs text-[#3a2b24] placeholder:text-[#8d7568] focus:border-[#945955] focus:outline-none"
              />

              {(product.category === "photo-gifts" ||
                product.category === "personalised-diaries") && (
                <div className="mt-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-dashed border-[#945955]/50 bg-white px-4 py-2 text-xs font-medium text-[#3a2b24] hover:bg-[#faf6f0]">
                    <Upload className="h-3.5 w-3.5 text-[#945955]" />
                    {uploading ? "Uploading photo..." : "Upload Memory Photo(s)"}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={(e) => handlePhotoUpload(e.target.files)}
                      className="hidden"
                    />
                  </label>
                  {uploadError && (
                    <p className="mt-1.5 text-xs text-[#945955]">{uploadError}</p>
                  )}
                  {uploadedPhotos.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {uploadedPhotos.map((photo) => (
                        <div key={photo.id} className="relative h-14 w-14">
                          <img
                            src={photo.url}
                            alt={photo.originalName}
                            className="h-full w-full rounded-xl object-cover"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setUploadedPhotos((prev) =>
                                prev.filter((p) => p.id !== photo.id)
                              )
                            }
                            aria-label="Remove uploaded image"
                            className="absolute -top-1.5 -right-1.5 rounded-full bg-[#3a2b24] p-0.5 text-white"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-[#8d7568]/30 bg-white px-2 py-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-2 text-[#6c574d] hover:text-[#3a2b24]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-8 text-center text-sm font-medium text-[#3a2b24]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="p-2 text-[#6c574d] hover:text-[#3a2b24]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#3a2b24] px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#faf6f0] transition hover:bg-[#523d33]"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Bag · {formatInr(unitPrice * quantity)}
            </button>
          </div>

          {product.hamperEligible && (
            <div className="mt-4">
              <Link
                href={`/hamper-builder?preselect=${product.id}`}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#945955] hover:underline"
              >
                <Gift className="h-3.5 w-3.5" />
                Or include this item in a Build Your Own Hamper →
              </Link>
            </div>
          )}

          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#8d7568]/15 pt-6 text-xs text-[#6c574d]">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#945955]" />
              Boutique gift-wrapping included
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#945955]" />
              Carefully packed for safe transit
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 border-t border-[#8d7568]/15 pt-14">
          <h2 className="font-serif text-3xl font-medium text-[#3a2b24]">
            Pair beautifully with
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
