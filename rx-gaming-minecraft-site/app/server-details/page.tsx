import type { Metadata } from "next";
import Navbar from "@/component/navbar";
import Footer from "@/component/footer";
import ServerConnection from "@/component/server-connection";
import { servers } from "@/lib/servers";
import Link from "next/link";
export const metadata: Metadata = { title: "Server details" };
export default function ServerDetailsPage() {
  return <div className="min-h-screen flex flex-col bg-page text-foreground"><Navbar />
    <main id="main-content" className="max-w-7xl mx-auto w-full px-4 py-8 space-y-8 flex-1">
      <div className="space-y-3">
        <h1 className="text-3xl md:text-5xl font-black uppercase">Server details</h1>
        <p className="max-w-3xl text-muted">Choose a server to view its modpack information, address and connection details.</p>
      </div>
      <p className="text-xs text-muted">Server status may be cached for up to five minutes.</p>
      <div className="grid lg:grid-cols-2 gap-6">{servers.map(realm => <section key={realm.id} className="panel space-y-6">
        <div className="flex flex-wrap justify-between gap-4"><h2 className="text-2xl font-bold">{realm.name}</h2><span className="bg-black text-white px-3 py-1">Java {realm.version}</span></div>
        <ServerConnection server={realm} />
        <Link className="action-button block" href={`/${realm.id}`}>Explore {realm.name} profile →</Link>
      </section>)}</div>
    </main><Footer /></div>;
}
