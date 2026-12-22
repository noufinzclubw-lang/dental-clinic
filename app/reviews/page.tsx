import { notFound } from "next/navigation";
import { clinic, meta, reviews } from "@/lib/site";
import { SimplePage } from "@/components/simple-page";
import { Sample } from "@/components/ui";
export const metadata = reviews.length ? meta(`Patient Reviews in ${clinic.city}`, `Read genuine patient reviews of ${clinic.name} in ${clinic.city}, each with its source.`, "/reviews") : {};
export default function Page() { if (!reviews.length) notFound(); return <SimplePage wide title="Reviews" trail={[["Reviews", "/reviews"]]} answer={`This page is for genuine reviews of ${clinic.name} in ${clinic.city}, each linked to the place where it was published. We do not edit them, pay for them or choose only the most flattering. Reviews describe one person's experience and cannot predict the result of treatment.`}><div className="max-w-4xl">{reviews.map((r) => <figure key={r.quote} className="rule py-10"><blockquote className="serif text-3xl leading-snug">{r.quote}</blockquote><figcaption className="muted mt-4">{r.name}, {r.url ? <a className="inline" href={r.url}>{r.source}</a> : r.source} <Sample show={r.sample} /></figcaption></figure>)}</div></SimplePage>; }
