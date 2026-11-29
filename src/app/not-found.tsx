import Link from "next/link";
import { Home, Layers, User } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="flex min-h-[65vh] flex-1 items-center justify-center bg-cream px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="editorial-card mx-auto max-w-lg rounded-2xl p-8 text-center sm:p-12">
          <p className="font-mono text-xs font-semibold tracking-widest uppercase text-muted-brown">
            Error 404
          </p>
          <h1 className="mt-3 font-serif text-3xl tracking-tight text-espresso sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-brown">
            The page you are looking for doesn&apos;t exist or may have been moved. Explore the portfolio below:
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-espresso px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-espresso-hover"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-taupe bg-ivory px-5 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-champagne/40"
            >
              <User className="h-4 w-4" aria-hidden="true" />
              <span>About Sanesh</span>
            </Link>
            <Link
              href="/#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-taupe bg-ivory px-5 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-champagne/40"
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>Projects</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
