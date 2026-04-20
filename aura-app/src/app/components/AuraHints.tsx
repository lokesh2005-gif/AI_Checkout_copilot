"use client";
import { useCart } from "@/lib/CartContext";
import { useEffect } from "react";
import { Sparkles, X, Zap, Gift, Info, TrendingDown } from "lucide-react";

export default function AuraHints() {
  const { hints, dismissHint, items, accessoryTotal, addHint } = useCart();

  // Trigger smart hints based on cart state
  useEffect(() => {
    const hasAccessory = items.some((i) => i.product.category === "Accessories");
    const mainItemTotal = items
      .filter((i) => i.product.category !== "Accessories")
      .reduce((a, i) => a + i.product.price * i.quantity, 0);

    if (mainItemTotal >= 200 && !hasAccessory) {
      addHint({
        id: "bundle-hint",
        type: "magic",
        message:
          "Hey Sarah! Add any $15+ accessory and your $20 shipping becomes free. You'll save more than the accessory costs! 🪄",
        actionLabel: "Show me accessories",
      });
    }

    if (accessoryTotal >= 30) {
      addHint({
        id: "free-shipping-earned",
        type: "savings",
        message: "🎉 Free shipping unlocked! Your accessory bundle qualified you for $0 shipping.",
      });
    }
  }, [items, accessoryTotal, addHint]);

  if (hints.length === 0) return null;

  const iconMap = {
    info: <Info size={14} color="#93c5fd" />,
    savings: <TrendingDown size={14} color="#86efac" />,
    warning: <Zap size={14} color="#fcd34d" />,
    magic: <Sparkles size={14} color="#c4b5fd" />,
  };

  const colorMap = {
    info: { bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.25)", dot: "#3b82f6" },
    savings: { bg: "rgba(34,197,94,0.08)", border: "rgba(34,197,94,0.25)", dot: "#22c55e" },
    warning: { bg: "rgba(245,158,11,0.08)", border: "rgba(245,158,11,0.25)", dot: "#f59e0b" },
    magic: { bg: "rgba(139,92,246,0.10)", border: "rgba(139,92,246,0.35)", dot: "#8b5cf6" },
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {hints.map((hint, idx) => {
        const colors = colorMap[hint.type];
        return (
          <div
            key={hint.id}
            className="whisper-in"
            style={{
              animationDelay: `${idx * 80}ms`,
              padding: "14px 16px",
              borderRadius: "14px",
              background: colors.bg,
              border: `1px solid ${colors.border}`,
              display: "flex",
              gap: "12px",
              alignItems: "flex-start",
              position: "relative",
            }}
          >
            {/* Pulse dot */}
            <div
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: colors.dot,
                marginTop: "4px",
                flexShrink: 0,
                boxShadow: `0 0 8px ${colors.dot}`,
              }}
              className="aura-pulse"
            />
            {/* Icon */}
            <div style={{ flexShrink: 0, marginTop: "1px" }}>{iconMap[hint.type]}</div>

            <div style={{ flex: 1 }}>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.85)", lineHeight: 1.5, margin: 0 }}>
                {hint.message}
              </p>
              {hint.actionLabel && (
                <button
                  onClick={hint.onAction}
                  style={{
                    marginTop: "8px",
                    padding: "5px 12px",
                    borderRadius: "8px",
                    background: colors.dot,
                    color: "white",
                    fontSize: "12px",
                    fontWeight: 600,
                    border: "none",
                    cursor: "pointer",
                    opacity: 0.9,
                  }}
                >
                  {hint.actionLabel}
                </button>
              )}
            </div>

            <button
              onClick={() => dismissHint(hint.id)}
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                color: "rgba(255,255,255,0.3)",
                padding: "2px",
                flexShrink: 0,
              }}
            >
              <X size={13} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function AuraOrb({ size = 40 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "linear-gradient(135deg, #7c3aed, #2563eb, #06b6d4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 0 20px rgba(124,58,237,0.6), 0 0 40px rgba(37,99,235,0.3)",
        flexShrink: 0,
      }}
      className="aura-pulse"
    >
      <Sparkles size={size * 0.4} color="white" />
    </div>
  );
}

export function AuraWhisper({ text, children }: { text: string; children?: React.ReactNode }) {
  return (
    <div style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
      {children}
      <span
        style={{
          marginLeft: "8px",
          fontSize: "11px",
          color: "#a78bfa",
          display: "flex",
          alignItems: "center",
          gap: "4px",
          fontWeight: 500,
        }}
        className="whisper-in"
      >
        <Sparkles size={10} />
        {text}
      </span>
    </div>
  );
}

export function AuraBadge({ text }: { text: string }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "4px",
        padding: "3px 9px",
        borderRadius: "100px",
        fontSize: "11px",
        fontWeight: 600,
        background: "rgba(139,92,246,0.12)",
        color: "#c4b5fd",
        border: "1px solid rgba(139,92,246,0.25)",
      }}
    >
      <Sparkles size={9} />
      {text}
    </span>
  );
}

export function SavingsBar({ saved }: { saved: number }) {
  if (saved <= 0) return null;
  return (
    <div
      style={{
        padding: "10px 14px",
        borderRadius: "10px",
        background: "rgba(34,197,94,0.08)",
        border: "1px solid rgba(34,197,94,0.2)",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        fontSize: "13px",
        color: "#86efac",
        fontWeight: 500,
      }}
    >
      <Gift size={14} color="#86efac" />
      Aura saved you <strong>${saved} today</strong>
    </div>
  );
}
