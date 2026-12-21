"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/products";
import { atmPackages, storeSections } from "@/lib/atm-packages";
import { atm10Tts } from "@/lib/servers";
import { getRealm } from "@/lib/realms";
import { useCartStore } from "@/store/cart";
import { MAX_QUANTITY } from "@/lib/validation";
import settings from "@/store-settings.json";

function formatPackageDescription(description: string) {
  return description
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<li\b[^>]*>/gi, "• ")
    .replace(/<\/(p|div|li|h[1-6])\s*>/gi, "\n")
    .replace(/<[^>]*>/g, " ")
    .replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (entity, code: string) => {
      const named: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
      if (code[0] !== "#") return named[code.toLowerCase()] ?? entity;
      const value = code[1].toLowerCase() === "x" ? Number.parseInt(code.slice(2), 16) : Number.parseInt(code.slice(1), 10);
      return Number.isFinite(value) && value >= 0 && value <= 0x10ffff ? String.fromCodePoint(value) : entity;
    })
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

function PackageCartControls({ product, onFeedback }: { product: Product; onFeedback: (message: string) => void }) {
  const quantity = useCartStore(state => state.items.find(item => item.product.id === product.id)?.quantity ?? 0);
  const hydrated = useCartStore(state => state.hydrated);
  const controls = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (moveFocus.current) {
      controls.current?.querySelector<HTMLElement>("[data-cart-action]")?.focus();
      moveFocus.current = false;
    }
  }, [quantity]);

  const increase = () => {
    const store = useCartStore.getState();
    const previous = store.items.find(item => item.product.id === product.id)?.quantity ?? 0;
    const error = store.addItem(product);
    if (error) { onFeedback(error); return; }
    moveFocus.current = previous === 0;
    const count = useCartStore.getState().items.find(item => item.product.id === product.id)?.quantity ?? 0;
    onFeedback(`${product.name} added. Quantity in cart: ${count}.`);
  };

  const decrease = () => {
    const store = useCartStore.getState();
    const count = store.items.find(item => item.product.id === product.id)?.quantity ?? 0;
    if (!count) return;
    moveFocus.current = count === 1;
    store.updateQuantity(product.id, count - 1);
    const remaining = useCartStore.getState().items.find(item => item.product.id === product.id)?.quantity ?? 0;
    onFeedback(remaining === 0 ? `${product.name} removed from your cart.` : `${product.name}. Quantity in cart: ${remaining}.`);
  };

  return <div ref={controls} className="mt-auto space-y-3">
    {hydrated && quantity > 0 ? <>
      <div role="group" aria-label={`Quantity of ${product.name} in cart`} className="flex items-center justify-between gap-3">
        <button type="button" className="quantity-button shrink-0" onClick={decrease} aria-label={quantity === 1 ? `Remove ${product.name} from cart` : `Decrease quantity of ${product.name}`}>−</button>
        <span className="text-sm font-bold text-center">In cart: {quantity}</span>
        <button type="button" className="quantity-button shrink-0" onClick={increase} disabled={product.disableQuantity || quantity >= MAX_QUANTITY} aria-label={`Increase quantity of ${product.name}`}>+</button>
      </div>
      {product.disableQuantity && <p className="text-xs text-muted text-center">Limited to one per order.</p>}
      <Link data-cart-action href="/cart" className="action-button w-full" aria-label={`Go to cart with ${product.name}`}>Go to cart →</Link>
    </> : <button data-cart-action type="button" disabled={!hydrated} className="action-button w-full" onClick={increase}>Add to cart</button>}
  </div>;
}

function AtmRankArt({ src }: { src: string }) {
  return <Image src={src} alt="" width={768} height={768}
    sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 286px"
    className="aspect-square w-full" />;
}

function ProductCard({ product, onFeedback }: {
  product: Product; onFeedback: (message: string) => void;
}) {
  const rank = atmPackages.find(item => item.id === product.id);
  const description = formatPackageDescription(product.description || "");
  return <article className="panel flex flex-col gap-4 min-w-0">
    {rank ? <AtmRankArt src={rank.img} /> : <div className="h-44 overflow-hidden bg-surface-muted">
      <img src={product.img} alt="" className="w-full h-full object-contain" loading="lazy" onError={event => { if (!event.currentTarget.src.endsWith("/1.png")) event.currentTarget.src = "/1.png"; }} />
    </div>}
    <div className="space-y-2">
      <h3 className="text-xl font-bold break-words">{product.name}</h3>
      <div className="flex flex-wrap gap-2 items-center">
        <p className="text-xl font-bold text-accent">{product.price.toFixed(2)} {product.currency}</p>
        {product.isPromo && <span className="tag">On sale</span>}
      </div>
      <p className="text-xs text-muted">Taxes vary by location. Tebex confirms the final total at checkout.</p>
    </div>
    {product.recurring && <p className="text-sm font-semibold">Subscription — billing period and renewal terms are shown at checkout.</p>}
    {description && <details className="border-t border-line">
      <summary className="cursor-pointer py-3 text-sm font-bold hover:text-accent">What’s included</summary>
      <p className="text-sm leading-6 text-muted whitespace-pre-line [overflow-wrap:anywhere]">{description}</p>
    </details>}
    <PackageCartControls product={product} onFeedback={onFeedback} />
  </article>;
}

function StoreProducts({ realm, products, onFeedback }: {
  realm: string; products: Product[]; onFeedback: (message: string) => void;
}) {
  const isAtm = realm === atm10Tts.id;
  if (!isAtm && products.length === 0) {
    return <div className="panel space-y-4"><h2 className="text-xl font-bold">No packages available yet</h2><p>Check the official store or come back soon.</p><a href={settings.tebexMainStore} className="action-button">Open official store</a></div>;
  }
  const { packages, previews, network } = storeSections(products, realm);
  const packagesId = isAtm ? "atm-packages" : "realm-packages";
  const renderProduct = (product: Product) => <ProductCard key={product.id} product={product} onFeedback={onFeedback} />;
  return <>
    {(packages.length > 0 || previews.length > 0) && <section aria-labelledby={packagesId} className="space-y-4">
      <h2 id={packagesId} className="section-title">{isAtm ? "ATM10 TTS" : getRealm(realm)?.name} packages</h2>
      {previews.length > 0 && <p className="text-sm text-muted">Prices for upcoming ranks may change before launch.</p>}
      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6 ${isAtm || packages.length === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
        {packages.map(renderProduct)}
        {previews.map(rank => <article key={rank.id} className="panel flex flex-col gap-4">
          <AtmRankArt src={rank.img} />
          <h3 className="text-xl font-bold">{rank.name}</h3>
          <p className="text-xl text-accent font-bold">{rank.price.toFixed(2)} GBP</p>
          <span className="tag mt-auto self-start">Coming soon</span>
        </article>)}
      </div>
    </section>}
    {network.length > 0 && <section aria-labelledby="network-packages" className="space-y-4 pt-5">
      <h2 id="network-packages" className="section-title">Network-wide packages</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">{network.map(renderProduct)}</div>
    </section>}
  </>;
}

export default function Catalog({ realm }: { realm: string }) {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => { setProducts(null); }, [realm]);
  useEffect(() => {
    const controller = new AbortController();
    setError("");
    let pending = false;
    const refresh = async () => {
      if (document.hidden || pending) return;
      pending = true;
      try {
        const response = await fetch(`/api/tebex/catalog?realm=${encodeURIComponent(realm)}`, {
          cache: "no-store",
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error);
        if (!controller.signal.aborted) { setProducts(data.products); setError(""); }
      } catch (error) {
        if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Unable to load products.");
      } finally {
        pending = false;
      }
    };
    void refresh();
    const timer = window.setInterval(refresh, 60000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [realm, attempt]);
  return <section aria-label="Store products" className="space-y-6">
    <p className="text-muted">Tebex confirms prices, taxes, discounts and the final total before you pay.</p>
    <p role="status" className="text-sm font-semibold text-accent empty:sr-only">{feedback}</p>
    {error && <div role="alert" className="panel space-y-4"><h2 className="text-xl font-bold">{products === null ? "Store temporarily unavailable" : "Prices could not be refreshed"}</h2><p>{error}</p>{products !== null && <p>The last available products are shown below. Tebex will confirm current prices and availability at checkout.</p>}<button className="action-button" onClick={() => setAttempt(attempt + 1)}>Try again</button> <a className="underline font-bold" href={settings.tebexMainStore}>Visit the official Tebex store</a></div>}
    {products === null ? (!error && <p role="status" className="panel">Loading available products…</p>) :
      <StoreProducts realm={realm} products={products} onFeedback={setFeedback} />}
    <Link href="/cart" className="secondary-button">View cart →</Link>
  </section>;
}

