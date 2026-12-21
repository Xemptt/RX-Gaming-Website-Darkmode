import { notFound } from "next/navigation";
import Navbar from "@/component/navbar";
import Footer from "@/component/footer";
import Link from "next/link";
import { documents } from "@/lib/documents";

export function generateStaticParams() {
  return documents.map(document => ({ id: String(document.id) }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: documents.find(document => String(document.id) === id)?.title ?? "Document not found" };
}

export default async function DocumentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const doc = documents.find(doc => String(doc.id) === id);
  if (!doc) notFound();
  return <div className="min-h-screen flex flex-col bg-page text-foreground"><Navbar />
    <main id="main-content" className="max-w-7xl mx-auto w-full px-4 py-8 flex-1 space-y-8">
      <h1 className="page-title">Documents</h1>
      <div className="grid lg:grid-cols-[280px_minmax(0,1fr)] gap-8">
        <nav aria-label="Documents" className="grid sm:grid-cols-2 lg:grid-cols-1 content-start gap-2">{documents.map(item => <Link key={item.id} aria-current={item.id === doc.id ? "page" : undefined} href={`/documents/${item.id}`} className="block border border-line p-3 font-semibold hover:border-accent aria-[current=page]:border-accent"><span aria-hidden="true">{item.icon}</span> {item.title}</Link>)}</nav>
        <article className="panel space-y-5 min-w-0"><h2 className="text-2xl font-bold border-b border-line pb-4">{doc.title}</h2><div className="whitespace-pre-line max-w-[78ch] leading-7 text-muted [overflow-wrap:anywhere]">{doc.content}</div></article>
      </div>
    </main><Footer /></div>;
}
