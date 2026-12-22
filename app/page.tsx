import Link from "next/link";
import { preload } from "react-dom";
import fs from "node:fs";
import path from "node:path";
import { clinic, meta, careWords, hasNhs, hasPrivate, homeFaqs, dentistLd, faqLd, groups, inGroup, tHref, team, fee, plans, reviews, gbp, treatment, treatments, demo } from "@/lib/site";
import { PORTRAIT } from "@/lib/film";
import { Film, type Step } from "@/components/film";
import { Orbit, TeamStage, Reels } from "@/components/showcase";
import { Clip, PauseButton } from "@/components/motion";
import { Today } from "@/components/client";
import { Book, WhatsApp, Pic, Sample, Faqs, Ld } from "@/components/ui";
import { Enquiry, Visit } from "@/components/sections";

export const metadata = meta(`Dentist in ${clinic.city}`, `Friendly dental practice in ${clinic.city} offering check-ups, hygiene, implants, clear aligners and emergency care. ${clinic.acceptingNewPatients ? "New patients welcome. " : ""}Call ${clinic.phoneDisplay}.`, "");
const count = (d: string) => { try { return fs.readdirSync(path.join(process.cwd(), "public/film", d)).filter((f) => /^f_\d{4}\.webp$/.test(f)).length; } catch { return 0; } };
const frames = { desktop: count("desktop"), mobile: count("mobile"), large: count("large") };

const steps: Step[] = [
  { name: "Talk", title: "First, a conversation", text: "Tell your dentist what brings you in, and what you would rather avoid.", link: ["Your first visit", "/your-first-visit"], alt: "Dentist talking with a patient in the chair" },
  { name: "Image", title: "A closer look", text: "X-rays are taken only when they would help, and we tell you why.", link: ["Our technology", "/technology"], alt: "Dental X-ray being taken of a relaxed patient" },
  { name: "Understand", title: "See what we see", text: "We go through the picture together, in plain English.", alt: "Dentist and patient looking at a dental X-ray together" },
  { name: "Plan", title: "Weigh up your options", text: "Handle the models, compare the choices and take home written costs.", link: ["Fee guide", "/fees"], alt: "Patient holding a dental model while the dentist explains it" },
  { name: "Treat", title: "Care at your pace", text: "Raise a hand and we stop. Hold the mirror if you like to follow along.", link: ["Help with nerves", tHref("nervous-patients")], alt: "Patient holding a mirror while the dentist works" },
  { name: "Smile", title: "Back to your day", text: "Leave knowing what was done, what comes next and who to call.", alt: "Woman smiling outdoors" },
].map((s, i) => ({ ...s, link: s.link as [string, string] | undefined, img: `/img/step-${i + 1}.webp` }));

const Head = ({ children, sub }: { children: React.ReactNode; sub?: string }) => <div className="rv mx-auto max-w-3xl text-center"><h2>{children}</h2>{sub && <p className="muted mx-auto mt-5 max-w-[52ch] text-lg">{sub}</p>}</div>;

export default function Home() {
  preload("/img/hero-m.webp", { as: "image", fetchPriority: "high", media: PORTRAIT } as never);
  preload("/img/hero.webp", { as: "image", fetchPriority: "high", media: `not all and ${PORTRAIT}` } as never);
  const exam = hasPrivate ? fee("exam") : undefined;
  const facts: [React.ReactNode, React.ReactNode][] = [[careWords, "Dental care for adults and children"], [`${treatments.length} treatments`, "From check-ups to implants"], ...(exam ? [[<>From {gbp(exam.from)}</>, <>New patient examination <Sample show={exam.sample} /></>] as [React.ReactNode, React.ReactNode]] : []), [clinic.acceptingNewPatients ? "New patients welcome" : "Call to join our list", <Today key="t" hours={clinic.hours} />]];
  const featured = ["dental-implants", "clear-aligners", "composite-bonding"].map((s) => treatment(s)!);
  const six = hasPrivate ? ["exam", "hygiene", "filling", "crown", "aligners", "implant"].map((i) => fee(i)).filter((f) => !!f) : [];
  const Review = ({ r, hide }: { r: (typeof reviews)[number]; hide?: boolean }) => <figure aria-hidden={hide || undefined} className="card mr-5 flex w-[min(80vw,24rem)] shrink-0 flex-col justify-between p-7"><blockquote className="serif text-xl leading-snug">{r.quote}</blockquote><figcaption className="muted mt-6 text-base">{r.name}, {r.url && !hide ? <a className="inline" href={r.url}>{r.source}</a> : r.source} <Sample show={r.sample} /></figcaption></figure>;
  return (
    <>
      <Ld data={dentistLd} /><Ld data={faqLd(homeFaqs)} />
      <section data-hero className={`on-dark relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-white lg:items-center ${demo ? "-mt-8" : ""}`}>
        <Clip hero name="hero" alt="Dentist welcoming a patient into a bright, modern treatment room" className="hero-zoom" /><div className="hero-shade" />
        <div className="wrap relative pb-14 pt-32 lg:pb-16"><div className="hero-in max-w-[43rem]">
          <h1>Dentistry, <em className="block">at your pace.</em></h1>
          <p className="mt-6 max-w-[46ch] text-lg lg:text-xl">{careWords} dental care in {clinic.city}, from check-ups and hygiene to implants and clear aligners.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Book className="btn btn-light" /><WhatsApp /></div>
          <dl className="glass mt-10 grid grid-cols-2 gap-x-6 gap-y-5 p-5 lg:mt-12 lg:p-6">{facts.map(([a, b], i) => <div key={i}><dt className="serif text-xl leading-tight text-accent lg:text-2xl">{a}</dt><dd className="mt-1 text-base leading-snug">{b}</dd></div>)}</dl>
        </div></div>
        <PauseButton className="absolute right-[clamp(1.25rem,4vw,2.5rem)] bottom-1 text-base underline underline-offset-4 lg:bottom-6" />
      </section>

      <section className="sec"><div className="wrap"><div className="rv mx-auto max-w-4xl text-center"><h2>A dental practice in {clinic.city} <em>for the whole family</em></h2>
        <p className="muted mx-auto mt-7 text-lg leading-relaxed lg:text-xl">{clinic.name} is {{ private: "a private", nhs: "an NHS", mixed: "a private and NHS" }[clinic.care]} dental practice on {clinic.address.line1.replace(/^\d+\s*/, "")}, {clinic.city} {clinic.address.postcode}. We look after adults and children, with check-ups, hygiene, fillings, implants, clear aligners and urgent care. {hasNhs && !clinic.nhsPlacesOpen ? "Ask us about the NHS waiting list. " : ""}To book, call {clinic.phoneDisplay}, message us on WhatsApp or use the enquiry form on this page.</p></div></div></section>

      {team.length > 0 && <section aria-labelledby="team-h"><div className="wrap pb-12"><div className="rv text-center"><h2 id="team-h">Meet <em>the team</em></h2><Link className="link mt-2" href="/team">Full profiles</Link></div></div>
        <TeamStage people={team.map((m) => ({ id: m.id, name: m.name, role: m.role, bio: m.bio, photo: m.photo, sample: demo && !!m.sample, creds: `${m.qualification} (${m.countryQualified})`, gdc: `GDC No. ${m.sample ? "sample" : m.gdcNumber}`, initials: m.name.split(" ").map((w) => w[0]).slice(0, 2).join("") }))} /></section>}

      <div className="sec"><div className="wrap"><Head sub="Scroll through a visit, from the first question to the walk home. You can stop and ask at any point.">Your visit, <em>step by step.</em></Head></div></div>
      <Film steps={steps} frames={frames} title="Your visit" />
      <noscript><style>{`.film{height:auto}.film-stage{position:static;height:auto;overflow:visible}.film-item{position:relative;min-height:80vh}.film-img{display:block!important}.film-text{opacity:1!important;background:rgb(8 20 26/.85);padding:1rem}.film-text a{pointer-events:auto!important}.film-shade,.film-ui,.film canvas{display:none}`}</style></noscript>

      {reviews.length > 0 && <section id="after-film" className="sec overflow-hidden"><Head>What <em>patients say</em></Head><div className="marquee-w mt-12"><div className="marquee">{[0, 1, 2, 3].map((k) => reviews.map((r, i) => <Review key={`${k}-${i}`} r={r} hide={k > 0} />))}</div></div></section>}

      <section id={reviews.length ? undefined : "after-film"} className="sec mist"><div className="wrap"><Head sub="Choose an area of care to see what it covers.">Six areas of care. <em>One practice.</em></Head>
        <Orbit groups={groups.map((g) => ({ id: g.id, name: g.name, line: g.line, video: g.video, alt: g.alt, items: inGroup(g.id).map((t) => [t.name, tHref(t.slug)] as [string, string]) }))} /></div></section>

      <section className="sec"><div className="wrap"><Head>Treatments people <em>ask about most</em></Head><ul className="mt-14 grid gap-5 lg:grid-cols-3">{featured.map((t, i) => { const f = hasPrivate ? fee(t.fee) : undefined; return (
        <li key={t.slug} className={`rv relative isolate flex min-h-[33rem] max-w-none flex-col justify-end overflow-hidden rounded-[18px] bg-ink p-7 text-white ${["", "d1", "d2"][i]}`}><Clip name={["scan", "model", "light"][i]} /><span className="absolute inset-0 bg-[linear-gradient(0deg,rgb(8_20_26/.96),rgb(8_20_26/.82)_42%,rgb(8_20_26/.05)_78%)]" />
          <div className="relative"><h3 className="!text-[2rem]">{t.name}</h3><p className="mt-2">{["A new root and crown for a missing tooth, without altering the teeth beside it.", "Removable trays that move teeth in small, planned steps.", "Resin shaped by hand to repair a chip or close a small gap."][i]}</p>
            <dl className="mt-5 text-base">{f && <div className="flex justify-between border-t border-white/25 py-2.5"><dt>From</dt><dd>{gbp(f.from)}{i === 2 && " per tooth"} <Sample show={f.sample} /></dd></div>}<div className="flex justify-between border-t border-white/25 py-2.5"><dt>Typical visits</dt><dd>{t.visits}</dd></div></dl><Link className="link" href={tHref(t.slug)}>About {t.name.toLowerCase()}</Link></div></li>); })}</ul></div></section>

      <section className="sec mist overflow-hidden"><div className="wrap mb-12"><Head sub="Start with what is bothering you.">What <em>brings you in?</em></Head></div><Reels items={[
        { title: "I'm in pain", text: "Urgent appointments and what to do now", href: tHref("emergency-dentist"), video: "xray" }, { title: "A broken tooth", text: "Crowns and repairs", href: tHref("crowns"), video: "irrigate" }, { title: "A missing tooth", text: "Implants, bridges and dentures", href: tHref("dental-implants"), video: "denture" },
        { title: "Crooked teeth", text: "Aligners and braces", href: tHref("clear-aligners"), video: "model" }, { title: "Whiter teeth", text: "Prescribed by a dentist", href: tHref("teeth-whitening"), video: "smile" }, { title: "I'm nervous", text: "Go at a pace that suits you", href: tHref("nervous-patients"), video: "calm" }]} /></section>

      <section className="sec"><div className="wrap grid12 items-center"><div className="rv lg:col-span-7"><Pic src="/img/step-1.webp" alt="Dentist pausing to talk with a patient before starting" ratio="aspect-[4/3]" /></div>
        <div className="rv d1 lg:col-span-5"><h2>Nervous? <em>Start with a chat.</em></h2><p className="muted mt-6 text-lg">You do not have to explain yourself or sit in the dental chair on day one. Bring someone with you, choose a stop signal and go only as far as feels manageable.</p><Link href={tHref("nervous-patients")} className="btn mt-8">Help for nervous patients</Link></div></div></section>

      {six.length > 0 && <section className="dark on-dark sec"><div className="wrap grid12"><div className="rv lg:col-span-7"><h2>Fees <em>at a glance</em></h2><table className="mt-8"><caption className="sr-only">Common fees</caption><tbody>{six.map((f) => <tr key={f.id}><th scope="row">{f.treatment} <Sample show={f.sample} /></th><td className="!pr-0 !text-right whitespace-nowrap tabular-nums">from {gbp(f.from)}</td></tr>)}</tbody></table><Link href="/fees" className="link mt-5">See the full fee guide</Link></div>
        {plans.length > 0 && <div className="glass rv d1 self-center p-8 lg:col-span-4 lg:col-start-9"><h3 className="!text-3xl">Membership from {gbp(plans[0].monthly)} a month <Sample show={plans[0].sample} /></h3><p className="mt-4">{plans[0].includes.join(", ")}.</p><Link href="/membership" className="link mt-3">Compare plans</Link></div>}</div></section>}

      <section className="sec mist"><div className="wrap grid12 items-start"><div className="rv lg:sticky lg:top-28 lg:col-span-4"><h2>Asked before <em>a first visit</em></h2><p className="muted mt-5">Something else on your mind? Just ask.</p><div className="mt-6"><WhatsApp /></div></div><div className="rv d1 lg:col-span-8"><Faqs items={homeFaqs} /><Link href="/faqs" className="link mt-2">More questions</Link></div></div></section>
      <Visit /><Enquiry />
    </>
  );
}
