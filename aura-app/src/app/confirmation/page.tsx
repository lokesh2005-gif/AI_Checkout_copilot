"use client";
import { useCart } from "@/lib/CartContext";
import Navbar from "@/app/components/Navbar";
import { AuraOrb } from "@/app/components/AuraHints";
import Link from "next/link";
import { CheckCircle2, Sparkles, Package, MapPin, Clock } from "lucide-react";
import { useEffect, useState } from "react";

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

const AURA_INSIGHTS = [
  { icon: "💰", text: "Aura found the best shipping rate for your location" },
  { icon: "🎯", text: "Your promo code saved you on this order" },
  { icon: "📦", text: "Bundle discount automatically applied at checkout" },
  { icon: "⚡", text: "Zero hidden fees detected — fully transparent order" },
];

export default function ConfirmationPage() {
  const { items, subtotal, tax, shipping, total, discount, clearCart, selectedShipping } = useCart();
  const [animate, setAnimate] = useState(false);
  const [orderNum] = useState(() => `AUR-${Math.floor(100000 + Math.random() * 900000)}`);

  const totalSaved = items.reduce((a, i) => {
    const orig = i.product.originalPrice ?? i.product.price;
    return a + (orig - i.product.price) * i.quantity;
  }, 0) + discount;

  const shippingLabel = selectedShipping === "express" ? "1–2 business days"
    : selectedShipping === "overnight" ? "Next business day"
    : "3–5 business days";

  useEffect(() => {
    setTimeout(() => setAnimate(true), 100);
  }, []);

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar />
      <div
        style={{
          maxWidth: "680px",
          margin: "0 auto",
          padding: "96px 24px 80px",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* Success animation */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
            transform: animate ? "translateY(0)" : "translateY(20px)",
            opacity: animate ? 1 : 0,
          }}
        >
          <div style={{ position: "relative" }}>
            <AuraOrb size={80} />
            <div
              style={{
                position: "absolute",
                bottom: "-4px",
                right: "-4px",
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                background: "linear-gradient(135deg,#22c55e,#16a34a)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px solid #050508",
              }}
            >
              <CheckCircle2 size={16} color="white" />
            </div>
          </div>

          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "4px 14px",
                borderRadius: "100px",
                background: "rgba(34,197,94,0.12)",
                border: "1px solid rgba(34,197,94,0.25)",
                fontSize: "11px",
                fontWeight: 700,
                color: "#86efac",
                letterSpacing: "0.08em",
                marginBottom: "14px",
              }}
            >
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e" }} />
              ORDER CONFIRMED
            </div>
            <h1 style={{ fontSize: "36px", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "10px" }}>
              You&apos;re all set,{" "}
              <span className="text-gradient">Sarah!</span>
            </h1>
            <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.50)", lineHeight: 1.7 }}>
              Order <strong style={{ color: "#c4b5fd" }}>{orderNum}</strong> has been placed.
              <br />
              Aura handled everything — no surprises, no friction.
            </p>
          </div>
        </div>

        {/* Savings spotlight */}
        {totalSaved > 0 && (
          <div
            className="glass-md fade-up"
            style={{
              width: "100%",
              padding: "24px",
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <div
              style={{
                width: "56px", height: "56px", borderRadius: "16px",
                background: "linear-gradient(135deg,rgba(34,197,94,0.2),rgba(34,197,94,0.05))",
                border: "1px solid rgba(34,197,94,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "24px", flexShrink: 0,
              }}
            >
              🎉
            </div>
            <div style={{ textAlign: "left" }}>
              <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.40)", marginBottom: "4px", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                Total saved with Aura
              </p>
              <p style={{ fontSize: "28px", fontWeight: 800, color: "#86efac", letterSpacing: "-0.02em" }}>
                ${totalSaved.toFixed(2)}
              </p>
            </div>
            <div style={{ marginLeft: "auto" }}>
              <Sparkles size={20} color="#86efac" className="float" />
            </div>
          </div>
        )}

        {/* Order details */}
        <div className="glass fade-up" style={{ width: "100%", padding: "24px" }}>
          <h2 style={{ fontSize: "14px", fontWeight: 700, marginBottom: "18px", textAlign: "left", color: "rgba(255,255,255,0.70)" }}>
            Order Details
          </h2>

          {/* Items */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
            {items.map((item) => (
              <div key={item.product.id} style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div
                  style={{
                    width: "50px", height: "50px", borderRadius: "12px",
                    background: PRODUCT_COLORS[item.product.id],
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "22px", flexShrink: 0,
                  }}
                >
                  {PRODUCT_EMOJI[item.product.id]}
                </div>
                <div style={{ flex: 1, textAlign: "left" }}>
                  <div style={{ fontSize: "14px", fontWeight: 600 }}>{item.product.name}</div>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.40)" }}>Qty: {item.quantity}</div>
                </div>
                <div style={{ fontSize: "14px", fontWeight: 700 }}>${(item.product.price * item.quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>

          <div className="divider" />

          {/* Cost breakdown */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "16px" }}>
            {[
              { label: "Subtotal", val: `$${subtotal.toFixed(2)}` },
              { label: "Shipping", val: shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`, color: shipping === 0 ? "#86efac" : undefined },
              { label: "Tax", val: `$${tax.toFixed(2)}` },
              discount > 0 ? { label: "Promo savings", val: `-$${discount.toFixed(2)}`, color: "#86efac" } : null,
            ].filter(Boolean).map((r) => (
              <div key={r!.label} style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", textAlign: "left" }}>{r!.label}</span>
                <span style={{ fontSize: "13px", fontWeight: 600, color: r!.color ?? "rgba(255,255,255,0.75)" }}>{r!.val}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 0 0" }}>
            <span style={{ fontSize: "16px", fontWeight: 700 }}>Total charged</span>
            <span style={{ fontSize: "22px", fontWeight: 800, color: "#c4b5fd" }}>${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Delivery info */}
        <div className="glass fade-up" style={{ width: "100%", padding: "20px", display: "flex", gap: "20px" }}>
          <div style={{ display: "flex", flex: 1, flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Package size={16} color="#c4b5fd" />
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>Estimated Delivery</div>
                <div style={{ fontSize: "14px", fontWeight: 600, marginTop: "2px" }}>{shippingLabel}</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <MapPin size={16} color="#c4b5fd" />
              <div style={{ textAlign: "left" }}>
                <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>Shipping to</div>
                <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.70)", marginTop: "2px" }}>42 Maple Street, Brooklyn, NY 11201</div>
              </div>
            </div>
          </div>
        </div>

        {/* Aura insights */}
        <div className="glass fade-up" style={{ width: "100%", padding: "24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <Sparkles size={14} color="#c4b5fd" />
            <span style={{ fontSize: "13px", fontWeight: 700, color: "#c4b5fd" }}>What Aura did for you</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {AURA_INSIGHTS.slice(0, totalSaved > 0 ? 4 : 2).map((ins, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "13px", color: "rgba(255,255,255,0.60)" }}>
                <span style={{ fontSize: "16px" }}>{ins.icon}</span>
                {ins.text}
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
          <Link href="/" onClick={clearCart} style={{ textDecoration: "none" }}>
            <button className="btn-primary" style={{ gap: "8px" }}>
              <Sparkles size={14} />
              Shop More with Aura
            </button>
          </Link>
          <Link href="/" style={{ textDecoration: "none" }}>
            <button className="btn-secondary">
              Back to Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
