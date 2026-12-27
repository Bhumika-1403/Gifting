"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ImagePlus,
  Sparkles,
  Trash2,
  Wand2,
} from "lucide-react";
import type { CustomGiftRequestRecord, UploadedAsset } from "@/lib/types";

export default function TellUsYourIdeaPage() {
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [recipientFor, setRecipientFor] = useState("Partner / Girlfriend / Boyfriend");
  const [occasion, setOccasion] = useState("Birthday");
  const [budgetInr, setBudgetInr] = useState("₹2,500 – ₹5,000");
  const [preferredDeliveryDate, setPreferredDeliveryDate] = useState("");
  const [giftDescription, setGiftDescription] = useState("");
  const [referenceImages, setReferenceImages] = useState<UploadedAsset[]>([]);

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] =
    useState<CustomGiftRequestRecord | null>(null);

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
        setErrorMsg(data.error || "Could not upload reference images.");
        return;
      }
      setReferenceImages((prev) => [...prev, ...data.files!]);
    } catch {
      setErrorMsg("Image upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/custom-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          email,
          phone,
          recipientFor,
          occasion,
          budgetInr,
          giftDescription,
          preferredDeliveryDate,
          referenceImages,
        }),
      });
      const data = (await res.json()) as {
        request?: CustomGiftRequestRecord;
        error?: string;
      };
      if (!res.ok || !data.request) {
        setErrorMsg(data.error || "Please complete all required fields.");
        return;
      }
      setSubmittedRecord(data.request);
    } catch {
      setErrorMsg("Could not submit your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRecord) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-[2rem] border border-[#8d7568]/20 bg-white/90 p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f3e0dd] text-[#945955]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="mt-5 text-xs font-semibold tracking-[0.18em] uppercase text-[#945955]">
            Bespoke Idea Received
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-[#3a2b24]">
            Let&apos;s bring this to life, {submittedRecord.customerName}.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6c574d]">
            Your custom gift brief has been logged under reference{" "}
            <strong className="text-[#3a2b24]">{submittedRecord.requestNumber}</strong>.
            Our gifting stylist will review your notes and reference images and reach out on{" "}
            <strong className="text-[#3a2b24]">{submittedRecord.email}</strong> within
            24 hours with a curated concept &amp; quote.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className="rounded-full bg-[#3a2b24] px-6 py-3 text-xs font-medium tracking-wider uppercase text-[#faf6f0]"
            >
              Explore Existing Gifts
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmittedRecord(null);
                setGiftDescription("");
                setReferenceImages([]);
              }}
              className="rounded-full border border-[#8d7568]/30 px-6 py-3 text-xs font-medium tracking-wider uppercase text-[#3a2b24]"
            >
              Submit Another Idea
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="grid items-start gap-10 lg:grid-cols-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#f3e0dd] px-4 py-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#945955]">
            <Wand2 className="h-3.5 w-3.5" />
            Tell Us Your Idea
          </span>
          <h1 className="mt-4 font-serif text-4xl font-medium text-[#3a2b24] sm:text-5xl">
            Have Something Special In Mind?
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#6c574d] sm:text-base">
            Tell us what you&apos;re imagining. Share your inspiration, Pinterest moodboards,
            reference pictures, or even a simple half-formed idea—and our studio team will
            design a one-of-a-kind gift around it.
          </p>

          <div className="mt-6 overflow-hidden rounded-3xl border border-[#8d7568]/15">
            <img
              src="/images/lifestyle-idea.jpg"
              alt="Bespoke gifting design workbench"
              className="aspect-[16/11] w-full object-cover"
            />
          </div>

          <div className="mt-6 space-y-2.5 rounded-3xl bg-[#f4ece1]/80 p-5 text-xs text-[#6c574d]">
            <p className="flex items-center gap-2 font-semibold text-[#3a2b24]">
              <Sparkles className="h-4 w-4 text-[#945955]" />
              Popular Bespoke Commissions
            </p>
            <p>• Illustrated storybooks &amp; custom comic-strip memory albums</p>
            <p>• Hand-painted heirloom jars matched to their favourite song or city</p>
            <p>• Custom corporate welcome or bridesmaid proposal hampers</p>
          </div>
        </div>

        {/* Right Request Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-[#8d7568]/15 bg-white/85 p-6 shadow-sm sm:p-8 lg:col-span-7"
        >
          <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
            Share Your Custom Gift Brief
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#3a2b24]">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#3a2b24]">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#3a2b24]">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXXXXXXX"
                className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#3a2b24]">
                Who is the gift for? *
              </label>
              <select
                value={recipientFor}
                onChange={(e) => setRecipientFor(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
              >
                <option>Partner / Girlfriend / Boyfriend</option>
                <option>Wife / Husband</option>
                <option>Best Friend</option>
                <option>Mother</option>
                <option>Father</option>
                <option>Sister / Brother</option>
                <option>Colleague / Client</option>
                <option>Someone Else Special</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#3a2b24]">
                Occasion *
              </label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
              >
                <option>Birthday</option>
                <option>Anniversary</option>
                <option>Valentine&apos;s Day</option>
                <option>Wedding / Engagement</option>
                <option>Friendship</option>
                <option>Mother&apos;s Day / Father&apos;s Day</option>
                <option>Festive Celebration</option>
                <option>Just Because</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#3a2b24]">
                Estimated Budget (INR) *
              </label>
              <select
                value={budgetInr}
                onChange={(e) => setBudgetInr(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
              >
                <option>₹1,000 – ₹2,500</option>
                <option>₹2,500 – ₹5,000</option>
                <option>₹5,000 – ₹10,000</option>
                <option>₹10,000+</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#3a2b24]">
                Preferred Delivery Date
              </label>
              <input
                type="date"
                value={preferredDeliveryDate}
                onChange={(e) => setPreferredDeliveryDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#3a2b24]">
                Describe Your Gift Idea *
              </label>
              <textarea
                rows={4}
                required
                value={giftDescription}
                onChange={(e) => setGiftDescription(e.target.value)}
                placeholder="Tell us about their personality, favourite colours, inside memories, or what you'd love us to craft..."
                className="mt-1.5 w-full rounded-2xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-3 text-sm focus:border-[#945955] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#3a2b24]">
                Reference Image Uploads (Moodboard, Sketches, Photos)
              </label>
              <label className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#b87b77]/45 bg-[#faf6f0]/70 px-6 py-5 text-center hover:bg-[#f3e0dd]/25">
                <ImagePlus className="h-6 w-6 text-[#945955]" />
                <span className="mt-1.5 text-xs font-medium text-[#3a2b24]">
                  {uploading
                    ? "Uploading references..."
                    : "Upload inspiration photos (JPG, PNG, WEBP)"}
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={(e) => handleUpload(e.target.files)}
                  className="hidden"
                />
              </label>

              {referenceImages.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {referenceImages.map((img) => (
                    <div key={img.id} className="relative h-16 w-16">
                      <img
                        src={img.url}
                        alt={img.originalName}
                        className="h-full w-full rounded-xl object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setReferenceImages((prev) =>
                            prev.filter((x) => x.id !== img.id)
                          )
                        }
                        aria-label="Remove reference image"
                        className="absolute -top-1.5 -right-1.5 rounded-full bg-[#3a2b24] p-1 text-white"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {errorMsg && (
            <p className="mt-4 rounded-xl bg-[#f3e0dd] px-4 py-2.5 text-xs font-medium text-[#945955]">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#3a2b24] px-6 py-4 text-xs font-medium tracking-[0.15em] uppercase text-[#faf6f0] transition hover:bg-[#523d33] disabled:opacity-60"
          >
            {submitting ? "Submitting Request..." : "Submit Custom Gift Request"}
          </button>
        </form>
      </div>
    </div>
  );
}
