"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, PackageCheck, Search, Sparkles } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { ProductCard } from "@/components/ProductCard";
import { formatInr } from "@/lib/format";
import type { OrderRecord, Product } from "@/lib/types";

export default function AccountPage() {
  const { savedProductIds } = useCart();
  const [email, setEmail] = useState("");
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async (emailQuery?: string) => {
    setLoading(true);
    try {
      const url = emailQuery?.trim()
        ? `/api/orders?email=${encodeURIComponent(emailQuery.trim())}`
        : "/api/orders";
      const res = await fetch(url);
      const data = (await res.json()) as { orders?: OrderRecord[] };
      setOrders(data.orders ?? []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
    fetch("/api/products")
      .then((r) => r.json())
      .then((d: { products?: Product[] }) => setAllProducts(d.products ?? []))
      .catch(() => null);
  }, []);

  const savedProducts = allProducts.filter((p) => savedProductIds.includes(p.id));

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadOrders(email);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-col justify-between gap-4 border-b border-[#8d7568]/15 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#945955]">
            Your Gifting Account
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-[#3a2b24]">
            Track Orders &amp; Keepsakes
          </h1>
        </div>

        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8d7568]" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Filter by your email..."
              className="rounded-full border border-[#8d7568]/25 bg-white py-2 pr-4 pl-9 text-xs focus:border-[#945955] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-[#3a2b24] px-4 py-2 text-xs font-medium text-[#faf6f0]"
          >
            Find
          </button>
        </form>
      </div>

      {loading ? (
        <p className="mt-10 text-sm text-[#6c574d]">Loading your orders...</p>
      ) : orders.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#8d7568]/15 bg-white/80 p-10 text-center">
          <PackageCheck className="mx-auto h-10 w-10 text-[#b87b77]" />
          <h2 className="mt-3 font-serif text-2xl text-[#3a2b24]">No orders found yet</h2>
          <p className="mt-1 text-sm text-[#6c574d]">
            Start crafting a personalised diary or build a custom hamper to see your order here.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-block rounded-full bg-[#3a2b24] px-6 py-2.5 text-xs font-medium text-[#faf6f0]"
          >
            Explore Gifts
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-3xl border border-[#8d7568]/15 bg-white/85 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8d7568]/15 pb-4">
                <div>
                  <p className="text-xs font-semibold text-[#945955]">
                    {order.orderNumber}
                  </p>
                  <p className="text-xs text-[#8d7568]">
                    Placed by {order.customerName} · {new Date(order.createdAt).toLocaleDateString("en-IN")}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#f4ece1] px-3 py-1 text-[11px] font-medium capitalize text-[#3a2b24]">
                    {order.orderStatus.replace(/_/g, " ")}
                  </span>
                  <span className="rounded-full bg-[#f3e0dd] px-3 py-1 text-[11px] font-medium text-[#945955]">
                    {order.paymentStatus === "awaiting_gateway_setup"
                      ? "Awaiting Razorpay Setup"
                      : order.paymentStatus}
                  </span>
                  <span className="font-serif text-xl font-semibold text-[#3a2b24]">
                    {formatInr(order.totalInr)}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-xs text-[#6c574d]">
                {order.items.map((item) => (
                  <li key={item.cartItemId} className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      {item.type !== "standard" && (
                        <Sparkles className="h-3.5 w-3.5 text-[#945955]" />
                      )}
                      {item.quantity} × {item.name}
                    </span>
                    <span className="font-medium text-[#3a2b24]">
                      {formatInr(item.unitPriceInr * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Saved Wishlist Keepsakes */}
      <section className="mt-14 border-t border-[#8d7568]/15 pt-10">
        <div className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-[#945955]" />
          <h2 className="font-serif text-3xl font-medium text-[#3a2b24]">
            Saved Gift Ideas ({savedProducts.length})
          </h2>
        </div>
        {savedProducts.length === 0 ? (
          <p className="mt-3 text-sm text-[#6c574d]">
            Tap the heart icon on any gift to bookmark ideas for upcoming birthdays or anniversaries.
          </p>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
