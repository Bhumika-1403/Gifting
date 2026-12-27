"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Instagram, MessageCircle, Send } from "lucide-react";
import { BRAND_NAME } from "@/lib/catalog/constants";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ type: "idle" | "loading" | "success" | "error"; msg?: string }>({
    type: "idle",
  });

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus({ type: "loading" });

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setStatus({ type: "error", msg: data.error || "Please enter a valid email." });
        return;
      }
      setStatus({ type: "success", msg: data.message || "Subscribed with love." });
      setEmail("");
    } catch {
      setStatus({ type: "error", msg: "Could not subscribe right now. Please try again." });
    }
  };

  return (
    <footer className="border-t border-[#8d7568]/20 bg-[#f4ece1] text-[#3a2b24]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Ethos */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#3a2b24]">
                {BRAND_NAME}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#6c574d]">
              We don&apos;t simply sell gifts—we help you craft personal, emotional keepsakes
              for the people who make life meaningful. Hand-packed with warmth in India.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#8d7568]/30 bg-[#faf6f0] px-4 py-2 text-xs font-medium text-[#3a2b24] transition hover:border-[#945955] hover:text-[#945955]"
              >
                <Instagram className="h-3.5 w-3.5" />
                Instagram
              </a>
              <a
                href="https://wa.me/919000000000"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#8d7568]/30 bg-[#faf6f0] px-4 py-2 text-xs font-medium text-[#3a2b24] transition hover:border-[#945955] hover:text-[#945955]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Gifting Experiences */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-4">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8d7568]">
                Boutique
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#6c574d]">
                <li>
                  <Link href="/shop" className="hover:text-[#945955]">
                    Shop All Gifts
                  </Link>
                </li>
                <li>
                  <Link href="/diaries" className="hover:text-[#945955]">
                    Customised Diaries
                  </Link>
                </li>
                <li>
                  <Link href="/hamper-builder" className="hover:text-[#945955]">
                    Build Your Own Hamper
                  </Link>
                </li>
                <li>
                  <Link href="/tell-us-your-idea" className="hover:text-[#945955]">
                    Tell Us Your Idea
                  </Link>
                </li>
                <li>
                  <Link href="/our-story" className="hover:text-[#945955]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#945955]">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8d7568]">
                Care &amp; Policies
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#6c574d]">
                <li>
                  <Link href="/faq" className="hover:text-[#945955]">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link href="/policies/shipping" className="hover:text-[#945955]">
                    Shipping Policy
                  </Link>
                </li>
                <li>
                  <Link href="/policies/returns" className="hover:text-[#945955]">
                    Returns and Refunds
                  </Link>
                </li>
                <li>
                  <Link href="/policies/privacy" className="hover:text-[#945955]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/policies/terms" className="hover:text-[#945955]">
                    Terms and Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="hover:text-[#945955]">
                    Atelier Admin
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Subscription */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8d7568]">
              Letters from Our Atelier
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#6c574d]">
              Receive early access to festive hampers, seasonal florals, and personalisation ideas—never spam.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full rounded-full border border-[#8d7568]/30 bg-[#faf6f0] px-4 py-2.5 text-sm text-[#3a2b24] placeholder:text-[#8d7568] focus:border-[#945955] focus:outline-none"
              />
              <button
                type="submit"
                disabled={status.type === "loading"}
                aria-label="Subscribe to newsletter"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#3a2b24] px-5 py-2.5 text-xs font-medium tracking-wider uppercase text-[#faf6f0] transition hover:bg-[#523d33] disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                Join
              </button>
            </form>
            {status.msg && (
              <p
                className={`mt-2.5 text-xs ${
                  status.type === "error" ? "text-[#945955]" : "text-[#6c574d]"
                }`}
              >
                {status.msg}
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#8d7568]/20 pt-8 text-xs text-[#8d7568] sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND_NAME}. Thoughtful gifting, made personal.</p>
          <p>Prices shown in INR (₹) · Crafted with care across India</p>
        </div>
      </div>
    </footer>
  );
}
