import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/component/navbar";
import Footer from "@/component/footer";
import ServerConnection from "@/component/server-connection";
import { atm10Tts } from "@/lib/servers";
import settings from "@/store-settings.json";

export const metadata: Metadata = {
  title: "All the Mods 10: To the Sky",
  description: "Join RX-Gaming's All the Mods 10 TTS server. Find the server address, modpack download and connection details for our modded skyblock world.",
};

export default function Atm10TtsPage() {
  return <div className="min-h-screen flex flex-col bg-page text-foreground">
    <Navbar />
    <main id="main-content" className="max-w-7xl mx-auto w-full px-4 py-8 space-y-8 flex-1">
      <Link href="/server-details" className="inline-block text-sm font-bold underline underline-offset-4 hover:text-accent">← All servers</Link>
      <section className="relative isolate overflow-hidden border-4 border-frame bg-[#102b4a] shadow-[6px_6px_0_#000]">
        <Image src={atm10Tts.banner} alt="" fill sizes="(max-width: 767px) 960px, (max-width: 1279px) 100vw, 1248px" className="object-cover object-[65%_center] lg:object-center" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071c2e]/95 via-[#071c2e]/75 to-transparent" />
        <div className="relative space-y-5 p-6 py-12 sm:p-12 lg:py-20 max-w-2xl text-white">
          <p className="inline-block border-2 border-emerald-300 bg-emerald-950 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-100">Now available · Modded skyblock</p>
          <h1 className="text-3xl sm:text-5xl font-black uppercase leading-tight">All the Mods 10<span className="block text-[#f5cf65]">To the Sky</span></h1>
          <p className="text-sm sm:text-base leading-relaxed text-white/90">{atm10Tts.summary}</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#join" className="action-button">Join the server ↓</a>
            <Link href={`/store/${atm10Tts.id}`} className="font-bold underline underline-offset-4 hover:text-cyan-200">Browse ATM10 packages →</Link>
          </div>
        </div>
      </section>
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <section id="join" aria-labelledby="join-heading" className="panel space-y-5 scroll-mt-6">
          <h2 id="join-heading" className="text-2xl font-bold">Join All the Mods 10 TTS</h2>
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            <span className="bg-accent-soft text-accent border-2 border-accent-border px-3 py-2">Minecraft Java {atm10Tts.version}</span>
            <span className="bg-surface-muted border-2 border-line px-3 py-2">NeoForge · Skyblock</span>
          </div>
          <ServerConnection server={atm10Tts} />
          <p className="text-xs text-muted">Status may be cached for up to five minutes.</p>
        </section>
        <section aria-labelledby="setup-heading" className="panel space-y-5">
          <h2 id="setup-heading" className="text-2xl font-bold">Get ready to play</h2>
          <ol className="list-decimal pl-6 space-y-4 text-sm leading-relaxed marker:text-accent marker:font-bold">
            <li>Install <a href={atm10Tts.modpackUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4 hover:text-accent">{atm10Tts.modpackName} from CurseForge</a>.</li>
            <li>Use the pack release supported by our server. Check <a href={settings.discordLink} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4 hover:text-accent">our Discord</a> for the current release and help joining.</li>
            <li>Launch the modpack, open Multiplayer → Add Server, and paste the server address.</li>
          </ol>
          <p className="text-sm text-muted">This server uses the <strong>To the Sky</strong> pack. Install that edition to connect.</p>
        </section>
      </div>
      <section aria-labelledby="adventure-heading" className="panel space-y-4">
        <p className="text-xs uppercase tracking-wider font-bold text-accent">A new world above the clouds</p>
        <h2 id="adventure-heading" className="text-2xl font-bold">A small island. Big possibilities.</h2>
        <p className="max-w-3xl text-muted leading-relaxed">Build out from your island, automate resources and explore technology and magic with the RX-Gaming community. Follow the pack’s quests for guidance or choose your own projects.</p>
        <a href={settings.discordLink} target="_blank" rel="noopener noreferrer" className="action-button">Join our Discord ↗</a>
      </section>
    </main>
    <Footer />
  </div>;
}
