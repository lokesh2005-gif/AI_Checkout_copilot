// Mock product & cart data for Aura demo

export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  weight: number; // kg
  tags: string[];
  description: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export const PRODUCTS: Product[] = [
  {
    id: "prod-001",
    name: "Cloud Nine Silk Dress",
    brand: "AÉRA Studio",
    price: 299,
    originalPrice: 399,
    image: "/products/dress.jpg",
    category: "Fashion",
    weight: 0.5,
    tags: ["trending", "summer", "silk"],
    description: "Fluid silk midi dress with a relaxed silhouette. Perfect for any elegant occasion.",
  },
  {
    id: "prod-002",
    name: "Ivory Pearl Scarf",
    brand: "AÉRA Studio",
    price: 19,
    originalPrice: 29,
    image: "/products/scarf.jpg",
    category: "Accessories",
    weight: 0.1,
    tags: ["bundle-match", "accessory"],
    description: "Lightweight woven scarf, pairs perfectly with the Cloud Nine Dress.",
  },
  {
    id: "prod-003",
    name: "Dusk Belt – Tan",
    brand: "AÉRA Studio",
    price: 24,
    originalPrice: 34,
    image: "/products/belt.jpg",
    category: "Accessories",
    weight: 0.15,
    tags: ["bundle-match", "accessory"],
    description: "Genuine leather belt with a brass buckle to complete your look.",
  },
  {
    id: "prod-004",
    name: "Golden Hour Earrings",
    brand: "AÉRA Studio",
    price: 34,
    originalPrice: 49,
    image: "/products/earrings.jpg",
    category: "Accessories",
    weight: 0.05,
    tags: ["bundle-match", "jewelry", "new"],
    description: "18k gold-plated drop earrings. Light, elegant, statement-making.",
  },
];

export const BUNDLE_ACCESSORIES = PRODUCTS.filter(p => p.tags.includes("bundle-match"));

export const FREE_SHIPPING_THRESHOLD = 30; // accessories total above this → free shipping

export const SHIPPING_OPTIONS = [
  {
    id: "standard",
    label: "Standard",
    detail: "3–5 business days",
    price: 20,
    aiLabel: "Most popular choice",
  },
  {
    id: "express",
    label: "Express",
    detail: "1–2 business days",
    price: 35,
    aiLabel: "Arrives before the weekend!",
  },
  {
    id: "overnight",
    label: "Overnight",
    detail: "Next business day",
    price: 50,
    aiLabel: "Guaranteed tomorrow morning",
  },
];

export const PAYMENT_METHODS = [
  { id: "card", label: "Credit / Debit Card", icon: "💳" },
  { id: "apple-pay", label: "Apple Pay", icon: "🍎" },
  { id: "google-pay", label: "Google Pay", icon: "G" },
  { id: "upi", label: "UPI", icon: "₹" },
];

export const USER_PROFILE = {
  name: "Sarah",
  email: "sarah@example.com",
  address: "42 Maple Street, Brooklyn, NY 11201",
  preferredShipping: "standard",
  preferredPayment: "apple-pay",
  isFirstTime: false,
};

export function calcTax(subtotal: number): number {
  return parseFloat((subtotal * 0.08875).toFixed(2)); // NY sales tax
}

export function calcShipping(
  shippingId: string,
  accessoryTotal: number
): number {
  if (accessoryTotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return SHIPPING_OPTIONS.find((s) => s.id === shippingId)?.price ?? 20;
}

export function calcTotal(
  subtotal: number,
  shipping: number,
  discount: number
): number {
  const tax = calcTax(subtotal);
  return parseFloat((subtotal + shipping + tax - discount).toFixed(2));
}
