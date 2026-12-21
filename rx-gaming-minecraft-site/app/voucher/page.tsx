"use client";
import { Suspense, useCallback, useEffect, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import voucher from "@/public/voucher.png";
import Navbar from "@/component/navbar";
import Footer from "@/component/footer";
import { announcementTimeLeftMs } from "@/lib/announcement";
import settings from "@/store-settings.json";

// Only the advertised coupon can be prefilled. Gift cards never go in a URL.
function BannerCoupon({ onSelect }: { onSelect: (code: string) => void }) {
  const code = useSearchParams().get("code");
  useEffect(() => {
    if (code && code === settings.announcementCoupon && announcementTimeLeftMs(Date.now()) !== 0) {
      onSelect(code);
    }
  }, [code, onSelect]);
  return null;
}

export default function VoucherPage() {
  const router = useRouter();
  const [voucherType, setVoucherType] = useState<"coupon" | "giftcard">("coupon");
  const [coupon, setCoupon] = useState("");
  const [giftCard, setGiftCard] = useState("");
  const voucherCode = voucherType === "coupon" ? coupon : giftCard;
  const [error, setError] = useState("");
  const selectCoupon = useCallback((code: string) => {
    setVoucherType("coupon");
    setCoupon(code);
    setError("");
  }, []);
  function continueToCart(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = voucherCode.trim();
    if (!code || code.length > 128 || /[\u0000-\u001f\u007f]/.test(code)) {
      setError("Enter a valid gift card or discount code.");
      return;
    }
    try {
      sessionStorage.setItem("rx-voucher-type", voucherType);
      sessionStorage.setItem("rx-voucher-code", code);
      router.push("/cart");
    } catch {
      setError("Your browser could not save the code. Please allow site storage and try again.");
    }
  }
  return <div className="min-h-screen flex flex-col bg-page text-foreground"><Navbar />
    <main id="main-content" className="max-w-5xl w-full mx-auto px-4 py-8 flex-1 space-y-6">
      <header className="space-y-3">
        <h1 className="page-title">Vouchers &amp; gift cards</h1>
        <p className="text-muted">Enter a Tebex gift card or discount code to use at checkout.</p>
      </header>
      <section className="panel grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-5">
          <form onSubmit={continueToCart} className="space-y-3" aria-label="Redeem a Tebex code">
            <Suspense fallback={null}><BannerCoupon onSelect={selectCoupon} /></Suspense>
            <label htmlFor="voucher-type" className="block font-bold">Code type</label>
            <select id="voucher-type" value={voucherType} onChange={event => setVoucherType(event.target.value as "coupon" | "giftcard")} className="w-full">
              <option value="coupon">Discount code</option>
              <option value="giftcard">Gift card</option>
            </select>
            <label htmlFor="voucher-code" className="block font-bold">{voucherType === "giftcard" ? "Gift card number" : "Discount code"}</label>
            <input id="voucher-code" type="text" value={voucherCode} onChange={event => {
              if (voucherType === "coupon") setCoupon(event.target.value);
              else setGiftCard(event.target.value);
              setError("");
            }} maxLength={128} autoComplete="off" spellCheck={false} required className="w-full" />
            {error && <p role="alert" className="font-bold text-error">{error}</p>}
            <button type="submit" className="action-button w-full">Continue to cart →</button>
          </form>
          <p className="text-sm text-muted">Tebex checks the code and confirms any balance or discount at checkout. <a href={settings.tebexMainStore} className="underline">Open the official store</a>.</p>
          <p className="text-sm text-muted">For in-game reward vouchers, <a href={settings.discordLink} className="underline">contact our Discord support</a>.</p>
        </div>
        <Image src={voucher} alt="" sizes="(max-width: 767px) 100vw, 464px" className="w-full h-auto max-h-44 md:max-h-80 object-contain" />
      </section>
    </main><Footer /></div>;
}
