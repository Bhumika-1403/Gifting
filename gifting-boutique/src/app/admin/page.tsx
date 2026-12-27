"use client";

import React, { useEffect, useState } from "react";
import {
  Boxes,
  ClipboardList,
  CreditCard,
  Plus,
  Sparkles,
  Users,
} from "lucide-react";
import { CATEGORY_LABELS } from "@/lib/catalog/constants";
import { formatInr } from "@/lib/format";
import type {
  CustomGiftRequestRecord,
  OrderRecord,
  Product,
  ProductCategory,
} from "@/lib/types";

interface AdminOverviewData {
  products: Product[];
  orders: OrderRecord[];
  customRequests: CustomGiftRequestRecord[];
  subscribers: { id: string; email: string; createdAt: string }[];
  gateway: { configured: boolean; message: string; missingEnvVars: string[] };
  storageProvider: string;
}

export default function AdminPage() {
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [tab, setTab] = useState<"products" | "orders" | "ideas" | "system">("products");
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("999");
  const [newStock, setNewStock] = useState("20");
  const [newCategory, setNewCategory] = useState<ProductCategory>("curated-keepsakes");
  const [newHamperEligible, setNewHamperEligible] = useState(true);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch("/api/admin/overview");
    if (res.ok) {
      const json = (await res.json()) as AdminOverviewData;
      setData(json);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleStockAdjust = async (product: Product, nextStock: number) => {
    await fetch(`/api/products/${product.slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stock: Math.max(0, nextStock) }),
    });
    setStatusNote(`Updated stock for ${product.name}`);
    load();
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newName,
        priceInr: Number(newPrice),
        stock: Number(newStock),
        category: newCategory,
        hamperEligible: newHamperEligible,
        isPersonalisable: true,
      }),
    });
    if (res.ok) {
      setNewName("");
      setStatusNote("New gift added to live catalogue & Hamper Builder.");
      load();
    }
  };

  const handleOrderStatus = async (id: string, status: string) => {
    await fetch("/api/admin/overview", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "order", id, status }),
    });
    load();
  };

  const handleIdeaStatus = async (id: string, status: string) => {
    await fetch("/api/admin/overview", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "customRequest", id, status }),
    });
    load();
  };

  if (!data) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-14 text-sm text-[#6c574d]">
        Loading Atelier Admin Console...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col justify-between gap-4 border-b border-[#8d7568]/15 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#945955]">
            Admin-Ready Operations Console
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-[#3a2b24]">
            Studio Management
          </h1>
          <p className="mt-1 text-xs text-[#6c574d]">
            Manage products, inventory, customer orders, custom gift ideas, and gateway readiness.
          </p>
        </div>
        {statusNote && (
          <span className="rounded-full bg-[#f3e0dd] px-4 py-1.5 text-xs font-medium text-[#945955]">
            {statusNote}
          </span>
        )}
      </div>

      {/* KPI Row */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-[#8d7568]/15 bg-white/80 p-5">
          <Boxes className="h-5 w-5 text-[#945955]" />
          <p className="mt-3 font-serif text-3xl font-semibold text-[#3a2b24]">
            {data.products.length}
          </p>
          <p className="text-xs text-[#6c574d]">Active Catalogue Products</p>
        </div>
        <div className="rounded-3xl border border-[#8d7568]/15 bg-white/80 p-5">
          <ClipboardList className="h-5 w-5 text-[#945955]" />
          <p className="mt-3 font-serif text-3xl font-semibold text-[#3a2b24]">
            {data.orders.length}
          </p>
          <p className="text-xs text-[#6c574d]">Orders Recorded</p>
        </div>
        <div className="rounded-3xl border border-[#8d7568]/15 bg-white/80 p-5">
          <Sparkles className="h-5 w-5 text-[#945955]" />
          <p className="mt-3 font-serif text-3xl font-semibold text-[#3a2b24]">
            {data.customRequests.length}
          </p>
          <p className="text-xs text-[#6c574d]">Tell-Us-Your-Idea Briefs</p>
        </div>
        <div className="rounded-3xl border border-[#8d7568]/15 bg-white/80 p-5">
          <Users className="h-5 w-5 text-[#945955]" />
          <p className="mt-3 font-serif text-3xl font-semibold text-[#3a2b24]">
            {data.subscribers.length}
          </p>
          <p className="text-xs text-[#6c574d]">Newsletter Subscribers</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2">
        {[
          { id: "products", label: "Products & Inventory" },
          { id: "orders", label: `Orders (${data.orders.length})` },
          { id: "ideas", label: `Custom Ideas (${data.customRequests.length})` },
          { id: "system", label: "Integrations & Readiness" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as typeof tab)}
            className={`rounded-full px-5 py-2 text-xs font-medium transition ${
              tab === t.id
                ? "bg-[#3a2b24] text-[#faf6f0]"
                : "border border-[#8d7568]/25 bg-white text-[#6c574d]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Products Tab */}
      {tab === "products" && (
        <div className="mt-6 space-y-6">
          <form
            onSubmit={handleCreateProduct}
            className="grid gap-3 rounded-3xl border border-[#8d7568]/15 bg-[#f4ece1]/70 p-5 sm:grid-cols-6 sm:items-end"
          >
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-medium text-[#3a2b24]">
                Add New Gift Name
              </label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g., Pressed Lavender Bookmark Set"
                className="mt-1 w-full rounded-xl border border-[#8d7568]/25 bg-white px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#3a2b24]">
                Category
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as ProductCategory)}
                className="mt-1 w-full rounded-xl border border-[#8d7568]/25 bg-white px-2.5 py-2 text-xs"
              >
                {(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((c) => (
                  <option key={c} value={c}>
                    {CATEGORY_LABELS[c]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#3a2b24]">
                Price (₹)
              </label>
              <input
                type="number"
                min={99}
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#8d7568]/25 bg-white px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[#3a2b24]">
                Stock
              </label>
              <input
                type="number"
                min={0}
                value={newStock}
                onChange={(e) => setNewStock(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#8d7568]/25 bg-white px-3 py-2 text-xs"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-1.5 text-[11px] text-[#3a2b24]">
                <input
                  type="checkbox"
                  checked={newHamperEligible}
                  onChange={(e) => setNewHamperEligible(e.target.checked)}
                />
                Hamper-ready
              </label>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1 rounded-full bg-[#3a2b24] px-4 py-2 text-xs font-medium text-[#faf6f0]"
              >
                <Plus className="h-3.5 w-3.5" /> Add Gift
              </button>
            </div>
          </form>

          <div className="overflow-x-auto rounded-3xl border border-[#8d7568]/15 bg-white/85">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#8d7568]/15 bg-[#f4ece1]/50 text-[#6c574d]">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Adjust</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#8d7568]/10">
                {data.products.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-medium text-[#3a2b24]">{p.name}</td>
                    <td className="px-4 py-3 text-[#6c574d]">
                      {CATEGORY_LABELS[p.category]}
                    </td>
                    <td className="px-4 py-3 font-semibold">{formatInr(p.priceInr)}</td>
                    <td className="px-4 py-3">{p.stock}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleStockAdjust(p, p.stock - 1)}
                          className="rounded-full border border-[#8d7568]/30 px-2.5 py-0.5 hover:bg-[#f4ece1]"
                        >
                          −1
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStockAdjust(p, p.stock + 5)}
                          className="rounded-full border border-[#8d7568]/30 px-2.5 py-0.5 hover:bg-[#f4ece1]"
                        >
                          +5
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {tab === "orders" && (
        <div className="mt-6 space-y-4">
          {data.orders.length === 0 ? (
            <p className="rounded-3xl bg-white/80 p-8 text-center text-sm text-[#6c574d]">
              No orders placed yet. Try completing a checkout flow to inspect it here.
            </p>
          ) : (
            data.orders.map((o) => (
              <div
                key={o.id}
                className="rounded-3xl border border-[#8d7568]/15 bg-white/85 p-5 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-semibold text-[#945955]">{o.orderNumber}</span>{" "}
                    · <strong>{o.customerName}</strong> ({o.customerEmail})
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-[#3a2b24]">
                      {formatInr(o.totalInr)}
                    </span>
                    <select
                      value={o.orderStatus}
                      onChange={(e) => handleOrderStatus(o.id, e.target.value)}
                      className="rounded-full border border-[#8d7568]/30 bg-[#faf6f0] px-3 py-1"
                    >
                      <option value="received">Received</option>
                      <option value="in_personalisation">In Personalisation</option>
                      <option value="crafted">Crafted</option>
                      <option value="dispatched">Dispatched</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </div>
                </div>
                <p className="mt-2 text-[#6c574d]">
                  Ship to: {o.shippingAddress.line1}, {o.shippingAddress.city} -{" "}
                  {o.shippingAddress.pincode} · Payment: {o.paymentStatus}
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {/* Custom Gift Ideas Tab */}
      {tab === "ideas" && (
        <div className="mt-6 space-y-4">
          {data.customRequests.length === 0 ? (
            <p className="rounded-3xl bg-white/80 p-8 text-center text-sm text-[#6c574d]">
              No &ldquo;Tell Us Your Idea&rdquo; submissions yet.
            </p>
          ) : (
            data.customRequests.map((req) => (
              <div
                key={req.id}
                className="rounded-3xl border border-[#8d7568]/15 bg-white/85 p-5 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-semibold text-[#945955]">
                      {req.requestNumber}
                    </span>{" "}
                    · <strong>{req.customerName}</strong> · For {req.recipientFor} (
                    {req.occasion})
                  </div>
                  <select
                    value={req.status}
                    onChange={(e) => handleIdeaStatus(req.id, e.target.value)}
                    className="rounded-full border border-[#8d7568]/30 bg-[#faf6f0] px-3 py-1"
                  >
                    <option value="new">New</option>
                    <option value="reviewing">Reviewing</option>
                    <option value="quoted">Quoted</option>
                    <option value="approved">Approved</option>
                  </select>
                </div>
                <p className="mt-2 text-[#3a2b24]">{req.giftDescription}</p>
                <p className="mt-1 text-[#8d7568]">
                  Budget: {req.budgetInr} · Preferred Date:{" "}
                  {req.preferredDeliveryDate || "Flexible"} · Reference Images:{" "}
                  {req.referenceImages.length}
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {/* System & Integration Readiness */}
      {tab === "system" && (
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="rounded-3xl border border-[#8d7568]/15 bg-white/85 p-6">
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-[#945955]" />
              <h2 className="font-serif text-2xl text-[#3a2b24]">Razorpay Gateway</h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#6c574d]">
              {data.gateway.message}
            </p>
            {data.gateway.missingEnvVars.length > 0 && (
              <p className="mt-3 text-xs text-[#945955]">
                Missing in <code>.env.local</code>:{" "}
                {data.gateway.missingEnvVars.join(", ")}
              </p>
            )}
          </div>
          <div className="rounded-3xl border border-[#8d7568]/15 bg-white/85 p-6">
            <h2 className="font-serif text-2xl text-[#3a2b24]">
              Storage &amp; Database Architecture
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#6c574d]">
              Active Upload Storage Provider: <strong>{data.storageProvider}</strong>{" "}
              (configurable to <code>s3</code> or <code>cloudinary</code> via{" "}
              <code>UPLOAD_STORAGE_PROVIDER</code>).
            </p>
            <p className="mt-2 text-xs text-[#6c574d]">
              Active Database: SQLite (<code>node:sqlite</code>) behind repository
              modules in <code>src/lib/db/repositories/</code>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
