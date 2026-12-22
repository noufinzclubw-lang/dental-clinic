"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { Clip } from "./motion";

type G = { id: string; name: string; line: string; video: string; alt: string; items: [string, string][] };
/** Six disciplines on a ring. Choosing one plays its clip in the centre and lists its treatments. */
export function Orbit({ groups }: { groups: G[] }) {
  const [on, set] = useState(0);
  return (
    <div className="grid12 mt-12 items-center">
      <div className="lg:col-span-7"><div className="orbit rv mx-auto">
        <span aria-hidden className="orbit-ring" /><span aria-hidden className="orbit-ring orbit-ring2" />
        <div className="orbit-core">{groups.map((g, i) => <div key={g.id} aria-hidden={on !== i} className={`absolute inset-0 transition-opacity duration-700 ${on === i ? "opacity-100" : "opacity-0"}`}><Clip name={g.video} alt={on === i ? g.alt : ""} active={on === i} /></div>)}</div>
        {groups.map((g, i) => { const a = (i * 60 - 90) * (Math.PI / 180); return (
          <button key={g.id} aria-pressed={on === i} onClick={() => set(i)} className="orbit-node" style={{ left: `${(50 + 40 * Math.cos(a)).toFixed(2)}%`, top: `${(50 + 40 * Math.sin(a)).toFixed(2)}%`, transitionDelay: `${i * 70}ms` }}>{g.name}</button>); })}
      </div></div>
      <div className="lg:col-span-5" aria-live="polite">{groups.map((g, i) => (
        <div key={g.id} hidden={on !== i} className="reveal"><h3 className="h2">{g.name}</h3><p className="muted mt-3 text-lg">{g.line}</p>
          <ul className="mt-6">{g.items.map(([t, h]) => <li key={h} className="rule max-w-none"><Link href={h} className="flex min-h-14 items-center justify-between text-lg hover:text-tone">{t}<span aria-hidden>→</span></Link></li>)}</ul></div>))}</div>
    </div>
  );
}

export type Person = { id: string; name: string; role: string; creds: string; gdc: string; bio: string; initials: string; photo?: string; sample: boolean };
/** Full-bleed team selector. */
export function TeamStage({ people }: { people: Person[] }) {
  const [on, set] = useState(0), n = people.length, two = (x: number) => String(x).padStart(2, "0");
  return (
    <div className="relative isolate overflow-hidden bg-ink text-paper">
      <Clip name="clinic" alt="Dental teaching models on a shelf in a bright treatment room" /><div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(8_20_26/.92),rgb(8_20_26/.72)_55%,rgb(8_20_26/.6))]" />
      <div className="wrap relative grid items-end gap-10 py-20 lg:min-h-[44rem] lg:grid-cols-[1fr_22rem] lg:gap-20 lg:py-24">
        <div className="order-2 lg:order-1" aria-live="polite">{people.map((p, i) => (
          <div key={p.id} hidden={on !== i} className="reveal max-w-xl">{p.photo && <img src={p.photo} alt={p.name} width={320} height={400} loading="lazy" className="mb-6 aspect-[4/5] w-40 rounded-2xl object-cover" />}
            <p className="font-medium text-accent">{p.role}</p><h3 className="h2 mt-1">{p.name} {p.sample && <span className="tag">Sample</span>}</h3><p className="mt-5 text-lg">{p.bio}</p>
            <dl className="mt-7 grid gap-3 sm:grid-cols-2"><div className="glass p-4"><dt className="text-base opacity-85">Qualification</dt><dd className="mt-1">{p.creds}</dd></div><div className="glass p-4"><dt className="text-base opacity-85">Registration</dt><dd className="mt-1">{p.gdc}</dd></div></dl></div>))}
          <div className="mt-8 flex items-center gap-3"><span className="serif text-xl tabular-nums"><b className="font-normal text-accent">{two(on + 1)}</b> / {two(n)}</span>
            <button aria-label="Previous team member" onClick={() => set((on + n - 1) % n)} className="round">←</button><button aria-label="Next team member" onClick={() => set((on + 1) % n)} className="round">→</button></div></div>
        <ul className="order-1 space-y-2.5 self-center lg:order-2">{people.map((p, i) => <li key={p.id}><button aria-pressed={on === i} onClick={() => set(i)} className="glass flex w-full items-center gap-4 !rounded-full p-2 pr-5 text-left transition-colors hover:bg-white/20 aria-pressed:bg-paper aria-pressed:text-ink"><span aria-hidden className="serif flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-lg text-ink">{p.initials}</span><span className="leading-tight">{p.name}<span className="block text-[.95rem] opacity-85">{p.role}</span></span></button></li>)}</ul>
      </div>
    </div>
  );
}

/** Edge-faded strip of tall clips. */
export function Reels({ items }: { items: { title: string; text: string; href: string; video: string }[] }) {
  const ref = useRef<HTMLUListElement>(null), by = (d: number) => ref.current?.scrollBy({ left: d * 320, behavior: "smooth" });
  return (
    <div><ul ref={ref} className="reels" tabIndex={0} aria-label="Common concerns, scrolls sideways">{items.map((r) => (
      <li key={r.title} className="reel"><Link href={r.href} className="group absolute inset-0 flex flex-col justify-end p-6 text-white"><Clip name={r.video} portrait className="transition-transform duration-700 group-hover:scale-105" /><span className="absolute inset-0 bg-[linear-gradient(0deg,rgb(8_20_26/.92),rgb(8_20_26/.6)_32%,transparent_62%)]" /><span className="serif relative text-[1.75rem] leading-tight">{r.title}</span><span className="relative mt-1 text-base">{r.text}</span></Link></li>))}</ul>
      <div className="mt-8 flex justify-center gap-3"><button className="round" aria-label="Scroll back" onClick={() => by(-1)}>←</button><button className="round" aria-label="Scroll forward" onClick={() => by(1)}>→</button></div></div>
  );
}
