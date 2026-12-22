import Link from "next/link";
import { notFound } from "next/navigation";
import { treatments, treatment, fill, meta, fee, gbp, hasNhs, hasPrivate, team, clinic, groups, faqLd, ukDate, emergencyText, plans, finance, hasNhsCharges, tHref, lower } from "@/lib/site";
import { PageHead, Enquiry } from "@/components/sections";
import { Book, WhatsApp, Phone, Sample, Compare, Faqs, Ld, TLinks } from "@/components/ui";

export const dynamicParams = false;
export const generateStaticParams = () => treatments.map((t) => ({ slug: t.slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) { const t = treatment((await params).slug); return t ? meta(fill(t.title), fill(t.desc, t.fee), tHref(t.slug), t.slug) : {}; }

const topicFor = (slug: string, group: string) => ({ "check-ups": "Check-up", hygiene: "Hygiene", "emergency-dentist": "Emergency", "nervous-patients": "Nervous patient" })[slug] ?? ({ cosmetic: "Cosmetic", straightening: "Straightening" } as Record<string, string>)[group] ?? (slug.includes("implant") ? "Implants" : "Something else");

export default async function Page({ params }: P) {
  const t = treatment((await params).slug); if (!t) notFound();
  const f = fee(t.fee), g = groups.find((x) => x.id === t.group)!, who = team.find((m) => m.id === t.by), faqs = t.faqs.map(([q, a]) => [fill(q), fill(a)] as [string, string]), n = lower(t.name), urgent = t.slug === "emergency-dentist";
  const H = ({ children }: { children: React.ReactNode }) => <h2 className="lg:col-span-4">{children}</h2>;
  const facts: [string, React.ReactNode][] = [["Visits", t.visits], ["Typical time", t.time], ["Anaesthetic", t.anaesthetic], ["Fee from", f && hasPrivate ? <>{gbp(f.from)} <Sample show={f.sample} /></> : "Quoted after assessment"], ...(hasNhs ? [["NHS availability", t.nhs] as [string, string]] : [])];
  return (
    <>
      <PageHead video={g.video} title={fill(t.h1 ?? `${t.name} in {city}`)} answer={fill(t.answer)} trail={[["Treatments", "/treatments"], [t.name, tHref(t.slug)]]}>
        {urgent ? <><Phone /><Book className="btn btn-line">Send an enquiry</Book></> : <><Book /><WhatsApp topic={n} />{f && hasPrivate && <p className="pl-2">From <strong className="font-medium">{gbp(f.from)}</strong> <Sample show={f.sample} /></p>}</>}
      </PageHead>
      {urgent && <div className="wrap pt-12"><p className="max-w-none border-l-4 border-pine bg-mist p-6 text-lg font-medium">{emergencyText}</p></div>}
      <Ld data={faqLd(faqs)} />
      <section className="wrap py-14 lg:py-20"><h2 className="!text-3xl">Key facts</h2><dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">{facts.map(([k, v], i) => <div key={k} className={`card rv p-5 ${["", "d1", "d2"][i % 3]}`}><dt className="muted text-base">{k}</dt><dd className="mt-1 text-lg font-medium leading-snug">{v}</dd></div>)}</dl></section>
      <section className="mist sec"><div className="wrap grid12"><H>{urgent ? "What counts as urgent?" : "Is it right for me?"}</H><div className="lg:col-span-7 lg:col-start-6"><p>{urgent ? "Call us promptly if you have:" : "It may suit you if:"}</p><ul className="mt-3">{t.suits.map((s) => <li key={s} className="rule max-w-none py-3">{fill(s)}</li>)}</ul><h3 className="mt-8">{urgent ? "What can wait" : "Who it may not suit"}</h3><p className="muted mt-2">{t.notSuits}</p>{t.more && <><h3 className="mt-8">Before you decide</h3><p className="muted mt-2">{t.more}</p></>}</div></div></section>
      <section className="sec"><div className="wrap grid12"><H>Step by step</H><ol className="lg:col-span-7 lg:col-start-6">{t.steps.map(([h, p], i) => <li key={h} className="rv rule grid max-w-none grid-cols-[4rem_1fr] py-7"><span aria-hidden className="serif text-4xl text-tone">{i + 1}</span><div><h3>{h}</h3><p className="muted mt-1">{p}</p></div></li>)}</ol></div></section>
      <section className="dark sec"><div className="wrap"><h2>Benefits and risks</h2><div className="mt-10 grid gap-12 md:grid-cols-2">{([["Benefits", t.benefits], ["Risks", t.risks]] as const).map(([h, l]) => <div key={h}><h3 className="!text-2xl">{h}</h3><ul className="mt-4">{l.map((x) => <li key={x} className="rule max-w-none py-3">{x}</li>)}</ul></div>)}</div></div></section>
      <section className="sec"><div className="wrap grid12"><H>Alternatives</H><div className="lg:col-span-8 lg:col-start-5"><p>{t.alt.text}</p>{t.alt.rows && <div className="mt-6"><Compare head={t.alt.head!} rows={t.alt.rows} caption={`${t.name}: options compared`} /></div>}</div></div></section>
      <section className="mist sec"><div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20"><div><h2>Fees and ways to pay</h2>{f && hasPrivate && <p className="mt-5 text-xl">From {gbp(f.from)} <Sample show={f.sample} /></p>}<p className="mt-4">{t.feeNote}</p><p className="mt-4"><Link className="link mr-6" href="/fees">Fee guide</Link>{plans.length > 0 && <Link className="link mr-6" href="/membership">Membership</Link>}{hasNhsCharges && <Link className="link mr-6" href="/nhs-charges">NHS charges</Link>}{finance && <Link className="link" href="/ways-to-pay">Finance, subject to status</Link>}</p></div>
        <div><h2>{urgent ? "Until you are seen" : "Aftercare"}</h2><p className="mt-5">{t.after}</p></div></div></section>
      <section className="sec"><div className="wrap grid12"><H>Questions about {n}</H><div className="lg:col-span-8"><Faqs items={faqs} /><p className="mt-6">Further reading: <a className="inline" href={t.source[1]}>{t.source[0]}</a></p></div></div></section>
      <section className="pb-24"><div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">{who && <div><h2 className="!text-3xl">Who provides it</h2><p className="mt-4 text-lg"><Link className="inline" href={`/team#${who.id}`}>{who.name}</Link>, {who.role} <Sample show={who.sample} /></p><p className="muted">{who.qualification} ({who.countryQualified}). GDC No. {who.sample ? "sample" : who.gdcNumber}</p><p className="muted mt-4">{who.sample ? "Clinical review: to be completed by the clinic before launch." : `Clinically reviewed by ${who.name}, ${ukDate(clinic.lastUpdated)}.`} <Sample show={who.sample} /></p></div>}
        <div><h2 className="!text-3xl">Related treatments</h2><div className="mt-4"><TLinks slugs={t.related} /></div></div></div></section>
      <Enquiry topic={topicFor(t.slug, t.group)} treatment={t.name} />
    </>
  );
}
