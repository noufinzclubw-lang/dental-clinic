"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { PORTRAIT } from "@/lib/film";

export type Step = { name: string; title: string; text: string; link?: [string, string]; img: string; alt: string };
const pad = (n: number, l = 4) => String(n).padStart(l, "0");
const clamp = (v: number) => Math.max(0, Math.min(1, v));

/** Pinned section: scrolling plays the film in /public/film, forwards and backwards. */
export function Film({ steps, frames, title }: { steps: Step[]; frames: { desktop: number; mobile: number; large: number }; title: string }) {
  const N = steps.length, root = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const go = (i: number, smooth = true) => { const el = root.current!; if (el.classList.contains("is-static")) return; scrollTo({ top: el.getBoundingClientRect().top + scrollY + ((el.offsetHeight - innerHeight) * (i + 0.4)) / N, behavior: smooth ? "smooth" : "auto" }); };

  useEffect(() => {
    const el = root.current!, cv = canvas.current!;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const portrait = matchMedia(PORTRAIT).matches;
    const big = !portrait && frames.large > 0 && innerWidth * devicePixelRatio > 2560 && conn?.effectiveType === "4g";
    const dir = portrait ? "mobile" : big ? "large" : "desktop", count = frames[dir];
    if (!count || matchMedia("(prefers-reduced-motion:reduce)").matches || conn?.saveData || /2g|3g/.test(conn?.effectiveType ?? "")) { el.classList.add("is-static"); return; }
    const items = [...el.querySelectorAll<HTMLElement>(".film-item")], bars = [...el.querySelectorAll<HTMLElement>("[data-seg]")], names = [...el.querySelectorAll<HTMLElement>("[data-go]")];
    const pct = el.querySelector<HTMLElement>("[data-pct]")!, num = el.querySelector<HTMLElement>("[data-num]")!, line = el.querySelector<HTMLElement>("[data-line]")!;
    const store: (HTMLImageElement | undefined)[] = [], ctx = cv.getContext("2d")!;
    let p = 0, visible = false, drawn = -1, dead = false, started = false, kill = () => {};
    const draw = (force = false) => {
      if (!visible) return;
      const want = Math.round(p * (count - 1)); let k = -1;
      for (let d = 0; d < count; d++) { if (store[want - d]) { k = want - d; break; } if (store[want + d]) { k = want + d; break; } }
      if (k < 0 || (k === drawn && !force)) return;
      const im = store[k]!, w = cv.width, h = cv.height, s = Math.max(w / im.naturalWidth, h / im.naturalHeight);
      ctx.drawImage(im, (w - im.naturalWidth * s) / 2, (h - im.naturalHeight * s) / 2, im.naturalWidth * s, im.naturalHeight * s); drawn = k;
    };
    const size = () => { const r = Math.min(devicePixelRatio, 2); cv.width = cv.clientWidth * r; cv.height = cv.clientHeight * r; draw(true); };
    const render = () => {
      const x = p * N, cur = Math.min(N - 1, Math.floor(x));
      items.forEach((it, i) => {
        const l = x - i, a = i === 0 ? 1 : clamp((l - 0.02) / 0.14), b = i === N - 1 ? 1 : 1 - clamp((l - 0.84) / 0.12), t = it.querySelector<HTMLElement>(".film-text")!;
        t.style.opacity = String(Math.min(a, b)); t.style.transform = `translateY(${(1 - a) * 28 - (1 - b) * 28}px)`; it.dataset.on = String(i === cur);
      });
      bars.forEach((b, i) => (b.style.transform = `scaleX(${clamp(x - i)})`)); names.forEach((b, i) => b.setAttribute("aria-current", String(i === cur)));
      pct.textContent = Math.round(p * 100) + "%"; num.textContent = pad(cur + 1, 2); line.style.transform = `scaleX(${p})`; draw();
    };
    const load = (i: number) => new Promise<void>((ok) => { if (store[i] || dead) return ok(); const im = new Image(); im.src = `/film/${dir}/f_${pad(i + 1)}.webp`; im.decode().then(() => { store[i] = im; draw(true); ok(); }, () => ok()); });
    const start = async () => {
      if (started) return; started = true;
      const all = [...Array(count).keys()];
      for (const list of [all.filter((i) => i % 8 === 0), all.filter((i) => i % 8)]) { const q = [...list]; await Promise.all(Array.from({ length: 6 }, async () => { while (q.length && !dead) await load(q.shift()!); })); }
    };
    // Frames load only when the visitor gets near the film, so the first view stays fast.
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { start(); near.disconnect(); } }, { rootMargin: "150% 0px" }); near.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) draw(true); }); io.observe(el);
    size(); addEventListener("resize", size);
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (dead) return; gsap.registerPlugin(ScrollTrigger); const o = { p: 0 };
      const tw = gsap.to(o, { p: 1, ease: "none", onUpdate: () => { p = o.p; render(); }, scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      render(); kill = () => { tw.scrollTrigger?.kill(); tw.kill(); };
    });
    return () => { dead = true; kill(); io.disconnect(); near.disconnect(); removeEventListener("resize", size); };
  }, [frames, N]);

  return (
    <section ref={root} className="film" aria-label={title}>
      <div className="film-stage">
        {steps.map((s, i) => (
          <div className="film-item" key={s.name} data-on={i === 0} onFocus={(e) => { if (e.currentTarget.dataset.on !== "true") go(i, false); }}>
            <img className="film-img" src={s.img} alt={s.alt} width={1600} height={900} loading="lazy" />
            <div className="film-text"><p className="font-medium text-accent">Step {i + 1}</p><h3 className="mt-1 !text-[clamp(2.4rem,5vw,4.25rem)] !leading-none">{s.title}</h3><p className="mt-4 text-lg lg:text-xl">{s.text}</p>{s.link && <Link href={s.link[1]} className="link mt-2">{s.link[0]}</Link>}</div>
          </div>))}
        <canvas ref={canvas} aria-hidden /><div className="film-shade" />
        <nav aria-label="Steps in this film" className="film-ui absolute inset-x-0 top-[72px] px-[clamp(1.25rem,4vw,3.5rem)] pt-5 lg:pt-7">
          <div className="flex justify-between"><span>{title}</span><span data-pct aria-hidden className="tabular-nums">0%</span></div>
          <ol className="mt-3 grid gap-2 lg:gap-3" style={{ gridTemplateColumns: `repeat(${N},1fr)` }}>{steps.map((s, i) => <li key={s.name}><button data-go aria-label={`Step ${i + 1}: ${s.name}`} aria-current={i === 0} onClick={() => go(i)} className="group block min-h-11 w-full pt-2 text-left"><span className="block h-[3px] overflow-hidden rounded-full bg-white/30"><i data-seg className="block h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} /></span><span className="mt-2 hidden opacity-80 group-aria-[current=true]:font-semibold group-aria-[current=true]:opacity-100 md:block">{s.name}</span></button></li>)}</ol>
        </nav>
        <p aria-hidden className="film-ui serif absolute bottom-[calc(8vh+2.5rem)] right-[clamp(1.25rem,4vw,3.5rem)] hidden text-[clamp(4rem,9vw,8rem)] leading-none text-accent lg:block" data-num>01</p>
        <span aria-hidden className="film-ui absolute inset-x-0 bottom-0 h-1 bg-white/15"><i data-line className="block h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} /></span>
        <a href="#after-film" className="film-ui film-skip absolute right-[clamp(1.25rem,4vw,3.5rem)] lg:right-28 inline-flex min-h-11 items-center underline underline-offset-4">Skip film</a>
      </div>
    </section>
  );
}
