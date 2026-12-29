import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/config/site";
import { siteOrigin } from "@/config/search";
import { robotsDirective } from "@/lib/seo";
import { horizonVariables } from "@/config/horizon";
import "./globals.css";
import "./horizon.css";

const inter = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
});

const sora = localFont({
  src: "./fonts/sora.woff2",
  variable: "--font-sora",
  weight: "100 800",
});

const plexMono = localFont({
  src: "./fonts/ibmplexmono.woff2",
  variable: "--font-plex-mono",
  weight: "500",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  robots: robotsDirective,
  title: siteConfig.name,
  description: siteConfig.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-PK"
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
