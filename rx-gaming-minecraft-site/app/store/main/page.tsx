import Navbar from "@/component/navbar";
import Footer from "@/component/footer";
import RealmArt from "@/component/realm-art";
import { realms } from "@/lib/realms";
import Link from "next/link";

export default function StoreMainPage() {
  return <div className="min-h-screen flex flex-col">
    <Navbar />
    <main id="main-content" className="max-w-7xl mx-auto w-full px-4 py-8 flex-1 space-y-6">
      <header className="space-y-3">
        <h1 className="page-title">Server store</h1>
        <p className="text-muted">Choose your server to browse ranks and supporter packages.</p>
      </header>
      <div className="grid gap-5 lg:grid-cols-3">
        {realms.map(realm => <Link key={realm.id} href={`/store/${realm.id}`}
          className="frame card-link group grid sm:max-lg:grid-cols-[2fr_3fr] sm:max-lg:items-center">
          <RealmArt id={realm.id} src={realm.banner} sizes="(max-width: 639px) 100vw, 410px" />
          <div className="flex flex-col justify-center items-start gap-3 p-5">
            <h2 className="text-xl font-bold">{realm.name}</h2>
            <span className="text-sm font-pixel font-bold text-accent group-hover:underline underline-offset-4">
              Browse packages <span aria-hidden="true">→</span>
            </span>
          </div>
        </Link>)}
      </div>
      <div className="flex items-center gap-3 border-t border-line pt-5 text-muted text-sm">
        <span className="tag">Coming soon</span>
        <span>More servers are in development.</span>
      </div>
    </main>
    <Footer />
  </div>;
}
