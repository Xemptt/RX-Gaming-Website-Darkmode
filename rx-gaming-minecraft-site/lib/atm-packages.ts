import type { Product } from "./products";
import { atm10Tts } from "./servers";

// Display only. Checkout and the cart must use the published Tebex catalogue.
export const atmPackages = [
  { id: "7894753", name: "Bronze Donator", price: 5, img: "/ranks/atm10-tts/rank-bronze.webp" },
  { id: "7894758", name: "Silver Donator", price: 10, img: "/ranks/atm10-tts/rank-silver.webp" },
  { id: "7894761", name: "Gold Donator", price: 20, img: "/ranks/atm10-tts/rank-gold.webp" },
  { id: "7894763", name: "VIP", price: 30, img: "/ranks/atm10-tts/rank-vip.webp" },
] as const;

export function storeSections(products: Product[], realm: string) {
  const network = products.filter(product => product.mode === "all");
  const packages = products.filter(product => product.mode !== "all");
  if (realm !== atm10Tts.id) return { packages, previews: [], network };
  const published = new Set(packages.map(product => product.id));
  const previews = atmPackages.filter(rank => !published.has(rank.id));
  return { packages, previews, network };
}
