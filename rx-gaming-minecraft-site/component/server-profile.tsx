import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "@/component/navbar";
import Footer from "@/component/footer";
import ProfileList from "@/component/profile-list";
import ServerConnection from "@/component/server-connection";
import type { ServerListing } from "@/lib/servers";

type ProfileProps = {
  server: ServerListing;
  name?: string;
  modpackUrl: string;
  mods: readonly string[];
  bannedItems: readonly string[];
  children: ReactNode;
};

const profileLink = "block border-4 border-frame font-black uppercase tracking-wider text-center shadow-[4px_4px_0_#000] transition-transform hover:-translate-y-1 hover:shadow-[6px_6px_0_#000] active:translate-y-0 active:shadow-none";

export default function ServerProfile({ server, name = server.name, modpackUrl, mods, bannedItems, children }: ProfileProps) {
  return <div className="min-h-screen flex flex-col font-pixel bg-page text-foreground antialiased relative z-10">
    <Navbar />
    <main id="main-content" className="max-w-4xl mx-auto w-full px-4 py-12 flex-1 space-y-8 relative z-20">
      <header className="border-4 border-frame bg-stone-900 p-5 sm:p-8 shadow-[8px_8px_0_#000] text-center md:text-left space-y-2">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-wider text-[#ffcc00] [text-shadow:3px_3px_0_#000]">
          {name} Profile
        </h1>
        <p className="text-[#22D3EE] text-sm font-bold uppercase tracking-widest">Official Standalone Realm Information Hub</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 min-w-0 space-y-6">
          <section className="panel">
            <h2 className="text-xl font-black uppercase border-b-4 border-frame pb-2 mb-4">About {name}</h2>
            <div className="text-muted leading-relaxed text-sm space-y-3">{children}</div>
          </section>
          <ProfileList items={mods} />
          <ProfileList items={bannedItems} banned />
        </div>
        <div className="min-w-0 space-y-6">
          <ServerConnection server={server} profile />
          <a href={modpackUrl} target="_blank" rel="noopener noreferrer" className={`${profileLink} bg-[#FF8000] text-black p-5 text-lg`}>CurseForge Link</a>
          <Link href="/" className={`${profileLink} bg-[#ffcc00] text-black p-4 text-sm`}>Back to Home</Link>
          <Link href="/server-details" className={`${profileLink} bg-surface p-4 text-sm`}>All server details</Link>
        </div>
      </div>
      <section className="panel space-y-4">
        <h2 className="text-2xl font-bold">{name} packages</h2>
        <p>See current packages, prices and availability in the store.</p>
        <Link href={`/store/${server.id}`} className="action-button">Browse {name} store</Link>
      </section>
    </main>
    <Footer />
  </div>;
}
