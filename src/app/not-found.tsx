import type { Metadata } from "next";
import { HomeFooter } from "@/components/sections/home-story";
import Link from "@/components/ui/site-link";

export const metadata: Metadata = {
  title: "Page Not Found | Intellion Tech",
  description: "Find Intellion Tech’s training programs and institutional partnership information.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <main id="main-content" className="horizon-width flex min-h-[65svh] flex-col items-start justify-center gap-5 pb-16 pt-36">
        <p className="chapter">404</p>
        <h1 className="font-heading text-4xl font-semibold sm:text-6xl">Page not found</h1>
        <p>The page may have moved or the address may be incomplete.</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="horizon-button warm">Return home</Link>
          <Link href="/programs" className="horizon-button outline-action">Explore training programs</Link>
        </div>
      </main>
      <HomeFooter />
    </>
  );
}
