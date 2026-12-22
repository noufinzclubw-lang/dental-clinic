import { clinic, meta, dentistLd, emergencyText } from "@/lib/site";
import { PageHead, Visit, Enquiry } from "@/components/sections";
import { Ld, Phone, WhatsApp } from "@/components/ui";
export const metadata = meta(`Contact Our Dentists in ${clinic.city}`, `Call ${clinic.phoneDisplay}, message or visit ${clinic.name} in ${clinic.city}. Opening hours, parking, transport and enquiry form.`, "/contact");
export default function Page() { return <><Ld data={dentistLd} /><PageHead title="Contact us" trail={[["Contact", "/contact"]]} answer={`To book with ${clinic.name} in ${clinic.city}, call ${clinic.phoneDisplay}, send a WhatsApp message or complete the form below. ${clinic.replyTime}. If you are in pain, please phone, because it is the quickest way to reach us.`}><Phone /><WhatsApp /><a className="link pl-2" href={`mailto:${clinic.email}`}>{clinic.email}</a></PageHead>
  <div className="wrap pb-16"><p className="max-w-none border-l-4 border-pine bg-mist p-6">{emergencyText}</p></div><Enquiry /><Visit heading="Find us" /></>; }
