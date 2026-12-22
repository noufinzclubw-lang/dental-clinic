import Link from "next/link";
import Image from "next/image";
import { demo, wa, tHref, treatment, clinic } from "@/lib/site";
import { TrackLink } from "./client";

export const Sample = ({ show = true }: { show?: boolean }) => (demo && show ? <span className="tag">Sample</span> : null);
export const Ld = ({ data }: { data: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
export const Pic = ({ src, alt, ratio = "aspect-[4/3]", sizes = "(min-width:1024px) 50vw, 100vw", pos }: { src: string; alt: string; ratio?: string; sizes?: string; pos?: string }) => (
  <div className={`relative overflow-hidden rounded-[18px] bg-mist ${ratio}`}><Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: pos }} /></div>
);
export const Book = ({ children = "Book an appointment", className = "btn", href = "#enquiry" }: { children?: React.ReactNode; className?: string; href?: string }) => <a href={href} className={className}>{children}</a>;
export const WhatsApp = ({ topic, className = "btn btn-line" }: { topic?: string; className?: string }) => (
  <TrackLink event="whatsapp_click" href={wa(topic)} className={className} target="_blank" rel="noopener" aria-label={`WhatsApp us: ${clinic.name} (opens in a new tab)`}>WhatsApp us</TrackLink>
);
export const Phone = ({ className = "btn", children }: { className?: string; children?: React.ReactNode }) => <TrackLink event="phone_click" href={`tel:${clinic.phoneE164}`} className={className}>{children ?? `Call ${clinic.phoneDisplay}`}</TrackLink>;
export const Faqs = ({ items }: { items: [string, string][] }) => (
  <div>{items.map(([q, a]) => (
    <details key={q} className="card group mb-3 px-6">
      <summary className="flex min-h-14 items-center justify-between gap-6 py-4"><h3 className="!text-xl">{q}</h3><span aria-hidden className="text-2xl leading-none transition-transform group-open:rotate-45">+</span></summary>
      <p className="muted pb-6">{a}</p>
    </details>))}
  </div>
);
export const Crumbs = ({ trail }: { trail: [string, string][] }) => (
  <nav aria-label="Breadcrumb" className="muted text-[.95rem]"><ol className="flex flex-wrap gap-x-2">
    <li><Link className="inline-block py-2 hover:underline" href="/">Home</Link></li>
    {trail.map(([n, h], i) => <li key={h}><span aria-hidden>/ </span>{i === trail.length - 1 ? <span aria-current="page" className="inline-block py-2">{n}</span> : <Link className="inline-block py-2 hover:underline" href={h}>{n}</Link>}</li>)}
  </ol></nav>
);
export const Compare = ({ head, rows, caption }: { head: string[]; rows: string[][]; caption: string }) => (
  <div className="scroll-x" tabIndex={0} role="region" aria-label={caption}><table className="min-w-[34rem]"><caption className="sr-only">{caption}</caption>
    <thead><tr>{head.map((h, i) => (h ? <th key={i} scope="col">{h}</th> : <td key={i} />))}</tr></thead>
    <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>))}</tr>)}</tbody>
  </table></div>
);
export const TLinks = ({ slugs }: { slugs: string[] }) => (
  <ul className="rule">{slugs.map(treatment).filter((t) => !!t).map((t) => <li key={t.slug} className="max-w-none border-b border-[var(--line)]"><Link href={tHref(t.slug)} className="serif flex min-h-16 items-center justify-between gap-4 py-3 text-2xl hover:underline">{t.name}<span aria-hidden>→</span></Link></li>)}</ul>
);
