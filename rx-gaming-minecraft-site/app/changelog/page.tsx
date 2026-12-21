import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/component/navbar";
import Footer from "@/component/footer";
import storeSettings from "@/store-settings.json";

export const metadata: Metadata = { title: "Changelog" };

const updates = [
  {
    date: "2026-12-21",
    title: "A cleaner website and store",
    description: "We made the mobile menu more compact and moved server descriptions below the artwork. In the store, open “What’s included” to compare perks. Your cart now groups items, the estimated subtotal and tax information together.",
    link: { href: "/store/main", label: "Browse the store" },
  },
  {
    date: "2026-12-20",
    title: "ATM10 TTS ranks and server profile",
    description: "We added Bronze, Silver, Gold and VIP to the All the Mods 10 TTS store. The server profile now puts the modpack download, featured mods and banned items in the same places as Insanecraft and RLCraft.",
    link: { href: "/store/atm10-tts", label: "Compare ATM10 TTS ranks" },
  },
  {
    date: "2026-12-13",
    title: "Christmas sale countdown",
    description: "For our 25% Christmas sale, we added a countdown to the banner and a shortcut that fills in the discount code when you select the offer.",
  },
  {
    date: "2026-12-11",
    title: "All the Mods 10: To the Sky joins RX-Gaming",
    description: "We launched our new skyblock server for Minecraft Java 1.21.1. Start on a floating island and build your way up with technology, magic and automation.",
    link: { href: "/atm10-tts", label: "Get the modpack and server address" },
  },
  {
    date: "2026-12-11",
    title: "See who’s online",
    description: "Select “View players” under Network status to see which friends are online. Names appear when the server shares them, and you can refresh the list without leaving the page.",
    link: { href: "/#network-status-heading", label: "Check network status" },
  },
  {
    date: "2026-12-11",
    title: "Christmas at RX-Gaming",
    description: "We decorated the site with falling snow and twinkling lights. The Effects button lets you pause both, and the site respects your device’s reduced motion setting.",
  },
  {
    date: "2026-10-28",
    title: "Infinity Skies tester applications",
    description: "We opened applications for Infinity Skies: Story Edition. Testers can try quests and recipes, report bugs and tell us how the pack runs on their setup.",
    link: { href: "/careers#infinity-skies-testers", label: "See how to become a tester" },
  },
  {
    date: "2026-10-12",
    title: "Insanecraft banned items",
    description: "We updated the banned items list on the Insanecraft profile so you can check restrictions before crafting or trading.",
    link: { href: "/insanecraft", label: "View the Insanecraft profile" },
  },
  {
    date: "2026-10-09",
    title: "Discord roles and cart controls",
    description: "We added Discord login at checkout so you can link the account that should receive your rank role after purchase. You can also adjust quantities directly on package cards and review how Tebex confirms taxes and the final total.",
  },
  {
    date: "2026-10",
    version: "v1.0.0",
    title: "Official network launch",
    description: "We launched the RX-Gaming website and store with server profiles for Insanecraft and RLCraft and live server status on the homepage.",
    link: { href: "/server-details", label: "Explore our servers" },
  },
  {
    date: "2026-09",
    version: "v0.9.5",
    title: "New look for the store",
    description: "We introduced a dark theme, updated the RX-Gaming logo and gave each modpack its own banner.",
  },
];

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: date.length === 10 ? "numeric" : undefined,
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function ChangelogPage() {
  return <div className="min-h-screen flex flex-col">
    <Navbar />
    <main id="main-content" className="max-w-5xl mx-auto w-full px-4 py-8 space-y-8 flex-1">
      <header className="space-y-3">
        <h1 className="page-title">Changelog</h1>
        <p className="text-muted">What the {storeSettings.serverName} team has added to our servers, store and website.</p>
      </header>
      <ol className="space-y-5">
        {updates.map(({ date, title, description, link, version }) => (
          <li key={title} className="panel space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <time dateTime={date} className="text-xs font-bold uppercase tracking-wider text-accent">
                {formatDate(date)}
              </time>
              {version && <span className="tag">{version}</span>}
            </div>
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="text-muted leading-relaxed max-w-[80ch]">{description}</p>
            {link && <Link href={link.href} className="inline-block font-semibold text-sm text-accent underline underline-offset-4 hover:text-foreground">
              {link.label} <span aria-hidden="true">→</span>
            </Link>}
          </li>
        ))}
      </ol>
    </main>
    <Footer />
  </div>;
}
