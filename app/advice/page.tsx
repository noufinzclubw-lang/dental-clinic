import { clinic, meta } from "@/lib/site";
import { articles } from "@/content/articles";
import { SimplePage } from "@/components/simple-page";
import Link from "next/link";
export const metadata = meta(`Dental Advice from Our Team`, `Plain-English dental advice from ${clinic.name} in ${clinic.city}: emergencies, missing teeth, check-ups, gums and cosmetic care.`, "/advice");
export default function Page() { return <SimplePage wide cta={false} title="Advice" trail={[["Advice", "/advice"]]} answer={`Short, practical articles from ${clinic.name} in ${clinic.city}. Each one opens with a direct answer and links to an authoritative source. They are general information, so please see a dentist about your own teeth.`}><ul>{articles.map((a) => <li key={a.slug} className="rule max-w-none py-8"><Link href={`/advice/${a.slug}`} className="group grid12 !gap-y-2"><h2 className="!text-3xl group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 lg:col-span-7">{a.title}</h2><p className="muted lg:col-span-5">{a.desc}</p></Link></li>)}</ul></SimplePage>; }
