"use client";
import Link from "next/link";
import { useCart } from "@/lib/CartContext";
import { ShoppingBag, Sparkles, Zap } from "lucide-react";

export default function Navbar() {
  const { items } = useCart();
  const totalItems = items.reduce((a, i) => a + i.quantity, 0);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 24px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(5,5,8,0.8)",
        backdropFilter: "blur(24px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Logo */}
      <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "8px" }}>
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #7c3aed, #2563eb)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 16px rgba(124,58,237,0.5)",
          }}
        >
          <Sparkles size={16} color="white" />
        </div>
        <span style={{ fontWeight: 700, fontSize: "18px", letterSpacing: "-0.02em", color: "white" }}>
          aura
        </span>
        <span
          style={{
            fontSize: "10px",
            fontWeight: 600,
            padding: "2px 7px",
            borderRadius: "100px",
            background: "rgba(139,92,246,0.15)",
            color: "#c4b5fd",
            border: "1px solid rgba(139,92,246,0.3)",
            letterSpacing: "0.05em",
          }}
        >
          AI
        </span>
      </Link>

      {/* Center: steps hint */}
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        {["Cart", "Checkout", "Confirm"].map((step, i) => (
          <div key={step} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span
              style={{
                fontSize: "12px",
                color: i === 0 ? "#c4b5fd" : "rgba(255,255,255,0.3)",
                fontWeight: i === 0 ? 600 : 400,
              }}
            >
              {step}
            </span>
            {i < 2 && (
              <span style={{ color: "rgba(255,255,255,0.15)", fontSize: "12px" }}>›</span>
            )}
          </div>
        ))}
      </div>

      {/* Right: cart + AI badge */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            padding: "5px 10px",
            borderRadius: "100px",
            background: "rgba(34,197,94,0.10)",
            border: "1px solid rgba(34,197,94,0.2)",
          }}
        >
          <Zap size={11} color="#86efac" fill="#86efac" />
          <span style={{ fontSize: "11px", color: "#86efac", fontWeight: 600 }}>Aura Active</span>
        </div>

        <Link href="/cart" style={{ textDecoration: "none", position: "relative" }}>
          <button
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              position: "relative",
            }}
          >
            <ShoppingBag size={18} color="rgba(255,255,255,0.8)" />
            {totalItems > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-6px",
                  right: "-6px",
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,#7c3aed,#2563eb)",
                  color: "white",
                  fontSize: "10px",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 8px rgba(124,58,237,0.6)",
                }}
              >
                {totalItems}
              </span>
            )}
          </button>
        </Link>
      </div>
    </nav>
  );
}
