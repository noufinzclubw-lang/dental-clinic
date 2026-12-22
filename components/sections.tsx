import Link from "next/link";
import { clinic, team, demo, emergencyText, expandDays, mapLink, regulator, treatments, groups, inGroup, nav, legal, tHref, lower, ukDate, areas, siteUrl } from "@/lib/site";
import { EnquiryForm } from "./enquiry-form";
import { Clip, PauseButton } from "./motion";
import { MapEmbed, CookieButton } from "./client";
import { Phone, WhatsApp, Sample, Crumbs, Ld } from "./ui";

export const Hours = () => <dl className="max-w-sm">{clinic.hours.map((h) => <div key={h.days} className="flex justify-between gap-4 border-b border-[var(--line)] py-2"><dt>{h.days}</dt><dd className="tabular-nums">{h.closed ? "Closed" : `${h.open} to ${h.close}`}</dd></div>)}</dl>;

export function Enquiry({ topic, treatment }: { topic?: string; treatment?: string }) {
  return (
    <section id="enquiry" className="dark on-dark relative isolate overflow-hidden" aria-labelledby="enq-h"><Clip name="tools" /><div className="absolute inset-0 bg-ink/80" /><div className="wrap sec relative grid12">
      <div className="lg:col-span-5"><h2 id="enq-h">Tell us what you need. <em>We will take it from there.</em></h2><p className="muted mt-5">Three short steps. {clinic.replyTime}.</p>
        <div className="mt-6 flex flex-wrap gap-3"><Phone className="btn btn-line" /><WhatsApp topic={treatment && lower(treatment)} /></div><div className="mt-8"><Hours /></div></div>
      <div className="card form-card p-6 text-ink sm:p-10 lg:col-span-7"><EnquiryForm topic={topic} treatment={treatment} mixed={clinic.care === "mixed"} phone={clinic.phoneDisplay} phoneE164={clinic.phoneE164} emergency={emergencyText} replyTime={clinic.replyTime} openDays={clinic.hours.filter((h) => !h.closed).flatMap((h) => expandDays(h.days))} /></div>
    </div></section>
  );
}
export const Visit = ({ heading = "Visit us" }: { heading?: string }) => (
  <section className="sec"><div className="wrap grid12 items-start">
    <div className="lg:col-span-7"><MapEmbed {...clinic.geo} name={clinic.name} link={mapLink} /></div>
    <div className="lg:col-span-5"><h2>{heading}</h2><address className="mt-5 not-italic">{clinic.name}<br />{clinic.address.line1}<br />{clinic.address.city} {clinic.address.postcode}</address>
      <div className="mt-6"><Hours /></div>
      <dl className="mt-6 space-y-4">{([["Parking", clinic.visit.parking], ["Public transport", clinic.visit.transport], ["Step-free access", clinic.visit.access]] as const).map(([a, b]) => <div key={a}><dt className="font-medium">{a}</dt><dd className="muted">{b}</dd></div>)}</dl></div>
  </div></section>
);
const initials = (n: string) => n.replace(/^Dr\.? /, "").split(" ").map((w) => w[0]).slice(0, 2).join("");
export const Team = () => (
  <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{team.map((m, i) => (
    <li key={m.id} id={m.id} className={i % 2 ? "lg:mt-16" : ""}>
      {m.photo ? <img src={m.photo} alt={`${m.name}, ${m.role}`} width={600} height={750} loading="lazy" className="aspect-[4/5] w-full rounded-[3px] object-cover" /> : <div aria-hidden className="serif flex aspect-[4/5] items-end rounded-[18px] bg-accent/45 p-6 text-7xl text-pine">{initials(m.name)}</div>}
      <h3 className="mt-4">{m.name} <Sample show={m.sample} /></h3><p>{m.role}</p>
      <p className="muted mt-2 text-base">{m.qualification} ({m.countryQualified})<br />GDC No. {m.sample ? "sample" : m.gdcNumber}{m.specialistList && <><br />GDC specialist list: {m.specialistList}</>}</p><p className="muted mt-3 text-base">{m.bio}</p>
    </li>))}</ul>
);
export function PageHead({ title, answer, trail, children, video }: { video?: string; title: string; answer: string; trail: [string, string][]; children?: React.ReactNode }) {
  return <><Ld data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", "/"], ...trail].map(([name, h], i) => ({ "@type": "ListItem", position: i + 1, name, item: siteUrl + (h === "/" ? "" : h) })) }} />
    <div className={video ? "on-dark relative isolate overflow-hidden bg-ink text-paper" : ""}>{video && <><Clip name={video} className="hero-zoom" /><div className="hero-shade" /></>}<div className={`wrap relative ${video ? "head-dark flex flex-col justify-end pb-14 pt-6 lg:min-h-[36rem] lg:pb-20" : "pb-12 pt-6 lg:pb-16"}`}><Crumbs trail={trail} /><h1 className={`mt-6 max-w-[16ch] ${video ? "lg:mt-auto lg:pt-10" : ""}`}>{title}</h1><p className="mt-6 max-w-[60ch] text-lg leading-relaxed lg:text-xl">{answer}</p>{children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}</div></div></>;
}
export function Footer() {
  const col = (t: string, items: [string, string][]) => <div key={t}><h2 className="!text-lg">{t}</h2><ul className="mt-2">{items.map(([n, h]) => <li key={h}><Link href={h} className="muted block py-1.5 text-base hover:underline">{n}</Link></li>)}</ul></div>;
  return (
    <footer className="dark pb-24 lg:pb-0"><div className="wrap pt-16">
      <div className="grid12"><div className="lg:col-span-4">
        {clinic.logo.light ? <img src={clinic.logo.light} alt={clinic.name} height={44} loading="lazy" className="h-auto max-h-11 w-auto max-w-[230px]" /> : <p className="serif text-2xl">{clinic.name}</p>}
        <address className="muted mt-6 not-italic">{clinic.address.line1}, {clinic.address.city} {clinic.address.postcode}<br /><a className="inline-block py-1 hover:underline" href={`tel:${clinic.phoneE164}`}>{clinic.phoneDisplay}</a><br /><a className="inline-block py-1 hover:underline" href={`mailto:${clinic.email}`}>{clinic.email}</a><br /><a className="inline-block py-1 underline underline-offset-4" href={mapLink} target="_blank" rel="noopener">Map and directions</a></address></div>
        <div className="muted text-base lg:col-span-4"><Hours /></div>
        <div className="muted text-base lg:col-span-4"><p>{{ private: "A private dental practice.", nhs: "An NHS dental practice.", mixed: "A practice offering private and NHS care." }[clinic.care]}</p>
          <p className="mt-3">Our dental professionals are regulated by the <a className="underline underline-offset-4" href="https://www.gdc-uk.org">General Dental Council</a>. The practice is regulated by {clinic.regulatorUrl ? <a className="underline underline-offset-4" href={clinic.regulatorUrl}>{regulator.name}</a> : <a className="underline underline-offset-4" href={regulator.url}>{regulator.name}</a>}{demo && " (sample wording)"}.</p>
          {Object.entries(clinic.social).some(([, v]) => v) && <p className="mt-3 flex gap-4">{Object.entries(clinic.social).filter(([, v]) => v).map(([k, v]) => <a key={k} className="capitalize underline underline-offset-4" href={v}>{k}</a>)}</p>}</div></div>
      <nav aria-label="Footer" className="rule mt-14 grid grid-cols-2 gap-x-6 gap-y-10 pt-10 md:grid-cols-3 lg:grid-cols-5">
        {groups.map((g) => col(g.name, inGroup(g.id).map((t) => [t.name, tHref(t.slug)])))}{Object.entries(nav).map(([k, v]) => col(k, v))}
        {areas.length > 0 && col("Areas we serve", areas.map((a) => [a.name, `/areas/${a.slug}`]))}</nav>
      <div className="rule muted mt-12 flex flex-wrap items-center gap-x-6 py-6 text-base">{legal.map(([n, h]) => <Link key={h} href={h} className="py-2 hover:underline">{n}</Link>)}<CookieButton className="min-h-11 hover:underline" /><PauseButton className="hover:underline" />
        <p className="w-full pt-3">Stock footage from Mixkit. People shown are models, not patients or members of our team.</p>
        <p className="w-full pt-3">© {clinic.lastUpdated.slice(0, 4)} {clinic.legalName}{demo ? " (sample)" : ""}. Company number {clinic.companyNumber}. Website last updated {ukDate(clinic.lastUpdated)}.</p></div>
    </div></footer>
  );
}
export const topicsMap = Object.fromEntries(treatments.map((t) => [t.slug, lower(t.name)]));
