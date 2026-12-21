import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/component/navbar";
import Footer from "@/component/footer";
import ServerConnection from "@/component/server-connection";
import RealmArt from "@/component/realm-art";
import { realms } from "@/lib/realms";

export const metadata: Metadata = { title: "Server details" };

export default function ServerDetailsPage() {
  return <div className="min-h-screen flex flex-col">
    <Navbar />
    <main id="main-content" className="max-w-7xl mx-auto w-full px-4 py-8 space-y-6 flex-1">
      <header className="space-y-3">
        <h1 className="page-title">Server details</h1>
        <p className="text-muted">Copy a server address or open its profile for modpack details and installation links.</p>
      </header>
      <div className="grid lg:grid-cols-3 gap-5">
        {realms.map(realm => <section key={realm.id} className="frame grid sm:max-lg:grid-cols-[2fr_3fr]">
          <div className="sm:max-lg:self-center">
            <RealmArt id={realm.id} src={realm.banner} sizes="(max-width: 639px) 100vw, 410px" />
          </div>
          <div className="flex flex-col p-4 xl:p-5 gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg xl:text-xl font-bold">{realm.name}</h2>
              <span className="tag">Java {realm.version}</span>
            </div>
            <ServerConnection server={realm} />
            <Link className="action-button" aria-label={`Explore ${realm.name} profile`} href={`/${realm.id}`}>
              Explore profile <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>)}
      </div>
      <p className="text-sm text-muted">Server status may be up to five minutes old.</p>
    </main>
    <Footer />
  </div>;
}
