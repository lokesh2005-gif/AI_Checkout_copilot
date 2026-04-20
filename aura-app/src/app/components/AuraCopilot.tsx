"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { useCart } from "@/lib/CartContext";
import { Sparkles, X, Send, ChevronDown, Bot, Zap } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const QUICK_PROMPTS = [
  { label: "💰 How can I save more?", msg: "How can I save the most money on my order?" },
  { label: "🚚 Best shipping for me?", msg: "Which shipping option should I pick?" },
  { label: "🎟️ Any promo codes?", msg: "Do you have any promo codes I can use?" },
  { label: "📦 What's in my cart?", msg: "What items are currently in my cart?" },
];

function TypingDots() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "4px", padding: "4px 0" }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "#a78bfa",
            animation: "typing-bounce 1.2s ease-in-out infinite",
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
}

function MessageBubble({ msg, isNew }: { msg: Message; isNew?: boolean }) {
  const isUser = msg.role === "user";
  return (
    <div
      style={{
        display: "flex",
        flexDirection: isUser ? "row-reverse" : "row",
        alignItems: "flex-end",
        gap: "8px",
        animation: isNew ? "slide-up-msg 0.25s ease-out" : "none",
      }}
    >
      {!isUser && (
        <div
          style={{
            width: "24px",
            height: "24px",
            borderRadius: "8px",
            background: "linear-gradient(135deg, #7c3aed, #2563eb)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            boxShadow: "0 0 10px rgba(124,58,237,0.4)",
          }}
        >
          <Sparkles size={12} color="white" />
        </div>
      )}
      <div
        style={{
          maxWidth: "80%",
          padding: "10px 14px",
          borderRadius: isUser ? "14px 14px 4px 14px" : "4px 14px 14px 14px",
          background: isUser
            ? "linear-gradient(135deg,#7c3aed,#4f46e5)"
            : "rgba(255,255,255,0.07)",
          border: isUser ? "none" : "1px solid rgba(255,255,255,0.10)",
          fontSize: "13px",
          lineHeight: 1.6,
          color: isUser ? "white" : "rgba(255,255,255,0.88)",
          boxShadow: isUser
            ? "0 4px 16px rgba(124,58,237,0.30)"
            : "0 2px 8px rgba(0,0,0,0.2)",
        }}
        dangerouslySetInnerHTML={{
          __html: msg.content
            .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
            .replace(/\n/g, "<br />"),
        }}
      />
    </div>
  );
}

export default function AuraCopilot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { items, subtotal, tax, shipping, total, discount, selectedShipping, selectedPayment } = useCart();

  const cartContext = {
    items: items.map((i) => ({
      name: i.product.name,
      price: i.product.price,
      quantity: i.quantity,
      category: i.product.category,
    })),
    subtotal,
    tax,
    shipping,
    total,
    discount,
    selectedShipping,
    selectedPayment,
    totalItems: items.reduce((a, i) => a + i.quantity, 0),
  };

  const scrollBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (open && !hasGreeted) {
      setHasGreeted(true);
      setMessages([
        {
          role: "assistant",
          content: `Hey Sarah! 👋 I'm **Aura**, your AI checkout copilot. I can see your cart has ${cartContext.totalItems} item${cartContext.totalItems !== 1 ? "s" : ""} — total **$${total.toFixed(2)}**.\n\nHow can I help you today?`,
        },
      ]);
    }
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  useEffect(() => {
    scrollBottom();
  }, [messages, loading]);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })),
          cartContext,
        }),
      });
      const data = await res.json();
      if (data.demoMode) setDemoMode(true);
      setMessages((prev) => [...prev, { role: "assistant", content: data.message }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Oops — couldn't reach Aura right now. Try again in a moment!" },
      ]);
    } finally {
      setLoading(false);
    }
  }, [messages, loading, cartContext]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <>
      {/* Keyframe injections */}
      <style>{`
        @keyframes typing-bounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-5px); opacity: 1; }
        }
        @keyframes slide-up-msg {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes copilot-pop {
          from { opacity: 0; transform: scale(0.92) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(1.6); opacity: 0; }
        }
      `}</style>

      {/* Floating trigger button */}
      <div
        style={{
          position: "fixed",
          bottom: "28px",
          right: "28px",
          zIndex: 999,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: "12px",
        }}
      >
        {/* Chat panel */}
        {open && (
          <div
            style={{
              width: "360px",
              height: "520px",
              borderRadius: "20px",
              background: "rgba(8, 5, 20, 0.97)",
              backdropFilter: "blur(40px)",
              border: "1px solid rgba(139,92,246,0.30)",
              boxShadow: "0 24px 80px rgba(0,0,0,0.6), 0 0 40px rgba(124,58,237,0.15)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              animation: "copilot-pop 0.25s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: "16px 18px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
                background: "linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(37,99,235,0.08) 100%)",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "11px",
                  background: "linear-gradient(135deg, #7c3aed, #2563eb)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 16px rgba(124,58,237,0.5)",
                  flexShrink: 0,
                }}
              >
                <Sparkles size={17} color="white" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "white" }}>Aura Copilot</div>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e" }} />
                  <span style={{ fontSize: "11px", color: "#86efac", fontWeight: 500 }}>
                    {demoMode ? "Demo mode" : "AI active"}
                  </span>
                </div>
              </div>
              {demoMode && (
                <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.3)", marginRight: "4px" }}>
                  Add OPENAI_API_KEY for full AI
                </span>
              )}
              <button
                onClick={() => setOpen(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "rgba(255,255,255,0.4)",
                  cursor: "pointer",
                  padding: "4px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <ChevronDown size={18} />
              </button>
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                scrollbarWidth: "thin",
                scrollbarColor: "rgba(139,92,246,0.3) transparent",
              }}
            >
              {messages.map((msg, i) => (
                <MessageBubble key={i} msg={msg} isNew={i === messages.length - 1} />
              ))}

              {/* Typing indicator */}
              {loading && (
                <div style={{ display: "flex", alignItems: "flex-end", gap: "8px" }}>
                  <div
                    style={{
                      width: "24px",
                      height: "24px",
                      borderRadius: "8px",
                      background: "linear-gradient(135deg, #7c3aed, #2563eb)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Sparkles size={12} color="white" />
                  </div>
                  <div
                    style={{
                      padding: "10px 14px",
                      borderRadius: "4px 14px 14px 14px",
                      background: "rgba(255,255,255,0.07)",
                      border: "1px solid rgba(255,255,255,0.10)",
                    }}
                  >
                    <TypingDots />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick prompts (show when no user messages yet) */}
            {messages.filter((m) => m.role === "user").length === 0 && !loading && (
              <div
                style={{
                  padding: "0 16px 12px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.30)", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "2px" }}>
                  Quick questions
                </span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {QUICK_PROMPTS.map((qp) => (
                    <button
                      key={qp.msg}
                      onClick={() => sendMessage(qp.msg)}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "20px",
                        background: "rgba(139,92,246,0.10)",
                        border: "1px solid rgba(139,92,246,0.25)",
                        color: "#c4b5fd",
                        fontSize: "11px",
                        fontWeight: 500,
                        cursor: "pointer",
                        transition: "all 0.15s ease",
                        fontFamily: "inherit",
                      }}
                      onMouseEnter={(e) => {
                        (e.target as HTMLButtonElement).style.background = "rgba(139,92,246,0.20)";
                      }}
                      onMouseLeave={(e) => {
                        (e.target as HTMLButtonElement).style.background = "rgba(139,92,246,0.10)";
                      }}
                    >
                      {qp.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div
              style={{
                padding: "12px 16px",
                borderTop: "1px solid rgba(255,255,255,0.07)",
                display: "flex",
                gap: "10px",
                alignItems: "center",
                flexShrink: 0,
                background: "rgba(255,255,255,0.02)",
              }}
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask Aura anything..."
                disabled={loading}
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.10)",
                  borderRadius: "10px",
                  padding: "10px 14px",
                  fontSize: "13px",
                  color: "white",
                  outline: "none",
                  fontFamily: "inherit",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "rgba(139,92,246,0.5)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(255,255,255,0.10)";
                }}
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || loading}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  background: input.trim() && !loading
                    ? "linear-gradient(135deg,#7c3aed,#2563eb)"
                    : "rgba(255,255,255,0.06)",
                  border: "none",
                  cursor: input.trim() && !loading ? "pointer" : "not-allowed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "all 0.2s ease",
                  boxShadow: input.trim() && !loading ? "0 4px 14px rgba(124,58,237,0.4)" : "none",
                }}
              >
                <Send size={14} color={input.trim() && !loading ? "white" : "rgba(255,255,255,0.25)"} />
              </button>
            </div>
          </div>
        )}

        {/* Floating button */}
        <button
          onClick={() => setOpen((prev) => !prev)}
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "16px",
            background: open
              ? "rgba(255,255,255,0.08)"
              : "linear-gradient(135deg,#7c3aed,#2563eb)",
            border: open
              ? "1px solid rgba(255,255,255,0.15)"
              : "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: open
              ? "none"
              : "0 8px 32px rgba(124,58,237,0.5), 0 0 0 0 rgba(124,58,237,0.4)",
            transition: "all 0.25s cubic-bezier(0.16,1,0.3,1)",
            position: "relative",
          }}
          aria-label="Open Aura AI Copilot"
        >
          {/* Pulse ring */}
          {!open && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "16px",
                border: "2px solid rgba(124,58,237,0.5)",
                animation: "pulse-ring 2s ease-out infinite",
                pointerEvents: "none",
              }}
            />
          )}
          {open ? (
            <X size={20} color="rgba(255,255,255,0.7)" />
          ) : (
            <Sparkles size={22} color="white" />
          )}
        </button>
      </div>
    </>
  );
}
