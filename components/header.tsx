"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { TrackLink } from "./client";

type Item = [string, string];
type Props = { name: string; logo: { light: string; dark: string; icon: string }; phone: string; phoneE164: string; groups: { name: string; items: Item[] }[]; nav: Record<string, Item[]>; demo: boolean };
export function Header({ name, logo, phone, phoneE164, groups, nav, demo }: Props) {
  const path = usePathname(), home = path === "/";
  const [solid, setSolid] = useState(false), [open, setOpen] = useState<string | null>(null), [menu, setMenu] = useState(false);
  const ref = useRef<HTMLElement>(null), burger = useRef<HTMLButtonElement>(null), panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setOpen(null); setMenu(false);
    const f = () => { const el = document.querySelector<HTMLElement>("[data-hero]"); setSolid(!el || scrollY > el.offsetHeight - 120); };
    f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f);
  }, [path]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") { if (open) ref.current?.querySelector<HTMLElement>(`[data-m="${open}"]`)?.focus(); setOpen(null); if (menu) { setMenu(false); burger.current?.focus(); } }
      if (e.key === "Tab" && menu && ref.current) { const f = [...ref.current.querySelectorAll<HTMLElement>("a,button,summary")].filter((x) => x.offsetParent); const a = f[0], b = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); } else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); } }
    };
    const c = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(null); };
    addEventListener("keydown", k); addEventListener("pointerdown", c); document.documentElement.style.overflow = menu ? "hidden" : "";
    return () => { removeEventListener("keydown", k); removeEventListener("pointerdown", c); document.documentElement.style.overflow = ""; };
  }, [open, menu]);
  const clear = home && !solid && !open && !menu;
  const src = clear ? logo.light : logo.dark;
  const top = (n: string) => <button data-m={n} aria-expanded={open === n} onClick={() => setOpen(open === n ? null : n)} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(n)} className="min-h-11 px-3 hover:underline underline-offset-8">{n}</button>;
  return (
    <header ref={ref} onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)} className={`${home ? "fixed" : "sticky"} inset-x-0 ${demo && home ? "top-8" : "top-0"} z-[60] transition-colors duration-300 ${clear ? "text-white" : "border-b border-[var(--line)] bg-paper/95 text-ink backdrop-blur"}`} style={demo && home ? { top: solid ? 0 : undefined } : undefined}>
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link href="/" aria-label={`${name}, home`} className="flex min-h-11 shrink items-center gap-3">
          {src ? <img src={src} alt="" height={44} className="block h-auto max-h-11 w-auto max-w-[190px] object-contain object-left xl:max-w-[230px]" /> : <><img src={logo.icon} alt="" width={30} height={40} /><span className="serif text-xl">{name}</span></>}
        </Link>
        <nav aria-label="Main" className="hidden items-center text-base lg:flex">
          {top("Treatments")}{Object.keys(nav).map((n) => <div key={n} className="relative">{top(n)}
            <ul hidden={open !== n} className="absolute left-0 top-full w-60 border border-[var(--line)] bg-paper p-2 text-ink">{nav[n].map(([t, h]) => <li key={h}><Link href={h} onClick={() => setOpen(null)} className="block px-3 py-2.5 hover:bg-mist">{t}</Link></li>)}</ul></div>)}
          <Link href="/contact" className="flex min-h-11 items-center px-3 underline-offset-8 hover:underline">Contact</Link>
        </nav>
        <div className="flex items-center gap-1 lg:gap-4">
          <TrackLink event="phone_click" href={`tel:${phoneE164}`} className="hidden whitespace-nowrap py-2 xl:block">{phone}</TrackLink>
          <TrackLink event="phone_click" href={`tel:${phoneE164}`} aria-label={`Call ${phone}`} className="flex h-11 w-11 items-center justify-center lg:hidden"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M5 3.500h3.500l1.700 4.300-2.200 1.600a12 12 0 0 0 6.600 6.600l1.600-2.200 4.300 1.700V19a1.700 1.700 0 0 1-1.900 1.700A16.500 16.500 0 0 1 3.300 5.400 1.700 1.700 0 0 1 5 3.500Z" /></svg></TrackLink>
          <Link href={home ? "#enquiry" : "/contact#enquiry"} className={`btn !hidden whitespace-nowrap lg:!inline-flex ${clear ? "btn-light" : ""}`}>Book an appointment</Link>
          <button ref={burger} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(!menu)} className="flex min-h-11 items-center px-2 font-medium lg:hidden">{menu ? "Close" : "Menu"}</button>
        </div>
      </div>
      <div hidden={open !== "Treatments"} className="absolute inset-x-0 top-full border-b border-[var(--line)] bg-paper text-ink max-lg:!hidden">
        <div className="wrap grid grid-cols-6 gap-6 py-10">{groups.map((g) => <div key={g.name}><p className="serif mb-3 text-lg leading-tight">{g.name}</p><ul>{g.items.map(([t, h]) => <li key={h}><Link href={h} onClick={() => setOpen(null)} className="muted block py-1.5 text-base leading-snug hover:text-ink hover:underline">{t}</Link></li>)}</ul></div>)}</div>
        <div className="wrap pb-6"><Link className="link" href="/treatments" onClick={() => setOpen(null)}>View all treatments</Link></div>
      </div>
      <div ref={panel} id="mobile-menu" hidden={!menu} data-lenis-prevent className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto bg-paper pb-32 text-ink lg:!hidden">
        <nav aria-label="Mobile" className="wrap pt-4">
          {[...groups.map((g) => [g.name, g.items] as const), ...Object.entries(nav)].map(([n, items]) => <details key={n} className="border-b border-[var(--line)]"><summary className="serif flex min-h-14 items-center justify-between text-xl">{n}<span aria-hidden>+</span></summary><ul className="pb-4">{items.map(([t, h]) => <li key={h}><Link href={h} onClick={() => setMenu(false)} className="block py-2.5">{t}</Link></li>)}</ul></details>)}
          <Link href="/contact" onClick={() => setMenu(false)} className="serif flex min-h-14 items-center text-xl">Contact</Link>
          <Link href={home ? "#enquiry" : "/contact#enquiry"} onClick={() => setMenu(false)} className="btn mt-4 w-full">Book an appointment</Link>
        </nav>
      </div>
    </header>
  );
}
