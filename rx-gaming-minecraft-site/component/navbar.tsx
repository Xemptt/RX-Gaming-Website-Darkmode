"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useCustomCursor } from "@/component/appearance-provider";
import { useCartStore } from "@/store/cart";
import settings from "@/store-settings.json";
import { servers } from "@/lib/servers";
import StoreAnnouncement from "@/component/store-announcement";
import ChristmasLights from "@/component/christmas-lights";
const links = [["/", "Home"], ["/server-details", "Servers"], ["/store/main", "Store"], ["/careers", "Careers"], ["/voucher", "Vouchers"], ["/documents/1", "Documents"], ["/changelog", "Changelog"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { enabled: cursor, toggle: toggleCursor } = useCustomCursor();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const dark = mounted && resolvedTheme === "dark";
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const currentPage = (href: string) => pathname === href ? "page" as const :
    ((href === "/server-details" && servers.some(server => pathname === `/${server.id}`)) ||
      (href === "/store/main" && pathname.startsWith("/store/")) ||
      (href === "/documents/1" && pathname.startsWith("/documents/"))) ? "location" as const : undefined;
  const count = useCartStore(state => state.getItemCount());
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape" && open) { setOpen(false); menuButton.current?.focus(); } };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);
  const toggleTheme = () => setTheme(dark ? "light" : "dark");
  return <div className="relative z-50 w-full">
    <StoreAnnouncement />
    {settings.seasonalTheme === "christmas" && <ChristmasLights />}
    <header className="bg-surface border-b border-line">
      <nav aria-label="Main navigation" className="max-w-7xl mx-auto flex items-center justify-between gap-3 min-h-[68px] sm:min-h-20 px-4">
        <Link href="/" aria-label={`${settings.serverName} home`} className="shrink-0">
          <Image src={settings.logoImage} alt={settings.serverName} width={1200} height={1200} className="size-14 sm:size-[72px] object-contain" priority sizes="72px" />
        </Link>
        <div className="hidden min-[1100px]:flex items-center gap-1 xl:gap-3">
          {links.map(([href, label]) => <Link key={href} href={href} aria-current={currentPage(href)} className="nav-link">{label}</Link>)}
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden min-[1100px]:flex gap-1 mr-2">
            <button type="button" aria-pressed={cursor} aria-label="Custom cursor" title={`Custom cursor: ${cursor ? "On" : "Off"}`} onClick={toggleCursor}
              className="size-11 grid place-items-center hover:bg-surface-hover aria-pressed:bg-accent-soft aria-pressed:text-accent">
              <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 3v16l5-4 4 7 4-2-4-7h7z" /></svg>
            </button>
            <button type="button" disabled={!mounted} aria-label="Dark mode" aria-pressed={dark} title={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleTheme}
              className="size-11 grid place-items-center hover:bg-surface-hover hover:text-accent">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" /></> : <path d="M21 13a9 9 0 1 1-10-10 8 8 0 0 0 10 10Z" />}
              </svg>
            </button>
          </div>
          <Link href="/cart" aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`} aria-current={currentPage("/cart")}
            className="border-2 border-line hover:border-accent px-3 min-h-11 text-sm font-bold flex gap-2 items-center">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 3h3l4 13h12l2-10H5M8 20h3m6 0h3" /></svg>
            Cart <span className="bg-[#f5cf65] min-w-6 px-1 text-center text-black">{count}</span>
          </Link>
          <button ref={menuButton} type="button" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} className="min-[1100px]:hidden border-2 border-line size-11 font-bold hover:bg-surface-hover" aria-label={open ? "Close menu" : "Open menu"}>{open ? "✕" : "☰"}</button>
        </div>
      </nav>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open} className="min-[1100px]:hidden border-t border-line py-3 px-4 grid grid-cols-2 gap-1 text-sm">
        {links.map(([href, label]) => <Link onClick={() => setOpen(false)} key={href} href={href} aria-current={currentPage(href)} className="block py-3 px-2 font-bold uppercase">{label}</Link>)}
        <a href={settings.discordLink} target="_blank" rel="noopener noreferrer" className="py-3 px-2 font-bold uppercase">Discord ↗</a>
        <button type="button" aria-pressed={cursor} onClick={toggleCursor} className="px-2 py-3 text-left font-bold bg-surface-muted">Cursor: {cursor ? "On" : "Off"}</button>
        <button type="button" disabled={!mounted} aria-label="Dark mode" aria-pressed={dark} onClick={toggleTheme} className="px-2 py-3 text-left font-bold bg-surface-muted">Dark mode: {dark ? "On" : "Off"}</button>
      </nav>
    </header>
  </div>;
}
