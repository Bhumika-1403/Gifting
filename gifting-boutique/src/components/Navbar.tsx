"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { BRAND_NAME } from "@/lib/catalog/constants";
import { useCart } from "./CartContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop All", href: "/shop" },
  { label: "Personalised Gifts", href: "/diaries" },
  { label: "Build Your Own Hamper", href: "/hamper-builder" },
  { label: "Shop by Occasion", href: "/#occasions" },
  { label: "Our Story", href: "/our-story" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const { itemCount, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?search=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* SECTION 1: ANNOUNCEMENT BAR */}
      <div className="bg-[#3a2b24] px-4 py-2 text-center text-xs tracking-wide text-[#faf6f0]">
        <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span>Thoughtful gifting, made personal.</span>
          <span className="hidden text-[#e6d7c5]/60 sm:inline">·</span>
          <span className="hidden text-[#e6d7c5] sm:inline">
            Complimentary insured delivery above ₹1,999
          </span>
        </p>
      </div>

      {/* SECTION 2: NAVIGATION BAR */}
      <nav
        aria-label="Primary Navigation"
        className="border-b border-[#8d7568]/15 bg-[#faf6f0]/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="rounded-full p-2 text-[#3a2b24] transition hover:bg-[#f4ece1] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link href="/" className="group flex flex-col">
              <span className="font-serif text-xl font-semibold tracking-[0.14em] text-[#3a2b24] sm:text-2xl">
                {BRAND_NAME}
              </span>
              <span className="text-[10px] tracking-[0.22em] uppercase text-[#8d7568]">
                Personalised Gifting Atelier
              </span>
            </Link>
          </div>

          <ul className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-[13px] font-medium tracking-wide text-[#6c574d] transition hover:text-[#945955]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search gifts"
              className="rounded-full p-2.5 text-[#3a2b24] transition hover:bg-[#f4ece1]"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <Link
              href="/account"
              aria-label="Account and Orders"
              className="rounded-full p-2.5 text-[#3a2b24] transition hover:bg-[#f4ece1]"
            >
              <User className="h-[18px] w-[18px]" />
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open shopping bag"
              className="relative flex items-center gap-1.5 rounded-full bg-[#f4ece1] px-3.5 py-2 text-xs font-medium text-[#3a2b24] transition hover:bg-[#e6d7c5]"
            >
              <ShoppingBag className="h-[17px] w-[17px] text-[#945955]" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#3a2b24] px-1.5 text-[11px] font-semibold text-[#faf6f0]">
                {itemCount}
              </span>
            </button>
          </div>
        </div>

        {/* Inline Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#8d7568]/15 bg-[#f4ece1]/70 px-4 py-3">
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-2xl items-center gap-2"
            >
              <Search className="h-4 w-4 text-[#8d7568]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search diaries, hampers, hand-painted jars, birthdays, anniversary..."
                className="w-full bg-transparent py-1 text-sm text-[#3a2b24] placeholder:text-[#8d7568] focus:outline-none"
                autoFocus
              />
              <button
                type="submit"
                className="rounded-full bg-[#3a2b24] px-4 py-1.5 text-xs font-medium text-[#faf6f0] transition hover:bg-[#523d33]"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#8d7568]/15 bg-[#faf6f0] px-5 py-5 lg:hidden">
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-1.5 text-base font-medium text-[#3a2b24] transition hover:text-[#945955]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#8d7568]/15 pt-4">
              <Link
                href="/tell-us-your-idea"
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-[#8d7568]/30 px-4 py-2.5 text-center text-xs font-medium text-[#3a2b24]"
              >
                Tell Us Your Idea
              </Link>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-[#f4ece1] px-4 py-2.5 text-center text-xs font-medium text-[#3a2b24]"
              >
                Studio Admin
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
