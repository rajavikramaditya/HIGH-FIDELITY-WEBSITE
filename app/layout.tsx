import type { Metadata, Viewport } from "next";
import { Montserrat, Nunito } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import SiteProvider from "@/components/chrome/SiteProvider";
import Cursor from "@/components/chrome/Cursor";
import Preloader from "@/components/chrome/Preloader";
import Header from "@/components/chrome/Header";
import { site } from "@/lib/site";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://merakkstudios.vercel.app"),
  title: {
    default: "Merakk Studios — Architecture, Interior & Landscape",
    template: "%s — Merakk Studios",
  },
  description:
    "Merakk Studios is an architecture, interior and landscape design practice creating grounded, context-driven spaces across India, the US, Africa and Europe.",
  openGraph: {
    title: "Merakk Studios — Architecture, Interior & Landscape",
    description:
      "An architecture, interior and landscape design practice creating grounded, context-driven spaces across India, the US, Africa and Europe.",
    type: "website",
    locale: "en_IN",
    siteName: site.name,
  },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/icon.png", type: "image/png" }],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#2e3a2f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${nunito.variable} antialiased`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <Script id="intro-once" strategy="beforeInteractive">
          {`try{if(localStorage.getItem('mk-intro'))document.documentElement.setAttribute('data-intro','skip');else localStorage.setItem('mk-intro',String(Date.now()))}catch(e){}`}
        </Script>
        <Script id="scroll-top" strategy="beforeInteractive">
          {`try{if('scrollRestoration' in history)history.scrollRestoration='manual';if(location.hash==='')window.scrollTo(0,0);addEventListener('pagehide',function(){window.scrollTo(0,0)})}catch(e){}`}
        </Script>

        <SiteProvider>
          <Preloader />
          <Header />
          {children}
          <Cursor />
          <div className="grain" aria-hidden />
        </SiteProvider>
      </body>
    </html>
  );
}
