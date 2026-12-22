import { notFound } from "next/navigation";
import { clinic, meta, siteUrl, ukDate } from "@/lib/site";
import { articles } from "@/content/articles";
import { SimplePage } from "@/components/simple-page";
import { Ld, TLinks } from "@/components/ui";
export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));
type P = { params: Promise<{ slug: string }> };
const get = async (p: P["params"]) => { const { slug } = await p; return articles.find((a) => a.slug === slug); };
export async function generateMetadata({ params }: P) { const a = await get(params); return a ? meta(a.seo ?? a.title, a.desc, `/advice/${a.slug}`, a.slug) : {}; }
export default async function Page({ params }: P) { const a = await get(params); if (!a) notFound(); return <SimplePage cta={false} title={a.title} answer={a.answer} trail={[["Advice", "/advice"], [a.title, `/advice/${a.slug}`]]}>
  <Ld data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.desc, datePublished: a.date, dateModified: a.date, inLanguage: "en-GB", mainEntityOfPage: `${siteUrl}/advice/${a.slug}`, image: `${siteUrl}/og/${a.slug}`, author: { "@type": "Organization", name: clinic.name }, publisher: { "@id": siteUrl + "/#dentist" } }} />
  <p className="muted">{ukDate(a.date)}</p>{a.sections.map(([h, ps]) => { const list = ps.filter((p) => /^\d\. /.test(p)); return <section key={h}><h2>{h}</h2>{list.length ? <ol className="mt-4">{list.map((p) => <li key={p}>{p.slice(3)}</li>)}</ol> : ps.map((p) => <p key={p} className="mt-4">{p}</p>)}</section>; })}
  <p>Source and further reading: <a href={a.source[1]}>{a.source[0]}</a></p><h2>Related treatments</h2><TLinks slugs={a.related} /></SimplePage>; }
