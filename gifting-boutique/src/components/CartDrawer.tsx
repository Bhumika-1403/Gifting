"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { useCart } from "./CartContext";
import { formatInr } from "@/lib/format";

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    subtotalInr,
    toastMessage,
  } = useCart();

  const freeShippingThreshold = 1999;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotalInr);
  const progressPct = Math.min(100, Math.round((subtotalInr / freeShippingThreshold) * 100));

  return (
    <>
      {toastMessage && !isDrawerOpen && (
        <div className="fixed bottom-5 right-5 z-50 rounded-full border border-[#d6c2b0] bg-[#3a2b24] px-5 py-3 text-sm text-[#faf6f0] shadow-xl">
          {toastMessage}
        </div>
      )}

      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button
            type="button"
            aria-label="Close shopping bag"
            onClick={closeDrawer}
            className="fixed inset-0 bg-[#3a2b24]/40 backdrop-blur-[2px] transition-opacity"
          />

          <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#faf6f0] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#8d7568]/20 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#945955]" />
                <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
                  Your Gift Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close"
                className="rounded-full p-2 text-[#6c574d] transition hover:bg-[#f4ece1] hover:text-[#3a2b24]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {items.length > 0 && (
              <div className="border-b border-[#8d7568]/15 bg-[#f4ece1]/70 px-6 py-3">
                <p className="text-xs text-[#6c574d]">
                  {remainingForFreeShipping === 0 ? (
                    <span className="font-medium text-[#945955]">
                      Complimentary insured boutique delivery unlocked!
                    </span>
                  ) : (
                    <>
                      Add <strong className="text-[#3a2b24]">{formatInr(remainingForFreeShipping)}</strong> more for complimentary delivery.
                    </>
                  )}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#e6d7c5]">
                  <div
                    className="h-full rounded-full bg-[#b87b77] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#f3e0dd] text-[#945955]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#3a2b24]">
                    Your bag is waiting for a story
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#6c574d]">
                    Explore personalised diaries, hand-painted jars, or curate your own gift hamper.
                  </p>
                  <div className="mt-6 flex flex-col gap-2.5">
                    <Link
                      href="/shop"
                      onClick={closeDrawer}
                      className="rounded-full bg-[#3a2b24] px-6 py-3 text-xs font-medium tracking-wider uppercase text-[#faf6f0] transition hover:bg-[#523d33]"
                    >
                      Explore Gifts
                    </Link>
                    <Link
                      href="/hamper-builder"
                      onClick={closeDrawer}
                      className="rounded-full border border-[#8d7568]/40 px-6 py-3 text-xs font-medium tracking-wider uppercase text-[#3a2b24] transition hover:bg-[#f4ece1]"
                    >
                      Build Your Own Hamper
                    </Link>
                  </div>
                </div>
              ) : (
                <ul className="space-y-5">
                  {items.map((item) => (
                    <li
                      key={item.cartItemId}
                      className="rounded-2xl border border-[#8d7568]/15 bg-white/70 p-4 shadow-xs"
                    >
                      <div className="flex gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-20 w-20 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-serif text-lg leading-snug text-[#3a2b24]">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeItem(item.cartItemId)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#8d7568] transition hover:text-[#945955]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          {item.variantLabel && (
                            <p className="mt-0.5 text-xs text-[#6c574d]">
                              {item.variantLabel}
                            </p>
                          )}

                          {item.diaryConfig && (
                            <div className="mt-1.5 rounded-lg bg-[#f4ece1]/80 p-2 text-[11px] text-[#6c574d]">
                              <span className="inline-flex items-center gap-1 font-medium text-[#945955]">
                                <Sparkles className="h-3 w-3" />
                                {item.diaryConfig.mode === "full-memory"
                                  ? "Full Custom Memory Diary"
                                  : "Cover Personalisation"}
                              </span>
                              <p className="mt-0.5">
                                For: {item.diaryConfig.recipientName}
                                {item.diaryConfig.specialDates
                                  ? ` · ${item.diaryConfig.specialDates}`
                                  : ""}
                              </p>
                              {item.diaryConfig.uploadedPhotos.length > 0 && (
                                <div className="mt-1.5 flex items-center gap-1">
                                  {item.diaryConfig.uploadedPhotos.slice(0, 4).map((p) => (
                                    <img
                                      key={p.id}
                                      src={p.url}
                                      alt={p.originalName}
                                      className="h-7 w-7 rounded-md object-cover"
                                    />
                                  ))}
                                  {item.diaryConfig.uploadedPhotos.length > 4 && (
                                    <span className="pl-1 text-[10px]">
                                      +{item.diaryConfig.uploadedPhotos.length - 4} more
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          )}

                          {item.hamperConfig && (
                            <div className="mt-1.5 rounded-lg bg-[#f4ece1]/80 p-2 text-[11px] text-[#6c574d]">
                              <p className="font-medium text-[#945955]">
                                {item.hamperConfig.box.name} ·{" "}
                                {item.hamperConfig.selectedItems.reduce(
                                  (s, x) => s + x.quantity,
                                  0
                                )}{" "}
                                treasures
                              </p>
                              <ul className="mt-1 space-y-0.5 text-[10px] text-[#3a2b24]">
                                {item.hamperConfig.selectedItems.map((hi) => (
                                  <li key={hi.productId} className="truncate">
                                    • {hi.quantity}× {hi.name}
                                  </li>
                                ))}
                              </ul>
                              <p className="mt-1 truncate text-[10px]">
                                Wrap: {item.hamperConfig.packaging.name}
                              </p>
                            </div>
                          )}

                          {item.personalisation?.recipientName && (
                            <p className="mt-1 text-[11px] text-[#945955]">
                              Personalised for {item.personalisation.recipientName}
                            </p>
                          )}

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#8d7568]/25 bg-[#faf6f0]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.cartItemId, item.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="p-1.5 text-[#6c574d] hover:text-[#3a2b24]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-[1.75rem] text-center text-xs font-medium text-[#3a2b24]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.cartItemId, item.quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="p-1.5 text-[#6c574d] hover:text-[#3a2b24]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <span className="text-sm font-medium text-[#3a2b24]">
                              {formatInr(item.unitPriceInr * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#8d7568]/20 bg-[#f4ece1]/50 px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6c574d]">Subtotal</span>
                  <span className="font-serif text-xl font-semibold text-[#3a2b24]">
                    {formatInr(subtotalInr)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#8d7568]">
                  Coupons & delivery calculated at checkout.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <Link
                    href="/checkout"
                    onClick={closeDrawer}
                    className="flex w-full items-center justify-center rounded-full bg-[#3a2b24] px-6 py-3.5 text-xs font-medium tracking-widest uppercase text-[#faf6f0] transition hover:bg-[#523d33]"
                  >
                    Proceed to Checkout
                  </Link>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    className="w-full rounded-full border border-[#8d7568]/30 py-2.5 text-xs font-medium text-[#6c574d] transition hover:bg-[#f4ece1]"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
