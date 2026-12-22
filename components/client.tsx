"use client";
import { useEffect, useState, type ComponentProps } from "react";
import { usePathname } from "next/navigation";

const KEY = "cookie-consent";
type W = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
export const consent = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
/** Events are sent only after the visitor has accepted analytics cookies. */
export const track = (name: string, data: Record<string, string> = {}) => { if (consent() === "accepted") (window as W).gtag?.("event", name, data); };
export const TrackLink = ({ event, ...p }: ComponentProps<"a"> & { event: string }) => <a {...p} onClick={() => track(event, { page: location.pathname })} />;

function loadAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID, w = window as W;
  if (!id || w.gtag) return;
  w.dataLayer = []; w.gtag = function () { w.dataLayer!.push(arguments); };
  w.gtag("js", new Date()); w.gtag("config", id);
  const s = document.createElement("script"); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`; document.head.append(s);
}
export function Cookies() {
  const [open, setOpen] = useState(true), [first, setFirst] = useState(true); // in the server HTML, so it paints at once
  useEffect(() => {
    const c = consent(); setOpen(!c); setFirst(false); if (c === "accepted") loadAnalytics();
    const f = () => setOpen(true); window.addEventListener("cookie-settings", f); return () => window.removeEventListener("cookie-settings", f);
  }, []);
  useEffect(() => { document.documentElement.toggleAttribute("data-cookies", open); }, [open]);
  if (!open) return null;
  const set = (v: string) => { const was = consent(); try { localStorage.setItem(KEY, v); } catch {} setOpen(false); if (v === "accepted") loadAnalytics(); else if (was === "accepted") location.reload(); };
  return (
    <section aria-label="Cookies" className={`${first ? "cookie-first " : ""}floating fixed inset-x-3 bottom-3 z-[70] rounded-[4px] border border-[var(--line)] bg-paper p-5 text-ink sm:right-auto sm:max-w-md`}>
      <p className="text-base">We use essential storage to run this site. With your permission, we also use analytics to improve it. <a className="inline" href="/cookies">Cookie details</a></p>
      <div className="mt-4 grid grid-cols-2 gap-3"><button className="btn" onClick={() => set("accepted")}>Accept</button><button className="btn" onClick={() => set("rejected")}>Reject</button></div>
    </section>
  );
}
export const CookieButton = ({ className }: { className?: string }) => <button className={className} onClick={() => window.dispatchEvent(new Event("cookie-settings"))}>Cookie settings</button>;

/** Lenis smooth scroll: desktop pointers only, never with reduced motion. */
export function Smooth() {
  useEffect(() => {
    if (!matchMedia("(min-width:1024px) and (pointer:fine) and (prefers-reduced-motion:no-preference)").matches) return;
    let stop = () => {}, dead = false;
    Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const l = new Lenis({ anchors: { offset: -90 }, lerp: 0.12 }); const tick = (t: number) => l.raf(t * 1000);
      l.on("scroll", ScrollTrigger.update); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      stop = () => { gsap.ticker.remove(tick); l.destroy(); };
    });
    return () => { dead = true; stop(); };
  }, []);
  return null;
}

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
type Hours = { days: string; open?: string; close?: string; closed?: boolean }[];
/** Server HTML shows the first opening line; the browser swaps in today's hours. */
export function Today({ hours }: { hours: Hours }) {
  const [t, set] = useState(`${hours[0].days} ${hours[0].open} to ${hours[0].close}`);
  useEffect(() => {
    const d = new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "Europe/London" }).format(new Date()), n = (DAYS.indexOf(d) + 6) % 7;
    const h = hours.find((x) => { const [a, b] = x.days.split(" to ").map((s) => (DAYS.indexOf(s) + 6) % 7); return b === undefined ? a === n : n >= a && n <= b; });
    if (h) set(h.closed ? "Closed today" : `Open today ${h.open} to ${h.close}`);
  }, [hours]);
  return <>{t}</>;
}
export function MapEmbed({ lat, lng, name, link }: { lat: number; lng: number; name: string; link: string }) {
  const [on, set] = useState(false), d = 0.008;
  return (
    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[3px] bg-accent/40">
      {on ? <iframe title={`Map showing ${name}`} className="absolute inset-0 h-full w-full border-0" src={`https://www.openstreetmap.org/export/embed.html?bbox=${lng - d * 1.6}%2C${lat - d}%2C${lng + d * 1.6}%2C${lat + d}&layer=mapnik&marker=${lat}%2C${lng}`} />
        : <div className="p-6 text-center"><button className="btn" onClick={() => set(true)}>Load map</button><p className="mx-auto mt-3 text-base">This loads a map from OpenStreetMap.<br /><a className="link" href={link} target="_blank" rel="noopener">Open directions in a new tab</a></p></div>}
    </div>
  );
}
export function FeeTable({ rows, demo }: { rows: { category: string; treatment: string; price: string; note?: string; sample?: boolean }[]; demo: boolean }) {
  const [q, set] = useState("");
  const hit = rows.filter((r) => `${r.category} ${r.treatment} ${r.note ?? ""}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div>
      <label htmlFor="fee-q" className="font-medium">Search fees</label>
      <input id="fee-q" type="search" className="field max-w-md block" value={q} onChange={(e) => set(e.target.value)} />
      <p role="status" className="muted mt-3">{hit.length ? `${hit.length} ${hit.length === 1 ? "fee" : "fees"} shown` : "No match. Try a shorter word, or call us for a quote."}</p>
      {[...new Set(hit.map((r) => r.category))].map((c) => (
        <section key={c} className="mt-10"><h2 className="!text-3xl">{c}</h2><table className="mt-3"><caption className="sr-only">{c} fees</caption><thead className="sr-only"><tr><th scope="col">Treatment</th><th scope="col">Fee from</th></tr></thead><tbody>
          {hit.filter((r) => r.category === c).map((r) => <tr key={r.treatment}><th scope="row">{r.treatment} {demo && r.sample && <span className="tag">Sample</span>}{r.note && <span className="muted block text-base font-normal">{r.note}</span>}</th><td className="w-32 !pr-0 !text-right tabular-nums">from {r.price}</td></tr>)}
        </tbody></table></section>))}
    </div>
  );
}

/** WhatsApp button on desktop; Call / WhatsApp / Book bar on mobile. */
export function Floating({ clinic, phone, number, topics }: { clinic: string; phone: string; number: string; topics: Record<string, string> }) {
  const path = usePathname(), topic = topics[path.split("/")[2] ?? ""];
  const [film, setFilm] = useState(path === "/"), [form, setForm] = useState(false), [book, setBook] = useState("/contact#enquiry");
  useEffect(() => {
    const f = () => { const el = document.querySelector<HTMLElement>("[data-hero]"); setFilm(!!el && scrollY < el.offsetHeight * 0.6); };
    f(); addEventListener("scroll", f, { passive: true });
    const el = document.getElementById("enquiry"); setForm(false); setBook(el ? "#enquiry" : "/contact#enquiry");
    const io = new IntersectionObserver(([e]) => setForm(e.isIntersecting), { threshold: 0.05 }); if (el) io.observe(el);
    return () => { removeEventListener("scroll", f); io.disconnect(); };
  }, [path]);
  if (film || form) return null;
  const href = `https://wa.me/${number}?text=${encodeURIComponent(`Hello ${clinic}, I'd like to ask about ${topic ?? "an appointment"}.`)}`;
  const label = `WhatsApp ${clinic} (opens in a new tab)`;
  return (
    <div className="floating reveal [html[data-cookies]_&]:hidden sm:[html[data-cookies]_&]:block">
      <TrackLink event="whatsapp_click" href={href} target="_blank" rel="noopener" aria-label={label} className="fixed bottom-6 right-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full border border-paper/40 bg-pine text-paper hover:bg-ink lg:flex">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M3.5 20.5 4.8 16A8.5 8.5 0 1 1 8 19.3Z" /><path d="M9 8.6c0 3.5 2.900 6.400 6.400 6.400l1-1.900-2.200-1.100-1 .9a5 5 0 0 1-2.100-2.100l.9-1L10.900 7.600Z" /></svg>
      </TrackLink>
      <nav aria-label="Quick contact" className="quickbar fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-[var(--line)] bg-paper pb-[env(safe-area-inset-bottom)] text-center font-medium lg:hidden">
        <TrackLink event="phone_click" href={`tel:${phone}`} className="py-4">Call</TrackLink>
        <TrackLink event="whatsapp_click" href={href} target="_blank" rel="noopener" aria-label={label} className="border-x border-[var(--line)] py-4">WhatsApp</TrackLink>
        <a href={book} className="bg-pine py-4 text-paper">Book</a>
      </nav>
    </div>
  );
}
