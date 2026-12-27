"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Check,
  ImagePlus,
  Info,
  ShoppingBag,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useCart } from "./CartContext";
import { DIARY_THEMES, DIARY_TYPES } from "@/lib/catalog/constants";
import { formatInr } from "@/lib/format";
import type {
  DiaryPersonalisationMode,
  DiaryType,
  UploadedAsset,
} from "@/lib/types";

export function DiaryStudioClient({
  initialType = "couple",
}: {
  initialType?: DiaryType;
}) {
  const { addItem } = useCart();
  const [diaryType, setDiaryType] = useState<DiaryType>(initialType);
  const [mode, setMode] = useState<DiaryPersonalisationMode>("full-memory");
  const [recipientName, setRecipientName] = useState("");
  const [specialDates, setSpecialDates] = useState("");
  const [personalMessage, setPersonalMessage] = useState("");
  const [themePreference, setThemePreference] = useState(DIARY_THEMES[0]);
  const [additionalInstructions, setAdditionalInstructions] = useState("");
  const [uploadedPhotos, setUploadedPhotos] = useState<UploadedAsset[]>([]);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedDiary =
    DIARY_TYPES.find((d) => d.id === diaryType) ?? DIARY_TYPES[0];
  const finalPrice =
    selectedDiary.basePriceInr +
    (mode === "full-memory" ? selectedDiary.fullCustomExtraInr : 0);

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setErrorMsg(null);

    try {
      const formData = new FormData();
      Array.from(files).forEach((f) => formData.append("files", f));
      const res = await fetch("/api/uploads", { method: "POST", body: formData });
      const data = (await res.json()) as { files?: UploadedAsset[]; error?: string };
      if (!res.ok || !data.files) {
        setErrorMsg(data.error || "Could not upload selected images.");
        return;
      }
      setUploadedPhotos((prev) => [...prev, ...data.files!]);
    } catch {
      setErrorMsg("Image upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleAddDiaryToCart = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!recipientName.trim()) {
      setErrorMsg("Please enter the recipient's name for the diary cover.");
      return;
    }
    if (mode === "full-memory" && uploadedPhotos.length === 0 && !personalMessage.trim()) {
      setErrorMsg(
        "For a Full Custom Memory Diary, please upload at least one photograph or write your personal message."
      );
      return;
    }

    addItem({
      cartItemId: `diary-${diaryType}-${mode}-${Date.now()}`,
      type: "custom-diary",
      productId: `custom-diary-${diaryType}`,
      slug: "diaries",
      name: `${selectedDiary.title} (${mode === "full-memory" ? "Full Custom Memory" : "Cover Personalised"})`,
      image: selectedDiary.image,
      unitPriceInr: finalPrice,
      quantity: 1,
      variantLabel: `${themePreference}`,
      diaryConfig: {
        diaryType,
        mode,
        recipientName: recipientName.trim(),
        specialDates: specialDates.trim(),
        personalMessage: personalMessage.trim(),
        themePreference,
        additionalInstructions: additionalInstructions.trim(),
        uploadedPhotos,
      },
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#f3e0dd] px-4 py-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#945955]">
          <BookOpen className="h-3.5 w-3.5" />
          Customised Diary Studio
        </span>
        <h1 className="mt-4 font-serif text-4xl font-medium text-[#3a2b24] sm:text-5xl">
          Turn Shared Memories Into a Bound Keepsake
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#6c574d] sm:text-base">
          Choose your diary edition, upload favourite photos, and share dates, stories,
          or inside jokes. Our studio designers compose every layout carefully before binding.
        </p>
      </div>

      <form onSubmit={handleAddDiaryToCart} className="mt-10 grid gap-10 lg:grid-cols-12">
        {/* Left Configuration Column */}
        <div className="space-y-8 lg:col-span-7">
          {/* Step 1: Diary Type */}
          <section className="rounded-3xl border border-[#8d7568]/15 bg-white/80 p-6">
            <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
              1. Select Diary Edition
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {DIARY_TYPES.map((dt) => {
                const active = dt.id === diaryType;
                return (
                  <button
                    key={dt.id}
                    type="button"
                    onClick={() => setDiaryType(dt.id)}
                    className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? "border-[#945955] bg-[#f3e0dd]/45"
                        : "border-[#8d7568]/20 bg-[#faf6f0]/60 hover:bg-[#f4ece1]"
                    }`}
                  >
                    <img
                      src={dt.image}
                      alt={dt.title}
                      className="h-14 w-14 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-lg font-medium text-[#3a2b24]">
                          {dt.title}
                        </span>
                        {active && <Check className="h-4 w-4 shrink-0 text-[#945955]" />}
                      </div>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#6c574d]">
                        {dt.subtitle}
                      </p>
                      <p className="mt-1.5 text-xs font-semibold text-[#945955]">
                        From {formatInr(dt.basePriceInr)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2: Personalisation Depth */}
          <section className="rounded-3xl border border-[#8d7568]/15 bg-white/80 p-6">
            <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
              2. Choose Personalisation Style
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setMode("cover-only")}
                className={`rounded-2xl border p-4 text-left transition ${
                  mode === "cover-only"
                    ? "border-[#945955] bg-[#f3e0dd]/45"
                    : "border-[#8d7568]/20 bg-[#faf6f0]/60 hover:bg-[#f4ece1]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl font-medium text-[#3a2b24]">
                    Cover Personalisation
                  </span>
                  <span className="text-xs font-semibold text-[#3a2b24]">
                    {formatInr(selectedDiary.basePriceInr)}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6c574d]">
                  Custom foil-stamped cover with recipient&apos;s name, special date, custom dedication
                  first page, and 160 ruled/blank archival ivory pages for their own writing.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMode("full-memory")}
                className={`rounded-2xl border p-4 text-left transition ${
                  mode === "full-memory"
                    ? "border-[#945955] bg-[#f3e0dd]/45"
                    : "border-[#8d7568]/20 bg-[#faf6f0]/60 hover:bg-[#f4ece1]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 font-serif text-xl font-medium text-[#3a2b24]">
                    <Sparkles className="h-4 w-4 text-[#945955]" />
                    Full Memory Diary
                  </span>
                  <span className="text-xs font-semibold text-[#945955]">
                    {formatInr(selectedDiary.basePriceInr + selectedDiary.fullCustomExtraInr)}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6c574d]">
                  Fully customised memory book with your uploaded photographs, personalised
                  chapters, captions, milestone timelines, and heartfelt messages throughout.
                </p>
              </button>
            </div>
          </section>

          {/* Step 3: Details & Photos */}
          <section className="rounded-3xl border border-[#8d7568]/15 bg-white/80 p-6">
            <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
              3. Your Memories &amp; Preferences
            </h2>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#3a2b24]">
                  Recipient&apos;s Name *
                </label>
                <input
                  type="text"
                  required
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g., Aarav & Meera, or Diya"
                  className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm text-[#3a2b24] focus:border-[#945955] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#3a2b24]">
                  Special Dates (Birthday, Anniversary, Trip)
                </label>
                <input
                  type="text"
                  value={specialDates}
                  onChange={(e) => setSpecialDates(e.target.value)}
                  placeholder="e.g., 14 Feb 2022 · Our 4th Year"
                  className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm text-[#3a2b24] focus:border-[#945955] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-medium text-[#3a2b24]">
                Theme &amp; Aesthetic Preference
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {DIARY_THEMES.map((theme) => (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => setThemePreference(theme)}
                    className={`rounded-full px-3.5 py-1.5 text-xs transition ${
                      themePreference === theme
                        ? "bg-[#3a2b24] text-[#faf6f0]"
                        : "border border-[#8d7568]/25 bg-[#faf6f0] text-[#6c574d] hover:bg-[#f4ece1]"
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <label className="block text-xs font-medium text-[#3a2b24]">
                Personal Messages, Chapters or Story Prompts
              </label>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {selectedDiary.suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() =>
                      setPersonalMessage((prev) =>
                        prev ? `${prev}\n• ${prompt}: ` : `• ${prompt}: `
                      )
                    }
                    className="rounded-full bg-[#f4ece1] px-2.5 py-1 text-[11px] text-[#6c574d] hover:bg-[#e6d7c5]"
                  >
                    + {prompt}
                  </button>
                ))}
              </div>
              <textarea
                rows={4}
                value={personalMessage}
                onChange={(e) => setPersonalMessage(e.target.value)}
                placeholder="Write your dedication note, favourite quotes, memory captions, or what each chapter should hold..."
                className="mt-2 w-full rounded-2xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-3 text-sm text-[#3a2b24] focus:border-[#945955] focus:outline-none"
              />
            </div>

            {/* Multi-Image Upload */}
            <div className="mt-5">
              <label className="block text-xs font-medium text-[#3a2b24]">
                Upload Photographs (Multiple Images Supported)
              </label>
              <label className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#b87b77]/45 bg-[#faf6f0]/70 px-6 py-7 text-center transition hover:bg-[#f3e0dd]/30">
                <ImagePlus className="h-7 w-7 text-[#945955]" />
                <span className="mt-2 text-sm font-medium text-[#3a2b24]">
                  {uploading
                    ? "Uploading your photographs..."
                    : "Click to upload photographs (JPG, PNG, WEBP)"}
                </span>
                <span className="mt-1 text-xs text-[#8d7568]">
                  Up to 12 images per upload · Stored securely for our studio layout team
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={(e) => handleUpload(e.target.files)}
                  className="hidden"
                />
              </label>

              {uploadedPhotos.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {uploadedPhotos.map((asset, idx) => (
                    <div
                      key={asset.id}
                      className="group relative overflow-hidden rounded-2xl border border-[#8d7568]/20 bg-[#f4ece1]"
                    >
                      <img
                        src={asset.url}
                        alt={asset.originalName}
                        className="aspect-square w-full object-cover"
                      />
                      <div className="flex items-center justify-between bg-white/90 px-2 py-1 text-[10px] text-[#6c574d]">
                        <span className="truncate">#{idx + 1} {asset.originalName}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setUploadedPhotos((prev) =>
                              prev.filter((p) => p.id !== asset.id)
                            )
                          }
                          aria-label={`Remove ${asset.originalName}`}
                          className="text-[#945955] hover:text-[#3a2b24]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-5">
              <label className="block text-xs font-medium text-[#3a2b24]">
                Additional Instructions / Special Requirements
              </label>
              <textarea
                rows={2}
                value={additionalInstructions}
                onChange={(e) => setAdditionalInstructions(e.target.value)}
                placeholder="Any colour requests, song QR codes, ribbon colours, or photo-order preferences..."
                className="mt-1.5 w-full rounded-2xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm text-[#3a2b24] focus:border-[#945955] focus:outline-none"
              />
            </div>
          </section>
        </div>

        {/* Right Live Studio Preview & Checkout Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-28 space-y-5">
            <div className="overflow-hidden rounded-[2rem] border border-[#8d7568]/20 bg-[#f4ece1] p-6 shadow-sm">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#945955]">
                Live Cover &amp; Keepsake Preview
              </p>

              {/* Simulated Linen Cover Mockup */}
              <div className="mt-4 rounded-2xl border border-[#8d7568]/25 bg-gradient-to-br from-[#faf6f0] to-[#e6d7c5]/80 p-8 text-center shadow-inner">
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#8d7568]">
                  {themePreference}
                </p>
                <div className="mx-auto my-5 h-px w-16 bg-[#b87b77]/60" />
                <p className="font-serif text-3xl font-medium text-[#3a2b24]">
                  {recipientName.trim() || "For Someone Special"}
                </p>
                <p className="mt-2 font-serif text-sm italic text-[#6c574d]">
                  {selectedDiary.title}
                </p>
                {specialDates.trim() && (
                  <p className="mt-3 text-xs tracking-widest uppercase text-[#945955]">
                    {specialDates}
                  </p>
                )}
                <div className="mx-auto my-5 h-px w-16 bg-[#b87b77]/60" />
                <p className="text-[11px] text-[#8d7568]">
                  {mode === "full-memory"
                    ? `Full Custom Memory Edition · ${uploadedPhotos.length} photo(s) attached`
                    : "Cover Personalisation + Ivory Keepsake Pages"}
                </p>
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-[#faf6f0]/90 p-3.5 text-xs leading-relaxed text-[#6c574d]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#945955]" />
                <p>
                  <strong className="text-[#3a2b24]">Studio Craftsmanship Note:</strong>{" "}
                  Your final diary layout and cover composition will be thoughtfully prepared
                  by our design team based on your submitted photographs and preferences.
                </p>
              </div>

              <div className="mt-5 border-t border-[#8d7568]/20 pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#6c574d]">Total Custom Diary Price</span>
                  <span className="font-serif text-3xl font-semibold text-[#3a2b24]">
                    {formatInr(finalPrice)}
                  </span>
                </div>

                {errorMsg && (
                  <p className="mt-3 rounded-xl bg-[#f3e0dd] px-3.5 py-2 text-xs font-medium text-[#945955]">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#3a2b24] px-6 py-4 text-xs font-medium tracking-[0.15em] uppercase text-[#faf6f0] transition hover:bg-[#523d33]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add Personalised Diary to Bag
                </button>
              </div>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}
