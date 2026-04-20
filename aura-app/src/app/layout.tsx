import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/CartContext";
import AuraCopilot from "@/app/components/AuraCopilot";

export const metadata: Metadata = {
  title: "Aura — Invisible Intelligence. Effortless Checkout.",
  description:
    "Aura is the AI-powered checkout copilot that prevents friction before it happens. Transparent costs, smart bundles, and proactive guidance — all invisible, all effortless.",
  keywords: ["AI checkout", "frictionless shopping", "smart cart", "Aura AI"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="noise-overlay" aria-hidden="true" />
        <CartProvider>
          {children}
          <AuraCopilot />
        </CartProvider>
      </body>
    </html>
  );
}
