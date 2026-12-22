import { notFound } from "next/navigation";
import { clinic, meta, team, personLd } from "@/lib/site";
import { PageHead, Team, Enquiry } from "@/components/sections";
import { Ld } from "@/components/ui";
export const metadata = team.length ? meta(`Meet Our Dental Team in ${clinic.city}`, `Meet the dentists and hygienist at ${clinic.name} in ${clinic.city}, with roles, qualifications and GDC registration.`, "/team") : {};
export default function Page() { if (!team.length) notFound(); return <>{team.map((m) => <Ld key={m.id} data={personLd(m)} />)}<PageHead title="Meet the team" trail={[["Meet the team", "/team"]]} answer={`These are the clinicians who care for patients at ${clinic.name} in ${clinic.city}. For each person, we list their role, qualification, the country where it was awarded and their General Dental Council number, which you can check on the public register.`} />
  <div className="wrap pb-16"><Team /><p className="mt-16">Check registration at <a className="inline" href="https://www.gdc-uk.org">gdc-uk.org</a>. The word &quot;specialist&quot; is used only for people on a GDC specialist list.</p></div><Enquiry /></>; }
