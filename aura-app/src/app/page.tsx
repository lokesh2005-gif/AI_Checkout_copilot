"use client";
import Link from "next/link";
import { Sparkles, Zap, ShieldCheck, TrendingDown, ArrowRight, ShoppingBag } from "lucide-react";
import Navbar from "./components/Navbar";
import { useCart } from "@/lib/CartContext";

const features = [
  {
    icon: <Sparkles size={20} color="#c4b5fd" />,
    color: "rgba(139,92,246,0.12)",
    border: "rgba(139,92,246,0.25)",
    title: "Smart Hints",
    desc: "Aura whispers personalized tips — bundle savings, promo codes, and cost breakdowns — before you even think to ask.",
  },
  {
    icon: <TrendingDown size={20} color="#86efac" />,
    color: "rgba(34,197,94,0.10)",
    border: "rgba(34,197,94,0.25)",
    title: "Invisible Savings",
    desc: "Detects free-shipping thresholds, auto-applies discounts, and surfaces bundle opportunities in real time.",
  },
  {
    icon: <ShieldCheck size={20} color="#93c5fd" />,
    color: "rgba(59,130,246,0.10)",
    border: "rgba(59,130,246,0.25)",
    title: "Zero Surprise Costs",
    desc: "Tax, duties, and fees shown upfront — so the total you see is exactly what you pay.",
  },
  {
    icon: <Zap size={20} color="#fcd34d" />,
    color: "rgba(245,158,11,0.10)",
    border: "rgba(245,158,11,0.25)",
    title: "One-Tap Checkout",
    desc: "Pre-filled address, preferred payment, and optimal shipping — checkout in under 10 seconds.",
  },
];

export default function Home() {
  const { items, total } = useCart();
  const totalItems = items.reduce((a, i) => a + i.quantity, 0);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      {/* Hero */}
      <section
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "120px 24px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow orbs */}
        <div
          style={{
            position: "absolute",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(37,99,235,0.10) 0%, transparent 70%)",
            bottom: "10%",
            right: "15%",
            pointerEvents: "none",
          }}
        />

        {/* AI badge */}
        <div
          className="fade-up"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "6px 14px",
            borderRadius: "100px",
            background: "rgba(139,92,246,0.12)",
            border: "1px solid rgba(139,92,246,0.30)",
            marginBottom: "24px",
            fontSize: "12px",
            fontWeight: 600,
            color: "#c4b5fd",
            letterSpacing: "0.05em",
          }}
        >
          <Sparkles size={11} />
          AI-POWERED CHECKOUT COPILOT
        </div>

        {/* Headline */}
        <h1
          className="fade-up"
          style={{
            fontSize: "clamp(40px, 7vw, 80px)",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            maxWidth: "800px",
            marginBottom: "20px",
            animationDelay: "80ms",
          }}
        >
          <span style={{ color: "rgba(255,255,255,0.95)" }}>Checkout that</span>
          <br />
          <span
            className="text-gradient"
            style={{ fontStyle: "italic" }}
          >
            thinks ahead.
          </span>
        </h1>

        <p
          className="fade-up"
          style={{
            fontSize: "18px",
            color: "rgba(255,255,255,0.55)",
            maxWidth: "520px",
            lineHeight: 1.7,
            marginBottom: "44px",
            animationDelay: "140ms",
          }}
        >
          Aura is the invisible AI layer that prevents checkout friction before it happens —
          transparent costs, smart bundles, and proactive guidance.
        </p>

        {/* CTAs */}
        <div
          className="fade-up"
          style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center", animationDelay: "200ms" }}
        >
          <Link href="/cart" style={{ textDecoration: "none" }}>
            <button className="btn-primary" style={{ gap: "8px", fontSize: "15px" }}>
              <ShoppingBag size={16} />
              View My Cart
              {totalItems > 0 && (
                <span
                  style={{
                    padding: "1px 7px",
                    borderRadius: "100px",
                    background: "rgba(255,255,255,0.2)",
                    fontSize: "12px",
                    fontWeight: 700,
                  }}
                >
                  {totalItems}
                </span>
              )}
            </button>
          </Link>
          <Link href="/cart" style={{ textDecoration: "none" }}>
            <button className="btn-secondary" style={{ gap: "6px" }}>
              See Aura in action <ArrowRight size={14} />
            </button>
          </Link>
        </div>

        {/* Mini cart summary preview */}
        {totalItems > 0 && (
          <div
            className="fade-up glass"
            style={{
              marginTop: "56px",
              padding: "16px 24px",
              display: "inline-flex",
              alignItems: "center",
              gap: "16px",
              animationDelay: "280ms",
            }}
          >
            <div className="aura-pulse" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#8b5cf6", boxShadow: "0 0 8px #8b5cf6" }} />
            <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)" }}>
              Aura is watching your cart ·{" "}
              <strong style={{ color: "white" }}>{totalItems} item{totalItems > 1 ? "s" : ""}</strong>
              {" "}· Total{" "}
              <strong style={{ color: "#c4b5fd" }}>${total.toFixed(2)}</strong>
            </span>
            <Link href="/cart" style={{ textDecoration: "none" }}>
              <span style={{ fontSize: "12px", color: "#a78bfa", fontWeight: 600 }}>Go to cart →</span>
            </Link>
          </div>
        )}
      </section>

      {/* Features grid */}
      <section style={{ padding: "0 24px 100px", maxWidth: "1100px", margin: "0 auto", width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: "12px" }}>
            What makes Aura different
          </p>
          <h2 style={{ fontSize: "32px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Invisible intelligence.{" "}
            <span className="text-gradient">Effortless checkout.</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px",
          }}
        >
          {features.map((f, i) => (
            <div
              key={f.title}
              className="fade-up"
              style={{
                padding: "28px 24px",
                borderRadius: "18px",
                background: f.color,
                border: `1px solid ${f.border}`,
                animationDelay: `${i * 80}ms`,
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "12px",
                  background: f.color,
                  border: `1px solid ${f.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "16px",
                }}
              >
                {f.icon}
              </div>
              <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "8px", color: "rgba(255,255,255,0.92)" }}>
                {f.title}
              </h3>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.50)", lineHeight: 1.65 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
