import type { Metadata } from "next";
import { clinic, type Fee } from "@/config/clinic";
import { treatmentsA } from "@/content/treatments-a";
import { treatmentsB } from "@/content/treatments-b";
import type { GroupId } from "@/content/types";

export { clinic };
export const demo = clinic.demoMode;
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const hasNhs = clinic.care !== "private";
export const hasPrivate = clinic.care !== "nhs";
export const hasNhsCharges = hasNhs && clinic.nation === "England";
export const careWords = { private: "Private", nhs: "NHS", mixed: "Private and NHS" }[clinic.care];

/** Sample items are visible in demo mode only. */
export const live = <T extends { sample?: boolean }>(items: T[]) => items.filter((i) => demo || !i.sample);
export const team = live(clinic.team);
export const fees = live(clinic.fees);
export const plans = live(clinic.membership);
export const reviews = live(clinic.reviews);
export const areas = live(clinic.areas);
export const cases = clinic.cases;
export const finance = clinic.finance.enabled && !!clinic.finance.lenderDisclosure;

export const gbp = (n: number) => "£" + n.toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0 });
export const fee = (id?: string): Fee | undefined => fees.find((f) => f.id === id);
export const ukDate = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/** Replaces {tokens} in content with config values. */
export const fill = (s: string, feeId?: string) => {
  const f = fee(feeId);
  return s
    .replace(/ and fees from \{fee\}/g, f ? ` and fees from ${gbp(f.from)}` : " and fees")
    .replaceAll("{city}", clinic.city).replaceAll("{clinic}", clinic.name).replaceAll("{phone}", clinic.phoneDisplay);
};

export const treatments = [...treatmentsA, ...treatmentsB].map((t) =>
  clinic.services.sedation ? t : { ...t, anaesthetic: t.anaesthetic.replace(/, with sedation considered/, "") });
export const treatment = (slug: string) => treatments.find((t) => t.slug === slug);
export const groups: { id: GroupId; name: string; line: string; video: string; image: string; alt: string }[] = [
  { id: "general", name: "General & preventive", line: "Look after what you have.", video: "closeup", image: "/img/closeup.webp", alt: "Close view of a dental examination with a mirror" },
  { id: "cosmetic", name: "Cosmetic", line: "Small changes, carefully considered.", video: "light", image: "/img/light.webp", alt: "Dentist setting a tooth-coloured material with a blue curing light" },
  { id: "straightening", name: "Straightening", line: "Gradual movement, clearly planned.", video: "model", image: "/img/model.webp", alt: "Dentist showing a patient a model of teeth" },
  { id: "implants", name: "Implants & surgery", line: "A new root, given time to settle.", video: "tools", image: "/img/tools.webp", alt: "Gloved hand choosing an instrument in a treatment room" },
  { id: "restore", name: "Replace & restore", line: "Rebuild strength and shape.", video: "denture", image: "/img/denture.webp", alt: "Dentist and patient looking at a denture model together" },
  { id: "urgent", name: "Urgent & supportive care", line: "Help when you need it, at your pace.", video: "child", image: "/img/child.webp", alt: "Young child in a dental chair playing with a model of teeth" },
];
export const inGroup = (id: GroupId) => treatments.filter((t) => t.group === id);
/** Lower-cases a treatment name mid-sentence, keeping initials such as TMJ. */
export const lower = (s: string) => s.replace(/\b[A-Z](?=[a-z])/g, (c) => c.toLowerCase());
export const tHref = (slug: string) => `/treatments/${slug}`;

export const nav = {
  "New Patients": [["Your first visit", "/your-first-visit"], ["Nervous patients", tHref("nervous-patients")], ["Refer a patient", "/refer-a-patient"], ["FAQs", "/faqs"]],
  "Fees & Plans": [["Fee guide", "/fees"], ...(hasNhsCharges ? [["NHS charges", "/nhs-charges"]] : []), ...(plans.length ? [["Membership plans", "/membership"]] : []), ["Ways to pay", "/ways-to-pay"]],
  About: [["The practice", "/about"], ...(team.length ? [["Meet the team", "/team"]] : []), ["Technology", "/technology"], ...(cases.length ? [["Smile gallery", "/smile-gallery"]] : []), ...(reviews.length ? [["Reviews", "/reviews"]] : []), ["Advice", "/advice"]],
} as unknown as Record<string, [string, string][]>;
export const legal: [string, string][] = [["Complaints", "/complaints"], ["Privacy", "/privacy"], ["Cookies", "/cookies"], ["Terms", "/terms"], ["Accessibility", "/accessibility"]];

export const regulator = {
  England: { name: "Care Quality Commission", short: "CQC", url: "https://www.cqc.org.uk" },
  Scotland: { name: "Healthcare Improvement Scotland", short: "HIS", url: "https://www.healthcareimprovementscotland.scot" },
  Wales: { name: "Healthcare Inspectorate Wales", short: "HIW", url: "https://www.hiw.org.uk" },
  "Northern Ireland": { name: "Regulation and Quality Improvement Authority", short: "RQIA", url: "https://www.rqia.org.uk" },
}[clinic.nation];

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([clinic.address.line1, clinic.address.city, clinic.address.postcode].join(", "))}`;
export const wa = (topic?: string) => `https://wa.me/${clinic.whatsappE164}?text=${encodeURIComponent(topic ? `Hello ${clinic.name}, I'd like to ask about ${topic}.` : `Hello ${clinic.name}, I'd like to ask about an appointment.`)}`;

export const careSentence = {
  private: `${clinic.name} provides private dental care. You will always see the fee before you decide.`,
  nhs: `${clinic.name} provides NHS dental care. ${clinic.nhsPlacesOpen ? "NHS places are open at the moment." : "NHS places are full at the moment, so please call to ask about the waiting list."}`,
  mixed: `Yes, ${clinic.name} offers both. ${clinic.nhsPlacesOpen ? "NHS places are open at the moment, and private appointments are available." : "NHS places are full at the moment. Private appointments are available, and you can call to ask about the NHS waiting list."}`,
}[clinic.care];
export const emergencyText = "If you have swelling that affects your breathing, swallowing or vision, or bleeding that will not stop, call 999 or go to A&E. When we are closed, contact NHS 111.";

const plan = plans[0];
export const homeFaqs: [string, string][] = [
  ...(clinic.acceptingNewPatients ? [["Are you taking on new patients?", `Yes, ${clinic.name} is welcoming new patients in ${clinic.city}. Call ${clinic.phoneDisplay}, message us on WhatsApp or send the enquiry form, and we will offer you the next suitable appointment.`]] : []),
  [clinic.care === "private" ? "Is the practice private?" : "Do you offer NHS and private dentistry?", careSentence],
  ...(fee("exam") && hasPrivate ? [["How much does a check-up cost?", `A private new patient examination at ${clinic.name} costs from ${gbp(fee("exam")!.from)}. We tell you about any extra costs, such as X-rays, before we go ahead.`]] : []),
  ["Can I get an emergency appointment?", `Call ${clinic.phoneDisplay} as early as you can. We keep time for urgent problems where possible. If we are closed, contact NHS 111. For swelling that affects breathing or swallowing, call 999.`],
  ["I'm nervous about the dentist. Can you help?", "Yes. Tell us when you book, and we will allow extra time. You can bring someone with you, agree a stop signal and simply have a conversation on your first visit."],
  ...(plan || finance ? [["Can I spread the cost of treatment?", [plan && `Membership starts from ${gbp(plan.monthly)} a month and covers routine visits, with a discount on treatment.`, finance && `Finance is available, subject to status. ${clinic.finance.lenderDisclosure}`, "Longer treatment can often be planned in stages."].filter(Boolean).join(" ")]] : []),
] as [string, string][];

export function meta(title: string, description: string, path: string, og = "default"): Metadata {
  const full = `${title} | ${clinic.name}`;
  return {
    title: { absolute: full }, description,
    alternates: { canonical: siteUrl + path },
    openGraph: { title: full, description, url: siteUrl + path, siteName: clinic.name, locale: "en_GB", type: "website", images: [{ url: `${siteUrl}/og/${og}`, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image" },
  };
}

/* ---------- Structured data ---------- */
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export const expandDays = (s: string) => { const [a, b] = s.split(" to "); return b ? DAYS.slice(DAYS.indexOf(a), DAYS.indexOf(b) + 1) : [a]; };
export const dentistLd = {
  "@context": "https://schema.org", "@type": "Dentist", "@id": siteUrl + "/#dentist", name: clinic.name, url: siteUrl, image: `${siteUrl}/og/default`,
  telephone: clinic.phoneE164, email: clinic.email,
  address: { "@type": "PostalAddress", streetAddress: clinic.address.line1, addressLocality: clinic.address.city, postalCode: clinic.address.postcode, addressCountry: clinic.address.country },
  geo: { "@type": "GeoCoordinates", latitude: clinic.geo.lat, longitude: clinic.geo.lng },
  openingHoursSpecification: clinic.hours.filter((h) => !h.closed).map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: expandDays(h.days), opens: h.open, closes: h.close })),
  areaServed: clinic.areaServed,
  ...(Object.values(clinic.social).some(Boolean) ? { sameAs: Object.values(clinic.social).filter(Boolean) } : {}),
};
export const faqLd = (faqs: [string, string][]) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
export const personLd = (m: (typeof team)[number]) => ({ "@context": "https://schema.org", "@type": "Person", name: m.name, jobTitle: m.role, description: m.bio, worksFor: { "@id": siteUrl + "/#dentist" }, hasCredential: m.qualification });
