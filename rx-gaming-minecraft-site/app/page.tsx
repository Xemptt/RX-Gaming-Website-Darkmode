import Image from "next/image";
import Link from "next/link";
import Navbar from "@/component/navbar";
import Footer from "@/component/footer";
import storeSettings from "@/store-settings.json";
import ServerStatusCard from "@/component/server-status-card";
import RealmArt from "@/component/realm-art";
import { realms } from "@/lib/realms";
import infinitySkiesLogo from "@/public/infinity-skies-logo.png";
import ChristmasTree from "@/component/christmas-tree";

const worlds = [
  ...realms.map(realm => ({
    ...realm,
    href: `/${realm.id}`,
    summary: realm.id === "atm10-tts" ? realm.summary : realm.id === "rlcraft"
      ? "Take on dangerous creatures and harsh conditions in a challenging survival world."
      : "Explore a heavily modded world of technology, magic and custom boss encounters.",
  })),
  {
    id: "infinity-skies",
    name: "Infinity Skies",
    banner: infinitySkiesLogo,
    href: "/careers#infinity-skies-testers",
    summary: "Story Edition is in development. Help test quests, find bugs and shape our next adventure.",
  },
];

export default function HomePage() {
  const christmas = storeSettings.seasonalTheme === "christmas";
  return <div className="min-h-screen flex flex-col">
    <Navbar />
    <main id="main-content" className="max-w-7xl mx-auto w-full px-4 py-5 sm:py-8 space-y-9 md:space-y-12 flex-1">
      <section className="home-hero frame relative isolate overflow-hidden text-white">
        <Image src={storeSettings.mainHeroBanner || "/header.png"} alt="" fill priority
          sizes="(max-width: 1280px) 100vw, 1280px" className="object-cover object-center" />
        <div className={`absolute inset-0 bg-linear-to-r to-black/20 ${christmas ? "from-[#071c19] via-[#081d1b]/75" : "from-[#100d20] via-[#140f23]/75"}`} />
        <div className="absolute inset-0 bg-linear-to-t from-black/45 to-transparent" />
        <div className="relative z-10 grid lg:grid-cols-[1.3fr_1fr] items-center gap-4 px-5 py-8 sm:p-10 lg:px-12">
          <div className="space-y-5 max-w-2xl">
            <p className={`inline-block px-3 py-1.5 text-xs font-semibold uppercase tracking-widest ${christmas ? "christmas-greeting" : "border border-cyan-300/70 bg-black/40 text-cyan-200"}`}>
              {christmas ? "Christmas at RX-Gaming" : "Modded Minecraft Network"}
            </p>
            <h1 className="text-[clamp(1.875rem,3.75vw,3rem)] sm:max-lg:text-5xl font-bold uppercase [text-shadow:3px_3px_0_#000]">
              {christmas ? <>Your next <span className="block text-[#f5cf65]">winter adventure</span></> :
                <>Find your next <span className="block text-[#ffcc00]">world</span></>}
            </h1>
            <p className="max-w-lg text-base sm:text-lg leading-relaxed text-pretty text-white/90">
              {christmas ? "Gather your friends for a blocky Christmas on Insanecraft, RLCraft or All the Mods 10 TTS." : "Choose your adventure across Insanecraft, RLCraft and All the Mods 10 TTS, then jump in with the RX-Gaming community."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-1">
              <Link href="#select-server" className="action-button">Explore servers <span aria-hidden="true">↓</span></Link>
              <Link href="/store/main" className="inline-flex items-center justify-center gap-3 min-h-12 border-2 border-white/60 bg-black/35 px-5 font-pixel text-[.9375rem] font-bold hover:bg-white/15 hover:border-white">
                Browse store <span aria-hidden="true">→</span>
              </Link>
            </div>
            <Link href="/server-details" className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 underline underline-offset-4 hover:text-white">
              Server addresses &amp; setup <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="relative hidden lg:flex justify-center">
            <Image src={storeSettings.logoImage} alt={`${storeSettings.serverName} logo`} width={700} height={700}
              sizes="(max-width: 1023px) 1px, 340px" className="w-3/4 max-w-[340px] h-auto drop-shadow-[0_12px_24px_#0009]" priority />
            {christmas && <ChristmasTree />}
          </div>
        </div>
      </section>

      <div className="grid gap-9 md:grid-cols-[minmax(0,1fr)_354px] md:gap-6 lg:gap-8 items-start">
        <section aria-labelledby="network-status-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 md:min-h-10">
            <h2 id="network-status-heading" className="section-title">Network status</h2>
            <p className="text-sm text-muted md:max-lg:max-w-36 md:max-lg:text-right md:max-lg:text-xs">Status may be up to five minutes old.</p>
          </div>
          <div className="grid gap-4">
            {realms.map(server => <ServerStatusCard key={server.id} server={server} />)}
          </div>
        </section>

        <section id="discord" aria-labelledby="discord-heading" className="w-full max-w-[354px] mx-auto space-y-4">
          <div className="flex items-center justify-between gap-2 md:min-h-10">
            <h2 id="discord-heading" className="section-title">Discord</h2>
            <a href={storeSettings.discordLink} target="_blank" rel="noopener noreferrer"
              className="font-semibold text-sm text-accent hover:underline underline-offset-4">
              Join Discord <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="frame">
            <iframe
              title={`${storeSettings.serverName} Discord community`}
              src={`https://discord.com/widget?id=${storeSettings.discordServerId}&theme=dark`}
              width="350"
              height="500"
              className="block w-full border-0"
              loading="lazy"
              sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
            />
          </div>
        </section>
      </div>

      <section id="select-server" aria-labelledby="game-modes-heading" className="space-y-5 scroll-mt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="game-modes-heading" className="section-title">Explore our worlds</h2>
          <Link href="/server-details" className="font-semibold text-sm text-accent hover:underline underline-offset-4">How to join →</Link>
        </div>
        <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
          {worlds.map(world => {
            const upcoming = world.id === "infinity-skies";
            return <Link key={world.id} href={world.href} className="frame card-link group flex flex-col">
              <RealmArt id={world.id} src={world.banner} sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 620px" />
              <div className="flex flex-1 flex-col gap-3 p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl lg:text-2xl font-bold">{world.name}</h3>
                  <span className="tag">{upcoming ? "Coming soon" : "Available"}</span>
                </div>
                <p className="text-muted leading-relaxed text-pretty">{world.summary}</p>
                <span className="mt-auto pt-1 text-sm font-pixel font-bold text-accent group-hover:underline underline-offset-4">
                  {upcoming ? "Apply to test Infinity Skies" : "View server details"} <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>;
          })}
        </div>
      </section>
    </main>
    <Footer />
  </div>;
}
