import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/component/navbar";
import Footer from "@/component/footer";
import Catalog from "@/component/catalog";
import { getRealm, realms } from "@/lib/realms";
export function generateStaticParams() {
  return realms.map(realm => ({ slug: realm.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const realm = getRealm((await params).slug);
  return { title: realm ? `${realm.name} Store` : "Store not found" };
}
export default async function StoreModePage({ params }: { params: Promise<{ slug: string }> }) {
  const realm = getRealm((await params).slug);
  if (!realm) notFound();
  return <div className="min-h-screen flex flex-col bg-page text-foreground"><Navbar />
    <main id="main-content" className="max-w-7xl mx-auto w-full px-4 py-8 space-y-8 flex-1">
      <header className="space-y-3">
      <Link href="/store/main" className="inline-block text-sm font-semibold text-accent hover:underline underline-offset-4">← All stores</Link>
      <h1 className="page-title">{realm.name} store</h1>
    </header>
      <Catalog realm={realm.id} />
    </main><Footer /></div>;
}
