"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const KEY = "motion-paused", EV = "motion-change";
const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches || !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
export const paused = () => document.documentElement.hasAttribute("data-paused") || calm();

/** One control pauses every background video and moving row on the site. */
export function PauseButton({ className = "" }: { className?: string }) {
  const [off, set] = useState(false);
  useEffect(() => { const f = () => set(paused()); f(); addEventListener(EV, f); return () => removeEventListener(EV, f); }, []);
  const flip = () => { const v = !document.documentElement.hasAttribute("data-paused"); document.documentElement.toggleAttribute("data-paused", v); try { sessionStorage.setItem(KEY, v ? "1" : ""); } catch {} dispatchEvent(new Event(EV)); };
  return <button onClick={flip} className={`min-h-11 ${className}`}>{off ? "Play motion" : "Pause motion"}</button>;
}

/** Muted looping background clip. Shows its poster first, loads and plays only while on screen. */
export function Clip({ name, alt = "", portrait, className = "", hero, src, poster, active = true }: { name?: string; alt?: string; portrait?: boolean; className?: string; hero?: boolean; src?: string; poster?: string; active?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null), [ready, setReady] = useState(false), s = portrait ? "-p" : "";
  useEffect(() => {
    const v = ref.current!; let seen = false;
    const small = matchMedia("(max-width:1023px) and (orientation:portrait)").matches, url = src ?? (hero && small ? "/video/hero-m.mp4" : `/video/${name}${s}.mp4`);
    const go = () => { if (seen && active && !paused()) { if (!v.src) v.src = url; v.play().then(() => setReady(true), () => {}); } else v.pause(); };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); }, { threshold: 0.15 });
    const start = () => io.observe(v);
    if (hero && document.readyState !== "complete") addEventListener("load", start, { once: true }); else start();
    addEventListener(EV, go); return () => { io.disconnect(); removeEventListener(EV, go); removeEventListener("load", start); };
  }, [name, src, hero, s, active]);
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {hero ? <picture><source media="(max-width:1023px) and (orientation:portrait)" srcSet="/img/hero-m.webp" /><img src="/img/hero.webp" alt={alt} width={1920} height={1080} fetchPriority="high" className="h-full w-full object-cover" /></picture>
        : <img src={poster ?? `/img/${name}${s}.webp`} alt={alt} width={portrait ? 450 : 1280} height={portrait ? 800 : 720} loading="lazy" decoding="async" className="h-full w-full object-cover" />}
      <video ref={ref} muted loop playsInline preload="none" aria-hidden tabIndex={-1} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`} />
    </div>
  );
}

/** Fades .rv elements up as they enter. Content stays visible without JavaScript or with reduced motion. */
export function Reveals() {
  const path = usePathname();
  useEffect(() => {
    try { if (sessionStorage.getItem(KEY)) { document.documentElement.setAttribute("data-paused", ""); dispatchEvent(new Event(EV)); } } catch {}
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".rv:not(.in)").forEach((x) => io.observe(x));
    return () => io.disconnect();
  }, [path]);
  return null;
}
