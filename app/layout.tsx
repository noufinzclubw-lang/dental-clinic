import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { clinic, demo, siteUrl, groups, inGroup, nav, tHref } from "@/lib/site";
import { Header } from "@/components/header";
import { Footer, topicsMap } from "@/components/sections";
import { Reveals } from "@/components/motion";
import { Cookies, Floating, Smooth } from "@/components/client";

const serif = localFont({ src: [{ path: "./fonts/serif.woff2", style: "normal", weight: "200 800" }, { path: "./fonts/serif-italic.woff2", style: "italic", weight: "200 800" }], variable: "--f-serif", display: "swap" });
const sans = localFont({ src: "./fonts/sans.woff2", weight: "100 900", variable: "--f-sans", display: "swap" });
export const metadata: Metadata = { metadataBase: new URL(siteUrl), title: clinic.name, icons: { icon: clinic.logo.icon }, robots: demo ? { index: false, follow: false } : { index: true, follow: true } };
export const viewport: Viewport = { themeColor: clinic.theme.paper };

export default function Layout({ children }: { children: React.ReactNode }) {
  const t = clinic.theme;
  return (
    <html lang="en-GB" suppressHydrationWarning className={`${serif.variable} ${sans.variable}`} style={{ "--ink": t.ink, "--pine": t.pine, "--mist": t.mist, "--paper": t.paper, "--accent": t.accent, "--tone": t.tone } as React.CSSProperties}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.dataset.js="";try{if(localStorage.getItem("cookie-consent"))document.documentElement.dataset.consented=""}catch(e){}` }} />
        <a href="#main" className="fixed left-3 top-0 z-[80] -translate-y-full bg-paper px-4 py-3 text-ink focus:translate-y-3">Skip to content</a>
        {demo && <p className="relative z-[61] flex h-8 max-w-none items-center justify-center bg-ink text-[.9rem] text-paper">Concept website for demonstration</p>}
        <Header name={clinic.name} logo={clinic.logo} phone={clinic.phoneDisplay} phoneE164={clinic.phoneE164} demo={demo} nav={nav} groups={groups.map((g) => ({ name: g.name, items: inGroup(g.id).map((x) => [x.name, tHref(x.slug)] as [string, string]) }))} />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <Floating clinic={clinic.name} phone={clinic.phoneE164} number={clinic.whatsappE164} topics={topicsMap} />
        <Cookies /><Smooth /><Reveals />
      </body>
    </html>
  );
}
