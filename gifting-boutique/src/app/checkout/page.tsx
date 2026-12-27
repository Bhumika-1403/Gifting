"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import { COUPONS } from "@/lib/catalog/constants";
import { formatInr } from "@/lib/format";
import type { OrderRecord } from "@/lib/types";

interface GatewayStatusResponse {
  configured: boolean;
  provider: string;
  mode: string;
  missingEnvVars: string[];
  message: string;
}

export default function CheckoutPage() {
  const { items, updateQuantity, removeItem, clearCart, subtotalInr } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | undefined>();
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [giftMessage, setGiftMessage] = useState("");

  const [gateway, setGateway] = useState<GatewayStatusResponse | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    fetch("/api/checkout/razorpay")
      .then((r) => r.json())
      .then((d: GatewayStatusResponse) => setGateway(d))
      .catch(() => null);
  }, []);

  const pricing = useMemo(() => {
    let discountInr = 0;
    let freeShipping = subtotalInr >= 1999;

    if (appliedCouponCode) {
      const found = COUPONS.find((c) => c.code === appliedCouponCode);
      if (found && subtotalInr >= found.minOrderInr) {
        if (found.type === "percent") {
          discountInr = Math.round((subtotalInr * found.value) / 100);
        } else if (found.type === "flat") {
          discountInr = found.value;
        } else if (found.type === "free-shipping") {
          freeShipping = true;
        }
      }
    }

    const deliveryChargeInr = items.length === 0 ? 0 : freeShipping ? 0 : 120;
    const totalInr = Math.max(0, subtotalInr - discountInr + deliveryChargeInr);
    return { discountInr, deliveryChargeInr, totalInr };
  }, [items.length, subtotalInr, appliedCouponCode]);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    const found = COUPONS.find((c) => c.code === code);
    if (!found) {
      setCouponFeedback("Coupon code not recognised. Try WELCOME10, PERSONAL15, or FREESHIP.");
      return;
    }
    if (subtotalInr < found.minOrderInr) {
      setCouponFeedback(
        `This code applies on orders above ${formatInr(found.minOrderInr)}.`
      );
      return;
    }
    setAppliedCouponCode(found.code);
    setCouponFeedback(`Applied ${found.code}: ${found.description}`);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (items.length === 0) {
      setErrorMsg("Your gift bag is empty.");
      return;
    }
    if (!/^\d{6}$/.test(pincode.trim())) {
      setErrorMsg("Please enter a valid 6-digit Indian PIN code.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          shippingAddress: {
            line1,
            line2,
            city,
            state: stateName,
            pincode,
          },
          giftMessage,
          items,
          couponCode: appliedCouponCode,
        }),
      });

      const data = (await res.json()) as {
        order?: OrderRecord;
        error?: string;
      };

      if (!res.ok || !data.order) {
        setErrorMsg(data.error || "Could not submit your order.");
        return;
      }

      setCompletedOrder(data.order);
      clearCart();
    } catch {
      setErrorMsg("Network error while saving order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (completedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="rounded-[2rem] border border-[#8d7568]/20 bg-white/90 p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f3e0dd] text-[#945955]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="mt-5 text-xs font-semibold tracking-[0.18em] uppercase text-[#945955]">
            Order Draft &amp; Personalisation Recorded
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-[#3a2b24]">
            Thank you, {completedOrder.customerName}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6c574d]">
            Your order reference is{" "}
            <strong className="text-[#3a2b24]">{completedOrder.orderNumber}</strong> for{" "}
            <strong className="text-[#3a2b24]">
              {formatInr(completedOrder.totalInr)}
            </strong>
            .
          </p>

          <div className="mt-6 rounded-2xl border border-[#b87b77]/35 bg-[#f4ece1]/80 p-4 text-left text-xs leading-relaxed text-[#6c574d]">
            <p className="font-semibold text-[#3a2b24]">
              Payment Status:{" "}
              {completedOrder.paymentStatus === "awaiting_gateway_setup"
                ? "Awaiting Razorpay Gateway Activation (No payment was charged)"
                : "Pending Razorpay Payment"}
            </p>
            <p className="mt-1">
              Your personalisation details, uploaded photos, and shipping address are
              safely stored in our studio database. Once Razorpay live credentials are
              configured on the server, instant UPI/card payment links activate automatically.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/account"
              className="rounded-full bg-[#3a2b24] px-6 py-3 text-xs font-medium tracking-wider uppercase text-[#faf6f0]"
            >
              View Order in Account
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-[#8d7568]/30 px-6 py-3 text-xs font-medium tracking-wider uppercase text-[#3a2b24]"
            >
              Continue Browsing
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b border-[#8d7568]/15 pb-6">
        <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#945955]">
          Boutique Checkout
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium text-[#3a2b24]">
          Complete Your Thoughtful Gift
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-[#8d7568]/15 bg-white/80 p-12 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#b87b77]" />
          <h2 className="mt-4 font-serif text-3xl text-[#3a2b24]">
            Your shopping bag is currently empty
          </h2>
          <p className="mt-2 text-sm text-[#6c574d]">
            Add a curated keepsake, customised diary, or build a hamper to proceed.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/shop"
              className="rounded-full bg-[#3a2b24] px-6 py-3 text-xs font-medium text-[#faf6f0]"
            >
              Shop All Gifts
            </Link>
            <Link
              href="/hamper-builder"
              className="rounded-full border border-[#8d7568]/30 px-6 py-3 text-xs font-medium text-[#3a2b24]"
            >
              Build Your Own Hamper
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handlePlaceOrder} className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Left: Customer & Shipping Form */}
          <div className="space-y-8 lg:col-span-7">
            <section className="rounded-3xl border border-[#8d7568]/15 bg-white/80 p-6">
              <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
                1. Your Contact Details
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#3a2b24]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your name"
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
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#3a2b24]">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-[#8d7568]/15 bg-white/80 p-6">
              <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
                2. Delivery Address
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#3a2b24]">
                    Address Line 1 *
                  </label>
                  <input
                    type="text"
                    required
                    value={line1}
                    onChange={(e) => setLine1(e.target.value)}
                    placeholder="House / Flat No., Building, Street"
                    className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#3a2b24]">
                    Landmark / Locality (Optional)
                  </label>
                  <input
                    type="text"
                    value={line2}
                    onChange={(e) => setLine2(e.target.value)}
                    placeholder="Near..."
                    className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#3a2b24]">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Mumbai, Delhi, Bengaluru..."
                    className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#3a2b24]">
                    State *
                  </label>
                  <input
                    type="text"
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="Maharashtra"
                    className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#3a2b24]">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="400001"
                    className="mt-1.5 w-full rounded-xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-3.5 py-2.5 text-sm focus:border-[#945955] focus:outline-none"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-[#8d7568]/15 bg-white/80 p-6">
              <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
                3. Complimentary Gift Enclosure Note
              </h2>
              <textarea
                rows={3}
                value={giftMessage}
                onChange={(e) => setGiftMessage(e.target.value)}
                placeholder="Write an overall gift card message to accompany your package (optional)..."
                className="mt-3 w-full rounded-2xl border border-[#8d7568]/25 bg-[#faf6f0]/50 px-4 py-3 text-sm focus:border-[#945955] focus:outline-none"
              />
            </section>

            {/* Razorpay Gateway Readiness Banner */}
            <section className="rounded-3xl border border-[#8d7568]/20 bg-[#f4ece1]/80 p-6">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#945955]" />
                <div>
                  <h2 className="font-serif text-xl font-medium text-[#3a2b24]">
                    4. Payment Architecture (Razorpay Ready)
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#6c574d]">
                    {gateway?.message ||
                      "Checking server payment gateway configuration..."}
                  </p>
                  {gateway && !gateway.configured && (
                    <div className="mt-3 flex items-start gap-2 rounded-xl bg-[#faf6f0] px-3.5 py-2.5 text-[11px] text-[#6c574d]">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#945955]" />
                      <span>
                        Required server environment variables:{" "}
                        <code>{gateway.missingEnvVars.join(", ")}</code>. Submitting this
                        checkout saves your verified order draft cleanly without faking a live payment.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Right: Order Summary & Cart Controls */}
          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-[2rem] border border-[#8d7568]/20 bg-[#f4ece1] p-6">
              <h2 className="font-serif text-2xl font-medium text-[#3a2b24]">
                Order Summary
              </h2>

              <ul className="mt-4 max-h-80 space-y-3 overflow-y-auto pr-1">
                {items.map((item) => (
                  <li
                    key={item.cartItemId}
                    className="flex gap-3 rounded-2xl bg-[#faf6f0]/90 p-3 text-xs"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-14 w-14 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-medium text-[#3a2b24]">{item.name}</p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.cartItemId)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#8d7568] hover:text-[#945955]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      {item.variantLabel && (
                        <p className="text-[11px] text-[#8d7568]">{item.variantLabel}</p>
                      )}
                      {item.hamperConfig && (
                        <ul className="mt-1 space-y-0.5 text-[10px] text-[#6c574d]">
                          {item.hamperConfig.selectedItems.map((hi) => (
                            <li key={hi.productId}>
                              • {hi.quantity}× {hi.name}
                              {hi.personalisationNote ? ` (${hi.personalisationNote})` : ""}
                            </li>
                          ))}
                        </ul>
                      )}
                      {item.diaryConfig && (
                        <p className="mt-1 text-[10px] text-[#945955]">
                          For {item.diaryConfig.recipientName} ·{" "}
                          {item.diaryConfig.uploadedPhotos.length} photo(s) attached
                        </p>
                      )}
                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center gap-1 rounded-full border border-[#8d7568]/25 bg-white px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.cartItemId, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-1.5 font-medium">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.cartItemId, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-semibold text-[#3a2b24]">
                          {formatInr(item.unitPriceInr * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Coupon Box */}
              <div className="mt-5 border-t border-[#8d7568]/20 pt-4">
                <label className="flex items-center gap-1.5 text-xs font-medium text-[#3a2b24]">
                  <Tag className="h-3.5 w-3.5 text-[#945955]" />
                  Apply Coupon (Demo codes: WELCOME10, PERSONAL15, FREESHIP)
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter coupon code"
                    className="w-full rounded-full border border-[#8d7568]/25 bg-[#faf6f0] px-4 py-2 text-xs uppercase focus:border-[#945955] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="rounded-full bg-[#3a2b24] px-4 py-2 text-xs font-medium text-[#faf6f0]"
                  >
                    Apply
                  </button>
                </div>
                {couponFeedback && (
                  <p className="mt-1.5 text-[11px] text-[#945955]">{couponFeedback}</p>
                )}
              </div>

              {/* Totals */}
              <div className="mt-5 space-y-2 border-t border-[#8d7568]/20 pt-4 text-xs text-[#6c574d]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatInr(subtotalInr)}</span>
                </div>
                {pricing.discountInr > 0 && (
                  <div className="flex justify-between font-medium text-[#945955]">
                    <span>Coupon Discount ({appliedCouponCode})</span>
                    <span>−{formatInr(pricing.discountInr)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Insured Boutique Delivery</span>
                  <span>
                    {pricing.deliveryChargeInr === 0
                      ? "Complimentary"
                      : formatInr(pricing.deliveryChargeInr)}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-[#8d7568]/20 pt-3 text-base font-semibold text-[#3a2b24]">
                  <span>Total Payable</span>
                  <span className="font-serif text-3xl">
                    {formatInr(pricing.totalInr)}
                  </span>
                </div>
              </div>

              {errorMsg && (
                <p className="mt-4 rounded-xl bg-[#f3e0dd] px-3.5 py-2.5 text-xs font-medium text-[#945955]">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#3a2b24] px-6 py-4 text-xs font-medium tracking-[0.15em] uppercase text-[#faf6f0] transition hover:bg-[#523d33] disabled:opacity-60"
              >
                {submitting
                  ? "Saving Order..."
                  : gateway?.configured
                  ? `Pay ${formatInr(pricing.totalInr)} with Razorpay`
                  : `Place Order Draft · ${formatInr(pricing.totalInr)}`}
              </button>
            </div>
          </aside>
        </form>
      )}
    </div>
  );
}
