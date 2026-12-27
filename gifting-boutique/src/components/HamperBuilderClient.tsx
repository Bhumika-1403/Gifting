"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  Gift,
  Minus,
  Package,
  Plus,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useCart } from "./CartContext";
import {
  HAMPER_BOX_OPTIONS,
  HAMPER_PACKAGING_OPTIONS,
} from "@/lib/catalog/constants";
import { formatInr } from "@/lib/format";
import type { HamperConfiguration, Product } from "@/lib/types";

const HAMPER_TABS: {
  id: "all" | NonNullable<Product["hamperCategory"]>;
  label: string;
}[] = [
  { id: "all", label: "All Treasures" },
  { id: "chocolates", label: "Chocolates" },
  { id: "flowers", label: "Flowers" },
  { id: "diaries", label: "Customised Diaries" },
  { id: "jars", label: "Hand-Painted Jars" },
  { id: "cards", label: "Greeting Cards" },
  { id: "keepsakes", label: "Photo & Keepsakes" },
];

export function HamperBuilderClient({
  eligibleProducts,
  preselectedProductId,
}: {
  eligibleProducts: Product[];
  preselectedProductId?: string;
}) {
  const { addItem } = useCart();

  const [selectedBoxId, setSelectedBoxId] = useState(HAMPER_BOX_OPTIONS[1].id);
  const [activeTab, setActiveTab] =
    useState<(typeof HAMPER_TABS)[number]["id"]>("all");
  const [selectedPackagingId, setSelectedPackagingId] = useState(
    HAMPER_PACKAGING_OPTIONS[0].id
  );
  const [recipientName, setRecipientName] = useState("");
  const [giftMessage, setGiftMessage] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  const [selectedItems, setSelectedItems] = useState<
    HamperConfiguration["selectedItems"]
  >(() => {
    if (!preselectedProductId) return [];
    const found = eligibleProducts.find((p) => p.id === preselectedProductId);
    if (!found) return [];
    return [
      {
        productId: found.id,
        slug: found.slug,
        name: found.name,
        priceInr: found.priceInr,
        image: found.images[0] || "/images/hero-gifting.jpg",
        categoryLabel: found.hamperCategory || "keepsakes",
        quantity: 1,
        isPersonalisable: found.isPersonalisable,
      },
    ];
  });

  const activeBox =
    HAMPER_BOX_OPTIONS.find((b) => b.id === selectedBoxId) ?? HAMPER_BOX_OPTIONS[1];
  const activePackaging =
    HAMPER_PACKAGING_OPTIONS.find((p) => p.id === selectedPackagingId) ??
    HAMPER_PACKAGING_OPTIONS[0];

  const totalSlotsUsed = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.quantity, 0),
    [selectedItems]
  );

  const itemsSubtotal = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.priceInr * item.quantity, 0),
    [selectedItems]
  );

  const runningTotalInr =
    activeBox.basePriceInr + itemsSubtotal + activePackaging.priceInr;

  const visibleProducts = useMemo(() => {
    if (activeTab === "all") return eligibleProducts;
    return eligibleProducts.filter((p) => p.hamperCategory === activeTab);
  }, [eligibleProducts, activeTab]);

  const handleBoxSelect = (boxId: string) => {
    const nextBox = HAMPER_BOX_OPTIONS.find((b) => b.id === boxId);
    if (!nextBox) return;
    setSelectedBoxId(boxId);
    if (totalSlotsUsed > nextBox.maxItems) {
      setNotice(
        `Heads up: ${nextBox.name} holds up to ${nextBox.maxItems} items. Please remove ${
          totalSlotsUsed - nextBox.maxItems
        } item(s) or choose a larger box.`
      );
    } else {
      setNotice(null);
    }
  };

  const addProductToHamper = (product: Product) => {
    setNotice(null);
    if (totalSlotsUsed >= activeBox.maxItems) {
      setNotice(
        `Your ${activeBox.name} is full (${activeBox.maxItems} items). Remove or replace an item, or upgrade to a larger box.`
      );
      return;
    }

    setSelectedItems((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          priceInr: product.priceInr,
          image: product.images[0] || "/images/hero-gifting.jpg",
          categoryLabel: product.hamperCategory || "keepsakes",
          quantity: 1,
          isPersonalisable: product.isPersonalisable,
        },
      ];
    });
  };

  const replaceLastItemWith = (product: Product) => {
    setNotice(null);
    setSelectedItems((prev) => {
      if (prev.length === 0) return prev;
      const trimmed = [...prev];
      const last = trimmed[trimmed.length - 1];
      if (last.quantity > 1) {
        trimmed[trimmed.length - 1] = { ...last, quantity: last.quantity - 1 };
      } else {
        trimmed.pop();
      }
      const existingIdx = trimmed.findIndex((i) => i.productId === product.id);
      if (existingIdx >= 0) {
        trimmed[existingIdx] = {
          ...trimmed[existingIdx],
          quantity: trimmed[existingIdx].quantity + 1,
        };
      } else {
        trimmed.push({
          productId: product.id,
          slug: product.slug,
          name: product.name,
          priceInr: product.priceInr,
          image: product.images[0] || "/images/hero-gifting.jpg",
          categoryLabel: product.hamperCategory || "keepsakes",
          quantity: 1,
          isPersonalisable: product.isPersonalisable,
        });
      }
      return trimmed;
    });
  };

  const updateItemQty = (productId: string, delta: number) => {
    setNotice(null);
    if (delta > 0 && totalSlotsUsed >= activeBox.maxItems) {
      setNotice(
        `Maximum capacity (${activeBox.maxItems} items) reached for ${activeBox.name}.`
      );
      return;
    }

    setSelectedItems((prev) =>
      prev
        .map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const removeItemFromHamper = (productId: string) => {
    setNotice(null);
    setSelectedItems((prev) => prev.filter((i) => i.productId !== productId));
  };

  const updateItemNote = (productId: string, note: string) => {
    setSelectedItems((prev) =>
      prev.map((i) =>
        i.productId === productId ? { ...i, personalisationNote: note } : i
      )
    );
  };

  const handleAddCompletedHamper = () => {
    if (selectedItems.length === 0) {
      setNotice("Please select at least 1 gift treasure to place inside your hamper.");
      return;
    }
    if (totalSlotsUsed > activeBox.maxItems) {
      setNotice(
        `Please remove ${totalSlotsUsed - activeBox.maxItems} item(s) or switch to a larger keepsake box.`
      );
      return;
    }

    const config: HamperConfiguration = {
      box: activeBox,
      selectedItems,
      packaging: activePackaging,
      giftMessage: giftMessage.trim(),
      recipientName: recipientName.trim(),
    };

    addItem({
      cartItemId: `hamper-${Date.now()}`,
      type: "custom-hamper",
      productId: `custom-hamper-${activeBox.id}`,
      slug: "hamper-builder",
      name: recipientName.trim()
        ? `Custom Hamper for ${recipientName.trim()}`
        : `Custom ${activeBox.name}`,
      image: activeBox.image,
      unitPriceInr: runningTotalInr,
      quantity: 1,
      variantLabel: `${totalSlotsUsed} items · ${activePackaging.name}`,
      hamperConfig: config,
    });
  };

  const capacityPercent = Math.min(
    100,
    Math.round((totalSlotsUsed / activeBox.maxItems) * 100)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Studio Intro */}
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#f3e0dd] px-4 py-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#945955]">
          <Gift className="h-3.5 w-3.5" />
          Build Your Own Hamper
        </span>
        <h1 className="mt-4 font-serif text-4xl font-medium text-[#3a2b24] sm:text-5xl">
          Your Gift, Your Way.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#6c574d] sm:text-base">
          Mix, match and create a hamper filled with all the little things they love.
          Choose a keepsake box, handpick treasures across categories, pick your wrap,
          and watch your custom total update live.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        {/* Left Builder Flow */}
        <div className="space-y-10 lg:col-span-8">
          {/* Step 1: Select Box Size */}
          <section className="rounded-3xl border border-[#8d7568]/15 bg-white/80 p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
                Step 1 · Select Your Keepsake Box
              </h2>
              <span className="text-xs text-[#8d7568]">Includes shredded ivory filler</span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {HAMPER_BOX_OPTIONS.map((box) => {
                const active = box.id === selectedBoxId;
                return (
                  <button
                    key={box.id}
                    type="button"
                    onClick={() => handleBoxSelect(box.id)}
                    className={`flex flex-col overflow-hidden rounded-2xl border text-left transition ${
                      active
                        ? "border-[#945955] bg-[#f3e0dd]/40 shadow-sm"
                        : "border-[#8d7568]/20 bg-[#faf6f0]/60 hover:bg-[#f4ece1]"
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#f4ece1]">
                      <img
                        src={box.image}
                        alt={box.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-serif text-xl font-medium text-[#3a2b24]">
                          {box.name}
                        </span>
                        {active && <Check className="mt-1 h-4 w-4 shrink-0 text-[#945955]" />}
                      </div>
                      <p className="mt-1 text-xs leading-snug text-[#6c574d]">
                        {box.subtitle}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-3 text-xs">
                        <span className="rounded-full bg-[#faf6f0] px-2.5 py-1 font-medium text-[#945955]">
                          {box.capacityLabel}
                        </span>
                        <span className="font-semibold text-[#3a2b24]">
                          {formatInr(box.basePriceInr)}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2: Select Treasures */}
          <section className="rounded-3xl border border-[#8d7568]/15 bg-white/80 p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
                  Step 2 · Pick Products to Include
                </h2>
                <p className="mt-0.5 text-xs text-[#6c574d]">
                  Pair chocolates, flowers, personalised diaries, hand-painted jars, cards &amp; keepsakes.
                </p>
              </div>
              <span className="rounded-full bg-[#f4ece1] px-3.5 py-1.5 text-xs font-medium text-[#3a2b24]">
                {totalSlotsUsed} / {activeBox.maxItems} slots filled
              </span>
            </div>

            {/* Category Tabs */}
            <div className="mt-5 flex flex-wrap gap-2">
              {HAMPER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    activeTab === tab.id
                      ? "bg-[#3a2b24] text-[#faf6f0]"
                      : "border border-[#8d7568]/25 bg-[#faf6f0] text-[#6c574d] hover:bg-[#f4ece1]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Product Picker Grid */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {visibleProducts.map((product) => {
                const inHamper = selectedItems.find(
                  (i) => i.productId === product.id
                );
                const isFull = totalSlotsUsed >= activeBox.maxItems;

                return (
                  <div
                    key={product.id}
                    className={`flex gap-3.5 rounded-2xl border p-3.5 transition ${
                      inHamper
                        ? "border-[#945955] bg-[#f3e0dd]/30"
                        : "border-[#8d7568]/15 bg-[#faf6f0]/60"
                    }`}
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-24 w-24 shrink-0 rounded-xl object-cover"
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <h3 className="font-serif text-lg leading-snug font-medium text-[#3a2b24]">
                        {product.name}
                      </h3>
                      <p className="mt-0.5 line-clamp-2 text-[11px] text-[#6c574d]">
                        {product.subtitle}
                      </p>

                      <div className="mt-auto flex items-center justify-between pt-2.5">
                        <span className="text-sm font-semibold text-[#3a2b24]">
                          {formatInr(product.priceInr)}
                        </span>

                        {inHamper ? (
                          <div className="inline-flex items-center gap-1 rounded-full bg-[#3a2b24] px-2 py-1 text-xs text-[#faf6f0]">
                            <button
                              type="button"
                              onClick={() => updateItemQty(product.id, -1)}
                              aria-label={`Decrease ${product.name}`}
                              className="p-0.5 hover:text-[#f3e0dd]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-4 text-center font-medium">
                              {inHamper.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateItemQty(product.id, 1)}
                              aria-label={`Increase ${product.name}`}
                              className="p-0.5 hover:text-[#f3e0dd]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        ) : isFull && selectedItems.length > 0 ? (
                          <button
                            type="button"
                            onClick={() => replaceLastItemWith(product)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#945955]/50 px-3 py-1.5 text-[11px] font-medium text-[#945955] hover:bg-[#f3e0dd]"
                          >
                            <RefreshCw className="h-3 w-3" />
                            Replace Last
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => addProductToHamper(product)}
                            className="inline-flex items-center gap-1 rounded-full bg-[#3a2b24] px-3.5 py-1.5 text-xs font-medium text-[#faf6f0] transition hover:bg-[#523d33]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Add
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Step 3: Packaging & Personalised Message */}
          <section className="rounded-3xl border border-[#8d7568]/15 bg-white/80 p-6">
            <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
              Step 3 · Packaging &amp; Personalised Note
            </h2>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {HAMPER_PACKAGING_OPTIONS.map((pack) => {
                const active = pack.id === selectedPackagingId;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => setSelectedPackagingId(pack.id)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      active
                        ? "border-[#945955] bg-[#f3e0dd]/40"
                        : "border-[#8d7568]/20 bg-[#faf6f0]/60 hover:bg-[#f4ece1]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="h-5 w-5 rounded-full border border-[#8d7568]/30"
                        style={{ backgroundColor: pack.swatchHex }}
                      />
                      <span className="text-xs font-semibold text-[#3a2b24]">
                        {pack.priceInr === 0 ? "Included" : `+${formatInr(pack.priceInr)}`}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs font-semibold text-[#3a2b24]">
                      {pack.name}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-[#6c574d]">
                      {pack.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#3a2b24]">
                  Recipient&apos;s Name (for ribbon tag / card)
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g., Riya, Mom, or Bestie"
                  className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm text-[#3a2b24] focus:border-[#945955] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#3a2b24]">
                  Personalised Message Card
                </label>
                <textarea
                  rows={2}
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Write your heartfelt message to tuck inside the hamper..."
                  className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm text-[#3a2b24] focus:border-[#945955] focus:outline-none"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Right Sticky Live Hamper Tray & Running Total */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 rounded-[2rem] border border-[#8d7568]/20 bg-[#f4ece1] p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package className="h-5 w-5 text-[#945955]" />
                <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
                  Your Hamper
                </h2>
              </div>
              <span className="text-xs font-medium text-[#6c574d]">
                {totalSlotsUsed}/{activeBox.maxItems} items
              </span>
            </div>

            {/* Capacity Bar */}
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#e6d7c5]">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  totalSlotsUsed > activeBox.maxItems ? "bg-[#945955]" : "bg-[#3a2b24]"
                }`}
                style={{ width: `${capacityPercent}%` }}
              />
            </div>

            {/* Selected Box Summary */}
            <div className="mt-5 rounded-2xl bg-[#faf6f0]/90 p-3.5 text-xs">
              <div className="flex justify-between font-medium text-[#3a2b24]">
                <span>{activeBox.name}</span>
                <span>{formatInr(activeBox.basePriceInr)}</span>
              </div>
              <p className="mt-0.5 text-[11px] text-[#8d7568]">
                {activeBox.dimensions} · {activeBox.capacityLabel}
              </p>
            </div>

            {/* Selected Items List */}
            <div className="mt-4 max-h-72 space-y-2.5 overflow-y-auto pr-1">
              {selectedItems.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#8d7568]/30 bg-[#faf6f0]/50 p-6 text-center text-xs text-[#8d7568]">
                  <Sparkles className="mx-auto mb-2 h-5 w-5 text-[#b87b77]" />
                  Start picking chocolates, flowers, jars, or a diary to fill your box.
                </div>
              ) : (
                selectedItems.map((item) => (
                  <div
                    key={item.productId}
                    className="rounded-2xl bg-[#faf6f0]/90 p-2.5 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-11 w-11 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium text-[#3a2b24]">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-[#6c574d]">
                          {item.quantity} × {formatInr(item.priceInr)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItemFromHamper(item.productId)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[#8d7568] hover:text-[#945955]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {item.isPersonalisable && (
                      <input
                        type="text"
                        value={item.personalisationNote || ""}
                        onChange={(e) =>
                          updateItemNote(item.productId, e.target.value)
                        }
                        placeholder="Optional name / note on this item..."
                        className="mt-2 w-full rounded-lg border border-[#8d7568]/20 bg-white px-2.5 py-1 text-[11px] text-[#3a2b24] placeholder:text-[#8d7568] focus:border-[#945955] focus:outline-none"
                      />
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Packaging Summary */}
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#faf6f0]/90 p-3.5 text-xs">
              <span className="truncate pr-2 text-[#6c574d]">
                Wrap: {activePackaging.name}
              </span>
              <span className="shrink-0 font-medium text-[#3a2b24]">
                {activePackaging.priceInr === 0
                  ? "Free"
                  : formatInr(activePackaging.priceInr)}
              </span>
            </div>

            {/* Running Price Breakdown */}
            <div className="mt-5 space-y-1.5 border-t border-[#8d7568]/20 pt-4 text-xs text-[#6c574d]">
              <div className="flex justify-between">
                <span>Box &amp; Packaging</span>
                <span>{formatInr(activeBox.basePriceInr + activePackaging.priceInr)}</span>
              </div>
              <div className="flex justify-between">
                <span>Selected Items ({totalSlotsUsed})</span>
                <span>{formatInr(itemsSubtotal)}</span>
              </div>
              <div className="flex items-baseline justify-between pt-2 text-base font-semibold text-[#3a2b24]">
                <span>Total Hamper Price</span>
                <span className="font-serif text-3xl">{formatInr(runningTotalInr)}</span>
              </div>
            </div>

            {notice && (
              <p className="mt-3 rounded-xl bg-[#f3e0dd] px-3.5 py-2 text-xs font-medium text-[#945955]">
                {notice}
              </p>
            )}

            <button
              type="button"
              onClick={handleAddCompletedHamper}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#3a2b24] px-6 py-4 text-xs font-medium tracking-[0.15em] uppercase text-[#faf6f0] transition hover:bg-[#523d33]"
            >
              <ShoppingBag className="h-4 w-4" />
              Add Custom Hamper to Bag
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
