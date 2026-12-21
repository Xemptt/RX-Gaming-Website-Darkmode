import Link from "next/link";
import Navbar from "@/component/navbar";
import Footer from "@/component/footer";

export default function NotFound() {
  return <div className="min-h-screen flex flex-col">
    <Navbar />
    <main id="main-content" className="flex-1 grid place-items-center px-4 py-12">
      <section className="panel w-full max-w-xl text-center space-y-5">
        <p className="font-pixel text-5xl font-bold text-accent">404</p>
        <h1 className="text-2xl sm:text-3xl uppercase font-bold">Page not found</h1>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/" className="action-button">Back to home</Link>
          <Link href="/store/main" className="secondary-button">View store</Link>
        </div>
      </section>
    </main>
    <Footer />
  </div>;
}
