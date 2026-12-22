import { clinic, meta, fees, gbp, demo, hasNhsCharges, hasPrivate } from "@/lib/site";
import { SimplePage } from "@/components/simple-page";
import { FeeTable } from "@/components/client";
import Link from "next/link";
export const metadata = meta(`Dental Fees in ${clinic.city}`, `Clear dental fees in ${clinic.city}: check-ups, hygiene, fillings, crowns, implants and membership plans.`, "/fees");
export default function Page() { return <SimplePage wide title="Fee guide" trail={[["Fee guide", "/fees"]]} answer={`${hasPrivate ? `These are private fees at ${clinic.name} in ${clinic.city}.` : `This page explains costs at ${clinic.name} in ${clinic.city}.`} Each one is a starting price, because the final cost depends on what your examination shows. You will receive a written plan with costs before any treatment begins, and nothing is added without asking you first.`}>
  {fees.length > 0 && hasPrivate ? <FeeTable demo={demo} rows={fees.map((f) => ({ category: f.category, treatment: f.treatment, price: gbp(f.from), note: f.note, sample: f.sample }))} /> : <p>Please call <a className="inline" href={`tel:${clinic.phoneE164}`}>{clinic.phoneDisplay}</a> for current fees.</p>}
  <p className="mt-10">{hasNhsCharges && <Link className="link mr-6" href="/nhs-charges">NHS charges</Link>}<Link className="link" href="/ways-to-pay">Ways to pay</Link></p></SimplePage>; }
