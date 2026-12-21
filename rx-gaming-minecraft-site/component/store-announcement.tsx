"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { announcementTimeLeftMs } from "@/lib/announcement";
import settings from "@/store-settings.json";

function ChristmasGift() {
  return <svg aria-hidden="true" viewBox="0 0 18 18" width="32" height="32" shapeRendering="crispEdges">
    <path fill="#4c1322" d="M3 2h5v2h2V2h5v4h2v6h-1v6H2v-6H1V6h2z" />
    <path fill="#ffca46" d="M3 1h4v1h1v1h2V2h1V1h4v4h-2v1H5V5H3zm2 2v1h2V3zm6 0v1h2V3z" fillRule="evenodd" />
    <path fill="#fff1ac" d="M3 1h4v1H3zm8 0h4v1h-4zM8 3h2v2H8z" />
    <path fill="#158056" d="M3 9h12v7H3z" />
    <path fill="#0a513f" d="M3 9h12v2H3zm10 2h2v5H3v-1h10z" />
    <path fill="#4cc993" d="M2 6h14v3H2zM3 11h2v3H3z" />
    <path fill="#a7efd0" d="M2 6h14v1H2z" />
    <path fill="#ffcb50" d="M7 6h4v10H7z" />
    <path fill="#fff1ad" d="M7 6h2v3H7zm0 5h1v4H7z" />
    <path fill="#db8826" d="M7 9h4v2H7zm0 6h4v1H7z" />
  </svg>;
}

function SaleCountdown({ seconds }: { seconds: number }) {
  const parts = [
    { value: Math.floor(seconds / 86400), unit: "day" },
    { value: Math.floor(seconds / 3600) % 24, unit: "hour" },
    { value: Math.floor(seconds / 60) % 60, unit: "minute" },
    { value: seconds % 60, unit: "second" },
  ];
  const label = parts.map(({ value, unit }) => `${value} ${unit}${value === 1 ? "" : "s"}`).join(", ");
  return <span className="sale-countdown" role="timer" aria-label={`Ends in ${label}`}>
    Ends in
    {parts.map(({ value, unit }) => (
      <span key={unit}><b>{String(value).padStart(2, "0")}</b>{unit[0]}</span>
    ))}
  </span>;
}

function CouponAnnouncement() {
  const christmas = settings.seasonalTheme === "christmas";
  const code = settings.announcementCoupon;
  const percent = settings.announcementPercentOff;
  // Wait for the browser clock before showing a timed offer on a static page.
  const [seconds, setSeconds] = useState<number | null>(settings.announcementEndsAt ? 0 : null);

  useEffect(() => {
    if (!code || !settings.announcementEndsAt) return;
    let timer: number;
    function update() {
      window.clearTimeout(timer);
      const remaining = announcementTimeLeftMs(Date.now());
      if (remaining === null) return;
      setSeconds(Math.ceil(remaining / 1000));
      if (remaining > 0 && !document.hidden) {
        // Align ticks to the deadline, even after a delayed frame or a sleeping tab.
        timer = window.setTimeout(update, remaining % 1000 || 1000);
      }
    }
    update();
    document.addEventListener("visibilitychange", update);
    window.addEventListener("pageshow", update);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("pageshow", update);
    };
  }, [code]);

  if (!code || seconds === 0) return null;
  return <Link href={{ pathname: "/voucher", query: { code } }} className="store-announcement">
    {christmas && <span className="christmas-sale"><ChristmasGift /><span className="sale-label">Christmas sale</span></span>}
    <span className="coupon-offer">
      {percent > 0 && <strong>{percent}% off</strong>}
      <span>{percent > 0 ? "with code" : "Use code"}</span>
      <span className="coupon-ticket">{code}</span>
    </span>
    {seconds !== null && <SaleCountdown seconds={seconds} />}
  </Link>;
}

export default function StoreAnnouncement() {
  const [onSale, setOnSale] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let pending = false;
    const refresh = async () => {
      if (document.hidden || pending) return;
      pending = true;
      try {
        const response = await fetch("/api/tebex/promotions", {
          cache: "no-store",
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]),
        });
        if (!response.ok) throw new Error("Offers unavailable");
        const data = await response.json();
        if (!controller.signal.aborted) setOnSale(data.onSale === true);
      } catch {
        if (!controller.signal.aborted) setOnSale(false);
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
  }, []);

  return <aside className="announcement-bar" aria-label="Store announcements">
    <div className="announcement-content">
      <CouponAnnouncement />
      {onSale && <Link href="/store/main" className="announcement-extra underline underline-offset-4">View sale items</Link>}
      {settings.marqueeText && <a className="announcement-extra discord-announcement" href={settings.discordLink} target="_blank" rel="noopener noreferrer">
        <span className="marquee-text">{settings.marqueeText}</span>
        <span className="discord-short hidden">Join Discord ↗</span>
      </a>}
    </div>
  </aside>;
}
