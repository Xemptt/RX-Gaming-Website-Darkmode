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

export default function ServerProfile({ server, name = server.name, modpackUrl, mods, bannedItems, children }: ProfileProps) {
  return <div className="min-h-screen flex flex-col">
    <Navbar />
    <main id="main-content" className="max-w-6xl mx-auto w-full px-4 py-8 flex-1 space-y-6">
      <header className="space-y-3">
        <h1 className="page-title">{name} profile</h1>
        <p className="text-muted">Minecraft Java {server.version} · {server.name}</p>
      </header>
      <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(19rem,32%)] gap-6">
        <div className="min-w-0 space-y-5">
          <section className="panel">
            <h2 className="text-xl font-bold mb-3">About {name}</h2>
            <div className="text-muted leading-relaxed space-y-3">{children}</div>
          </section>
          <ProfileList items={mods} />
          <ProfileList items={bannedItems} banned />
        </div>
        <div className="min-w-0 flex flex-col gap-4">
          <ServerConnection server={server} profile />
          <a href={modpackUrl} target="_blank" rel="noopener noreferrer" className="action-button">Open CurseForge <span aria-hidden="true">↗</span></a>
          <Link href="/server-details" className="secondary-button">All server details</Link>
          <Link href="/" className="text-center text-sm font-semibold underline underline-offset-4 hover:text-accent py-2">Back to home</Link>
        </div>
      </div>
      <section className="panel flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-xl font-bold">{name} packages</h2>
          <p className="text-muted">See current packages, prices and availability in the store.</p>
        </div>
        <Link href={`/store/${server.id}`} className="action-button">Browse {name} store <span aria-hidden="true">→</span></Link>
      </section>
    </main>
    <Footer />
  </div>;
}
