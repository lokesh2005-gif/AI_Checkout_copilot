import { NextRequest, NextResponse } from "next/server";

const DEMO_RESPONSES: Record<string, string> = {
  default: "I'm Aura, your AI checkout copilot! I can help you find savings, pick the right shipping, or answer any questions about your order. What do you need?",
  promo: "Great news! Try the promo code **AURA10** to save $30 instantly, or **FIRST20** to save $60 if it's your first order. Just paste it in the promo field on the cart page! 🎉",
  shipping: "For your cart, Standard shipping ($20, 3–5 days) is the most popular. But if you add accessories worth $30+, you unlock **FREE shipping** automatically — that's smarter! 📦",
  savings: "Here's how to maximise savings: ① Add an accessory bundle to unlock free shipping ② Use code **AURA10** for $30 off ③ Your items already have $100+ off original prices! You could save over $150 total. 💰",
  cart: "I can see your cart has the Cloud Nine Silk Dress (your main item). Adding accessories like the Ivory Pearl Scarf ($19) or Dusk Belt ($24) would unlock free shipping — saving you $20! Want me to walk you through it?",
  total: "Your current total includes the item price, NY state tax (8.875%), and the selected shipping. I make sure there are **zero hidden fees** — what you see is exactly what you pay. ✅",
};

function getDemoResponse(message: string): string {
  const msg = message.toLowerCase();
  if (msg.includes("promo") || msg.includes("discount") || msg.includes("code") || msg.includes("coupon")) return DEMO_RESPONSES.promo;
  if (msg.includes("shipping") || msg.includes("deliver") || msg.includes("fast")) return DEMO_RESPONSES.shipping;
  if (msg.includes("sav") || msg.includes("cheap") || msg.includes("money") || msg.includes("deal")) return DEMO_RESPONSES.savings;
  if (msg.includes("cart") || msg.includes("item") || msg.includes("product")) return DEMO_RESPONSES.cart;
  if (msg.includes("total") || msg.includes("fee") || msg.includes("tax") || msg.includes("cost") || msg.includes("price")) return DEMO_RESPONSES.total;
  return DEMO_RESPONSES.default;
}

export async function POST(req: NextRequest) {
  try {
    const { messages, cartContext } = await req.json();
    const apiKey = process.env.OPENAI_API_KEY;

    // Demo mode if no API key
    if (!apiKey || apiKey === "YOUR_OPENAI_API_KEY") {
      const lastUserMessage = [...messages].reverse().find((m: { role: string }) => m.role === "user")?.content ?? "";
      await new Promise((r) => setTimeout(r, 800)); // simulate latency
      return NextResponse.json({ message: getDemoResponse(lastUserMessage), demoMode: true });
    }

    const systemPrompt = `You are Aura, an AI-powered checkout copilot for AÉRA Studio, a premium fashion brand.
Your personality: calm, intelligent, helpful, concise. You feel like a knowledgeable personal shopper.

Your job is to help the customer complete checkout smoothly — answer questions about their order, suggest savings, recommend accessories, and resolve any friction.

CURRENT CART CONTEXT:
${JSON.stringify(cartContext, null, 2)}

RULES:
- Keep responses SHORT (2-4 sentences max) unless the user asks for details
- Available promo codes: AURA10 (saves $30), FIRST20 (saves $60 — for first-time buyers)
- Free shipping unlocks when accessory total ≥ $30
- Products: Cloud Nine Silk Dress ($299), Ivory Pearl Scarf ($19), Dusk Belt ($24), Golden Hour Earrings ($34)
- NY sales tax is 8.875%
- No hidden fees — Aura guarantees price transparency
- Use markdown bold (**text**) for emphasis, but no headers
- Use emojis sparingly and only when genuinely helpful`;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        temperature: 0.65,
        max_tokens: 220,
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      console.error("OpenAI error:", err);
      const lastUserMessage = [...messages].reverse().find((m: { role: string }) => m.role === "user")?.content ?? "";
      return NextResponse.json({ message: getDemoResponse(lastUserMessage), demoMode: true });
    }

    const data = await response.json();
    return NextResponse.json({ message: data.choices[0].message.content });
  } catch (e) {
    console.error("Copilot API error:", e);
    return NextResponse.json({ message: "I'm having trouble connecting right now. Try refreshing!", demoMode: true });
  }
}
