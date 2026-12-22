import Link from "next/link";
import { clinic, meta, groups, inGroup, tHref } from "@/lib/site";
import { PageHead, Enquiry } from "@/components/sections";
export const metadata = meta(`Dental Treatments in ${clinic.city}`, `All dental treatments in ${clinic.city}: check-ups, cosmetic care, straightening, implants, crowns, dentures and urgent help.`, "/treatments");
export default function Page() {
  return <><PageHead title="Treatments" answer={`${clinic.name} in ${clinic.city} offers six areas of care, from routine check-ups to implants and urgent appointments. Each page explains what happens, who it may not suit, the risks, the alternatives and the cost. If you are not sure what you need, book a check-up and we will work it out together.`} trail={[["Treatments", "/treatments"]]} />
    <div className="wrap pb-24">{groups.map((g) => <section key={g.id} className="rule grid12 py-12"><div className="lg:col-span-5"><h2>{g.name}</h2><p className="muted mt-2">{g.line}</p></div><ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7">{inGroup(g.id).map((t) => <li key={t.slug}><Link className="link text-xl" href={tHref(t.slug)}>{t.name}</Link></li>)}</ul></section>)}</div><Enquiry /></>;
}
