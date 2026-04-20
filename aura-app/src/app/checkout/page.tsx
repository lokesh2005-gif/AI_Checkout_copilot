"use client";
import { useCart } from "@/lib/CartContext";
import { SHIPPING_OPTIONS, PAYMENT_METHODS, USER_PROFILE } from "@/lib/data";
import Navbar from "@/app/components/Navbar";
import AuraHints, { AuraOrb, AuraWhisper } from "@/app/components/AuraHints";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MapPin, CreditCard, Truck, Sparkles, ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";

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

export default function CheckoutPage() {
  const {
    items, subtotal, tax, shipping, total, discount,
    selectedShipping, setSelectedShipping,
    selectedPayment, setSelectedPayment,
  } = useCart();
  const router = useRouter();

  const handlePlaceOrder = () => {
    router.push("/confirmation");
  };

  const SectionHeader = ({ icon, title }: { icon: React.ReactNode; title: string }) => (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
      <div
        style={{
          width: "34px", height: "34px", borderRadius: "10px",
          background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        {icon}
      </div>
      <h2 style={{ fontSize: "16px", fontWeight: 700, letterSpacing: "-0.01em" }}>{title}</h2>
    </div>
  );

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
        {/* LEFT */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <AuraOrb size={36} />
            <div>
              <h1 style={{ fontSize: "24px", fontWeight: 800, letterSpacing: "-0.02em" }}>Checkout</h1>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", marginTop: "2px" }}>
                Aura has pre-filled your preferences
              </p>
            </div>
          </div>

          {/* AuraHints */}
          <AuraHints />

          {/* Delivery Address */}
          <div className="glass" style={{ padding: "24px" }}>
            <SectionHeader icon={<MapPin size={16} color="#c4b5fd" />} title="Delivery Address" />
            <div
              style={{
                padding: "16px", borderRadius: "12px",
                background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.20)",
                display: "flex", gap: "14px", alignItems: "flex-start",
              }}
            >
              <CheckCircle2 size={16} color="#8b5cf6" style={{ marginTop: "2px", flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "white", marginBottom: "4px" }}>
                  <AuraWhisper text="Auto-filled by Aura">
                    {USER_PROFILE.name}
                  </AuraWhisper>
                </div>
                <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>
                  {USER_PROFILE.email}<br />
                  {USER_PROFILE.address}
                </div>
              </div>
              <button className="btn-ghost" style={{ fontSize: "12px", padding: "4px 10px" }}>Edit</button>
            </div>
          </div>

          {/* Shipping */}
          <div className="glass" style={{ padding: "24px" }}>
            <SectionHeader icon={<Truck size={16} color="#c4b5fd" />} title="Shipping Method" />
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {SHIPPING_OPTIONS.map((opt) => {
                const selected = selectedShipping === opt.id;
                return (
                  <label
                    key={opt.id}
                    onClick={() => setSelectedShipping(opt.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "16px",
                      borderRadius: "12px",
                      background: selected ? "rgba(139,92,246,0.08)" : "rgba(255,255,255,0.03)",
                      border: `1px solid ${selected ? "rgba(139,92,246,0.45)" : "rgba(255,255,255,0.08)"}`,
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      boxShadow: selected ? "0 0 0 1px rgba(139,92,246,0.20)" : "none",
                    }}
                  >
                    {/* Radio dot */}
                    <div
                      style={{
                        width: "18px", height: "18px", borderRadius: "50%",
                        border: `2px solid ${selected ? "#8b5cf6" : "rgba(255,255,255,0.2)"}`,
                        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                      }}
                    >
                      {selected && (
                        <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#8b5cf6" }} />
                      )}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ fontSize: "14px", fontWeight: 600, color: selected ? "#c4b5fd" : "rgba(255,255,255,0.80)" }}>
                          {opt.label}
                        </span>
                        {opt.id === USER_PROFILE.preferredShipping && (
                          <span style={{ fontSize: "10px", fontWeight: 600, color: "#86efac", background: "rgba(34,197,94,0.12)", padding: "1px 7px", borderRadius: "100px" }}>
                            Preferred
                          </span>
                        )}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "3px" }}>
                        <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.40)" }}>{opt.detail}</span>
                        {opt.aiLabel && (
                          <span style={{ fontSize: "11px", color: "#a78bfa", display: "flex", alignItems: "center", gap: "3px" }}>
                            <Sparkles size={9} /> {opt.aiLabel}
                          </span>
                        )}
                      </div>
                    </div>
                    <span style={{ fontSize: "15px", fontWeight: 700, color: "white" }}>
                      {opt.price === 0 ? "FREE" : `$${opt.price}`}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Payment */}
          <div className="glass" style={{ padding: "24px" }}>
            <SectionHeader icon={<CreditCard size={16} color="#c4b5fd" />} title="Payment Method" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              {PAYMENT_METHODS.map((pm) => {
                const selected = selectedPayment === pm.id;
                return (
                  <label
                    key={pm.id}
                    onClick={() => setSelectedPayment(pm.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "14px 16px",
                      borderRadius: "12px",
                      background: selected ? "rgba(139,92,246,0.08)" : "rgba(255,255,255,0.03)",
                      border: `1px solid ${selected ? "rgba(139,92,246,0.45)" : "rgba(255,255,255,0.08)"}`,
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <span style={{ fontSize: "20px" }}>{pm.icon}</span>
                    <span style={{ fontSize: "13px", fontWeight: selected ? 600 : 400, color: selected ? "#c4b5fd" : "rgba(255,255,255,0.65)" }}>
                      {pm.label}
                    </span>
                    {pm.id === USER_PROFILE.preferredPayment && (
                      <CheckCircle2 size={13} color="#8b5cf6" style={{ marginLeft: "auto" }} />
                    )}
                  </label>
                );
              })}
            </div>
          </div>

          {/* Back link */}
          <Link href="/cart" style={{ textDecoration: "none" }}>
            <button className="btn-ghost" style={{ color: "rgba(255,255,255,0.4)", gap: "6px" }}>
              ← Back to cart
            </button>
          </Link>
        </div>

        {/* RIGHT — Summary */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", position: "sticky", top: "84px" }}>
          <div className="glass-strong" style={{ padding: "28px" }}>
            <h2 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "20px" }}>Order Summary</h2>

            {/* Mini item list */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
              {items.map((item) => (
                <div key={item.product.id} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div
                    style={{
                      width: "40px", height: "40px", borderRadius: "10px",
                      background: PRODUCT_COLORS[item.product.id],
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "18px", flexShrink: 0, position: "relative",
                    }}
                  >
                    {PRODUCT_EMOJI[item.product.id]}
                    {item.quantity > 1 && (
                      <span
                        style={{
                          position: "absolute", top: "-5px", right: "-5px",
                          width: "16px", height: "16px", borderRadius: "50%",
                          background: "#7c3aed", fontSize: "9px", fontWeight: 700,
                          color: "white", display: "flex", alignItems: "center", justifyContent: "center",
                        }}
                      >
                        {item.quantity}
                      </span>
                    )}
                  </div>
                  <span style={{ flex: 1, fontSize: "13px", color: "rgba(255,255,255,0.75)" }}>{item.product.name}</span>
                  <span style={{ fontSize: "13px", fontWeight: 600 }}>${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="divider" />

            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
              {[
                { label: "Subtotal", val: `$${subtotal.toFixed(2)}` },
                { label: "Shipping", val: shipping === 0 ? "FREE 🎉" : `$${shipping.toFixed(2)}`, color: shipping === 0 ? "#86efac" : undefined },
                { label: "Tax", val: `$${tax.toFixed(2)}` },
                discount > 0 ? { label: "Promo", val: `-$${discount.toFixed(2)}`, color: "#86efac" } : null,
              ].filter(Boolean).map((r) => (
                <div key={r!.label} style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.50)" }}>{r!.label}</span>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: r!.color ?? "rgba(255,255,255,0.80)" }}>{r!.val}</span>
                </div>
              ))}
            </div>

            <div className="divider" />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" }}>
              <span style={{ fontSize: "16px", fontWeight: 700 }}>Total</span>
              <span style={{ fontSize: "26px", fontWeight: 800, color: "#c4b5fd" }}>${total.toFixed(2)}</span>
            </div>

            <button
              onClick={handlePlaceOrder}
              className="btn-primary"
              style={{ width: "100%", justifyContent: "center", gap: "8px", padding: "18px", fontSize: "16px" }}
            >
              Place Order <ArrowRight size={16} />
            </button>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", marginTop: "14px" }}>
              <Sparkles size={11} color="#a78bfa" />
              <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.30)" }}>
                Protected by Aura AI · 256-bit SSL
              </span>
            </div>
          </div>

          {/* Aura confidence badge */}
          <div
            className="glass"
            style={{
              padding: "14px 18px", display: "flex", alignItems: "center", gap: "12px",
            }}
          >
            <div className="aura-pulse" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px #22c55e", flexShrink: 0 }} />
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.55)", lineHeight: 1.5 }}>
              Aura verified this order has <strong style={{ color: "#86efac" }}>no hidden fees</strong> — what you see is what you pay.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
