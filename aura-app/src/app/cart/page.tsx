"use client";
import { useCart } from "@/lib/CartContext";
import { BUNDLE_ACCESSORIES, PRODUCTS } from "@/lib/data";
import Navbar from "@/app/components/Navbar";
import AuraHints, { AuraBadge, AuraOrb, SavingsBar } from "@/app/components/AuraHints";
import Link from "next/link";
import { Minus, Plus, Trash2, Sparkles, ArrowRight, Tag, ShoppingBag } from "lucide-react";

const PRODUCT_COLORS: Record<string, string> = {
  "prod-001": "linear-gradient(135deg, #6d28d9 0%, #db2777 100%)",
  "prod-002": "linear-gradient(135deg, #f59e0b 0%, #fde68a 100%)",
  "prod-003": "linear-gradient(135deg, #92400e 0%, #d97706 100%)",
  "prod-004": "linear-gradient(135deg, #b45309 0%, #fbbf24 100%)",
};
const PRODUCT_EMOJI: Record<string, string> = {
  "prod-001": "👗",
  "prod-002": "🧣",
  "prod-003": "👜",
  "prod-004": "✨",
};

export default function CartPage() {
  const {
    items, addItem, removeItem, updateQty,
    subtotal, tax, shipping, total, discount,
    promoCode, setPromoCode, applyPromo,
    selectedShipping, hints, accessoryTotal,
    bundleAdded, setBundleAdded,
  } = useCart();

  const savedTotal = items.reduce((a, i) => {
    const orig = i.product.originalPrice ?? i.product.price;
    return a + (orig - i.product.price) * i.quantity;
  }, 0) + discount;

  const bundleSuggestions = BUNDLE_ACCESSORIES.filter(
    (p) => !items.find((i) => i.product.id === p.id)
  );

  const handlePromo = () => {
    const ok = applyPromo();
    if (!ok) alert("Invalid promo code. Try AURA10 or FIRST20");
  };

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar />
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "96px 24px 60px",
          display: "grid",
          gridTemplateColumns: "1fr 380px",
          gap: "32px",
          alignItems: "start",
        }}
      >
        {/* LEFT COLUMN */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <AuraOrb size={36} />
            <div>
              <h1 style={{ fontSize: "24px", fontWeight: 800, letterSpacing: "-0.02em" }}>
                Your Cart
              </h1>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", marginTop: "2px" }}>
                Aura is reviewing your items for savings opportunities
              </p>
            </div>
          </div>

          {/* AuraHints */}
          <AuraHints />

          {/* Savings bar */}
          <SavingsBar saved={savedTotal} />

          {/* Cart Items */}
          {items.length === 0 ? (
            <div
              className="glass"
              style={{ padding: "60px", textAlign: "center", color: "rgba(255,255,255,0.4)" }}
            >
              <ShoppingBag size={40} style={{ margin: "0 auto 16px", opacity: 0.3 }} />
              <p style={{ fontSize: "16px" }}>Your cart is empty</p>
              <Link href="/" style={{ textDecoration: "none" }}>
                <button className="btn-primary" style={{ marginTop: "20px" }}>Browse products</button>
              </Link>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {items.map((item) => {
                const saved = item.product.originalPrice
                  ? (item.product.originalPrice - item.product.price) * item.quantity
                  : 0;
                return (
                  <div
                    key={item.product.id}
                    className="glass fade-up"
                    style={{ padding: "20px", display: "flex", gap: "20px", alignItems: "center" }}
                  >
                    {/* Product image placeholder */}
                    <div
                      style={{
                        width: "80px",
                        height: "80px",
                        borderRadius: "14px",
                        background: PRODUCT_COLORS[item.product.id] ?? "#333",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "32px",
                        flexShrink: 0,
                      }}
                    >
                      {PRODUCT_EMOJI[item.product.id]}
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                        <span style={{ fontSize: "15px", fontWeight: 700, color: "rgba(255,255,255,0.92)" }}>
                          {item.product.name}
                        </span>
                        {item.product.tags.includes("new") && (
                          <span className="badge badge-blue">New</span>
                        )}
                        {item.product.tags.includes("trending") && (
                          <span className="badge badge-purple">Trending</span>
                        )}
                      </div>
                      <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.40)", margin: "4px 0" }}>
                        {item.product.brand} · {item.product.category}
                      </p>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ fontSize: "17px", fontWeight: 700, color: "#c4b5fd" }}>
                          ${item.product.price}
                        </span>
                        {item.product.originalPrice && (
                          <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.30)", textDecoration: "line-through" }}>
                            ${item.product.originalPrice}
                          </span>
                        )}
                        {saved > 0 && (
                          <AuraBadge text={`Save $${saved}`} />
                        )}
                      </div>
                    </div>

                    {/* Qty controls */}
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                      <button
                        onClick={() => updateQty(item.product.id, item.quantity - 1)}
                        style={{
                          width: "30px", height: "30px", borderRadius: "8px",
                          background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)",
                          color: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                        }}
                      >
                        <Minus size={12} />
                      </button>
                      <span style={{ width: "28px", textAlign: "center", fontSize: "15px", fontWeight: 600 }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.product.id, item.quantity + 1)}
                        style={{
                          width: "30px", height: "30px", borderRadius: "8px",
                          background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)",
                          color: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                        }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    {/* Total & remove */}
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div style={{ fontSize: "16px", fontWeight: 700, color: "white" }}>
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        style={{
                          marginTop: "6px", background: "transparent", border: "none",
                          color: "rgba(255,255,255,0.25)", cursor: "pointer",
                          display: "flex", alignItems: "center", gap: "4px", fontSize: "11px",
                        }}
                      >
                        <Trash2 size={12} /> Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Bundle Suggestions */}
          {bundleSuggestions.length > 0 && (
            <div
              className="glass-md"
              style={{ padding: "20px" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                <Sparkles size={14} color="#c4b5fd" />
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#c4b5fd" }}>
                  Aura suggests · Complete your look
                </span>
              </div>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {bundleSuggestions.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "12px 14px",
                      borderRadius: "12px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      flex: "1",
                      minWidth: "200px",
                    }}
                  >
                    <div
                      style={{
                        width: "44px", height: "44px", borderRadius: "10px",
                        background: PRODUCT_COLORS[p.id], display: "flex",
                        alignItems: "center", justifyContent: "center",
                        fontSize: "20px", flexShrink: 0,
                      }}
                    >
                      {PRODUCT_EMOJI[p.id]}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: "13px", fontWeight: 600, color: "white" }}>{p.name}</div>
                      <div style={{ fontSize: "12px", color: "#c4b5fd", fontWeight: 700 }}>${p.price}</div>
                    </div>
                    <button
                      onClick={() => addItem(p)}
                      style={{
                        padding: "6px 12px", borderRadius: "8px", fontSize: "12px", fontWeight: 600,
                        background: "rgba(139,92,246,0.2)", border: "1px solid rgba(139,92,246,0.35)",
                        color: "#c4b5fd", cursor: "pointer",
                      }}
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN — Order Summary */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", position: "sticky", top: "84px" }}>
          <div className="glass-strong" style={{ padding: "28px" }}>
            <h2 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "22px", letterSpacing: "-0.01em" }}>
              Order Summary
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
              {[
                { label: "Subtotal", val: `$${subtotal.toFixed(2)}` },
                {
                  label: "Shipping",
                  val: shipping === 0 ? "FREE 🎉" : `$${shipping.toFixed(2)}`,
                  color: shipping === 0 ? "#86efac" : undefined,
                },
                { label: "Tax (NY 8.875%)", val: `$${tax.toFixed(2)}` },
                discount > 0 ? { label: "Promo discount", val: `-$${discount.toFixed(2)}`, color: "#86efac" } : null,
              ]
                .filter(Boolean)
                .map((row) => (
                  <div key={row!.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)" }}>{row!.label}</span>
                    <span style={{ fontSize: "14px", fontWeight: 600, color: row!.color ?? "rgba(255,255,255,0.85)" }}>
                      {row!.val}
                    </span>
                  </div>
                ))}
            </div>

            <div className="divider" />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
              <span style={{ fontSize: "17px", fontWeight: 700 }}>Total</span>
              <span style={{ fontSize: "24px", fontWeight: 800, color: "#c4b5fd" }}>
                ${total.toFixed(2)}
              </span>
            </div>

            {/* Promo code */}
            <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
              <div style={{ position: "relative", flex: 1 }}>
                <Tag size={14} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.3)" }} />
                <input
                  className="aura-input"
                  placeholder="Promo code (AURA10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  style={{ paddingLeft: "34px" }}
                />
              </div>
              <button onClick={handlePromo} className="btn-secondary" style={{ whiteSpace: "nowrap", padding: "10px 16px" }}>
                Apply
              </button>
            </div>

            {/* Aura shipping nudge */}
            {accessoryTotal < 30 && accessoryTotal > 0 && (
              <div
                style={{
                  padding: "12px 14px", borderRadius: "10px", marginBottom: "16px",
                  background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.25)",
                  fontSize: "12px", color: "#c4b5fd", lineHeight: 1.5,
                }}
              >
                <Sparkles size={11} style={{ display: "inline", marginRight: "5px" }} />
                Add ${(30 - accessoryTotal).toFixed(2)} more in accessories for <strong>FREE shipping</strong>
              </div>
            )}

            <Link href="/checkout" style={{ textDecoration: "none", display: "block" }}>
              <button className="btn-primary" style={{ width: "100%", justifyContent: "center", gap: "8px", padding: "16px" }}>
                Proceed to Checkout <ArrowRight size={16} />
              </button>
            </Link>

            <p style={{ textAlign: "center", fontSize: "11px", color: "rgba(255,255,255,0.25)", marginTop: "14px" }}>
              🔒 256-bit SSL · Secured by Aura
            </p>
          </div>

          {/* Free shipping bar */}
          {shipping > 0 && (
            <div className="glass" style={{ padding: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>Free shipping progress</span>
                <span style={{ fontSize: "12px", fontWeight: 600, color: "#c4b5fd" }}>
                  ${accessoryTotal.toFixed(2)} / $30
                </span>
              </div>
              <div className="progress-bar-track">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${Math.min((accessoryTotal / 30) * 100, 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
