import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import JsonLd from "./components/JsonLd";
import WhatsAppChat from "./components/WhatsAppChat";
import ShopFrame from "./components/ShopFrame";
import Tracker from "./components/Tracker";
import { loadAnnouncements } from "./components/AnnouncementBar";
import { getProducts } from "./lib/catalog";
import { BRAND } from "./lib/brand";
import { sans, serif } from "./lib/fonts";
import { KEYWORDS, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${BRAND.name} — Coats, Jackets & Hoodies`, template: `%s — ${BRAND.name}` },
  description: "Minimal outerwear by soomoo: coats, jackets and hoodies.",
  applicationName: SITE_NAME,
  keywords: KEYWORDS.home,
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
};

export const viewport: Viewport = { themeColor: BRAND.colors.bone };

// Brand colours become CSS variables (the globals.css values are only fallbacks).
const brandVars = { "--bone": BRAND.colors.bone, "--sand": BRAND.colors.sand, "--ink": BRAND.colors.ink, "--muted": BRAND.colors.muted } as CSSProperties;

const siteLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: SITE_NAME, url: SITE_URL, description: SITE_DESCRIPTION },
    { "@type": "WebSite", name: SITE_NAME, url: SITE_URL, description: SITE_DESCRIPTION },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [{ barHeight, bar, popup }, products] = await Promise.all([loadAnnouncements(), getProducts()]);
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable} h-full antialiased`} style={brandVars}>
      {/* suppressHydrationWarning: browser extensions (for example ColorZilla) add attributes to <body> before React loads */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <JsonLd data={siteLd} />
        <ShopFrame barHeight={barHeight} bar={bar} popup={popup} navbar={<Navbar slugs={products.map((p) => p.slug)} />} footer={<Footer />} chat={<WhatsAppChat />} tracker={<Tracker />}>
          {children}
        </ShopFrame>
      </body>
    </html>
  );
}
