import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Mono, Inter, Sora } from "next/font/google";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/config/site";
import { horizonVariables } from "@/config/horizon";
import "./globals.css";
import "./horizon.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      style={horizonVariables}
      className={`dark ${inter.variable} ${sora.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Link
          href="#main-content"
          className="fixed left-4 top-3 z-[100] -translate-y-24 rounded-[2px] bg-royal px-4 py-3 font-heading text-sm font-medium text-cloud transition-transform duration-fast focus-visible:translate-y-0"
        >
          Skip to content
        </Link>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
