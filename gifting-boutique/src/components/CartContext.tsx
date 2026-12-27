"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem } from "@/lib/types";

interface CartContextValue {
  items: CartItem[];
  savedProductIds: string[];
  toggleSavedProduct: (productId: string) => void;
  isProductSaved: (productId: string) => boolean;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: CartItem) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotalInr: number;
  toastMessage: string | null;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "brand_name_gifting_cart_v1";
const SAVED_STORAGE_KEY = "brand_name_gifting_saved_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [savedProductIds, setSavedProductIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
      const savedWishlist = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (savedWishlist) {
        const parsedWishlist = JSON.parse(savedWishlist);
        if (Array.isArray(parsedWishlist)) {
          setSavedProductIds(parsedWishlist);
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      window.localStorage.setItem(
        SAVED_STORAGE_KEY,
        JSON.stringify(savedProductIds)
      );
    } catch {
      // Ignore quota errors
    }
  }, [items, savedProductIds, hydrated]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const addItem = (incoming: CartItem) => {
    setItems((prev) => {
      // Only merge standard items without custom personalisation & identical variant
      if (incoming.type === "standard" && !incoming.personalisation) {
        const idx = prev.findIndex(
          (i) =>
            i.type === "standard" &&
            !i.personalisation &&
            i.productId === incoming.productId &&
            i.variantLabel === incoming.variantLabel
        );
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = {
            ...copy[idx],
            quantity: copy[idx].quantity + incoming.quantity,
          };
          return copy;
        }
      }
      return [...prev, incoming];
    });
    showToast(`Added "${incoming.name}" to your bag`);
    setIsDrawerOpen(true);
  };

  const removeItem = (cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(cartItemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setItems([]);

  const toggleSavedProduct = (productId: string) => {
    setSavedProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const isProductSaved = (productId: string) =>
    savedProductIds.includes(productId);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotalInr = items.reduce(
      (sum, i) => sum + i.unitPriceInr * i.quantity,
      0
    );
    return {
      items,
      savedProductIds,
      toggleSavedProduct,
      isProductSaved,
      isDrawerOpen,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      itemCount,
      subtotalInr,
      toastMessage,
    };
  }, [items, savedProductIds, isDrawerOpen, toastMessage]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
