"use client";
import React, { createContext, useContext, useState, useCallback } from "react";
import { CartItem, Product, PRODUCTS, calcTax, calcShipping, calcTotal } from "@/lib/data";

type AuraHint = {
  id: string;
  type: "info" | "savings" | "warning" | "magic";
  message: string;
  actionLabel?: string;
  onAction?: () => void;
};

type CartContextType = {
  items: CartItem[];
  addItem: (product: Product, qty?: number) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  selectedShipping: string;
  setSelectedShipping: (id: string) => void;
  selectedPayment: string;
  setSelectedPayment: (id: string) => void;
  promoCode: string;
  setPromoCode: (c: string) => void;
  discount: number;
  applyPromo: () => boolean;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  accessoryTotal: number;
  hints: AuraHint[];
  dismissHint: (id: string) => void;
  addHint: (hint: AuraHint) => void;
  bundleAdded: boolean;
  setBundleAdded: (v: boolean) => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([
    { product: PRODUCTS[0], quantity: 1 },
  ]);
  const [selectedShipping, setSelectedShipping] = useState("standard");
  const [selectedPayment, setSelectedPayment] = useState("apple-pay");
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [hints, setHints] = useState<AuraHint[]>([]);
  const [bundleAdded, setBundleAdded] = useState(false);

  const addItem = useCallback((product: Product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { product, quantity: qty }];
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const updateQty = useCallback((productId: string, qty: number) => {
    if (qty <= 0) { removeItem(productId); return; }
    setItems((prev) =>
      prev.map((i) => i.product.id === productId ? { ...i, quantity: qty } : i)
    );
  }, [removeItem]);

  const clearCart = useCallback(() => setItems([]), []);

  const applyPromo = useCallback(() => {
    const code = promoCode.trim().toUpperCase();
    if (code === "AURA10") { setDiscount(30); return true; }
    if (code === "FIRST20") { setDiscount(60); return true; }
    return false;
  }, [promoCode]);

  const addHint = useCallback((hint: AuraHint) => {
    setHints((prev) => {
      if (prev.find((h) => h.id === hint.id)) return prev;
      return [...prev, hint];
    });
  }, []);

  const dismissHint = useCallback((id: string) => {
    setHints((prev) => prev.filter((h) => h.id !== id));
  }, []);

  const subtotal = items.reduce(
    (acc, i) => acc + i.product.price * i.quantity, 0
  );
  const accessoryTotal = items
    .filter((i) => i.product.category === "Accessories")
    .reduce((acc, i) => acc + i.product.price * i.quantity, 0);
  const shipping = calcShipping(selectedShipping, accessoryTotal);
  const tax = calcTax(subtotal);
  const total = calcTotal(subtotal, shipping, discount);

  return (
    <CartContext.Provider value={{
      items, addItem, removeItem, updateQty, clearCart,
      selectedShipping, setSelectedShipping,
      selectedPayment, setSelectedPayment,
      promoCode, setPromoCode, discount, applyPromo,
      subtotal, tax, shipping, total, accessoryTotal,
      hints, dismissHint, addHint,
      bundleAdded, setBundleAdded,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
