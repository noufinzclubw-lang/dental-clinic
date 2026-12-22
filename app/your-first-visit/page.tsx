import Link from "next/link";
import { clinic, meta, fee, gbp, hasPrivate, tHref } from "@/lib/site";
import { SimplePage } from "@/components/simple-page";
export const metadata = meta(`Your First Visit in ${clinic.city}`, `What happens at your first dental visit in ${clinic.city}: what to bring, how long it takes, what it costs and how to prepare.`, "/your-first-visit");
export default function Page() { const f = fee("exam"); return (
  <SimplePage title="Your first visit" trail={[["Your first visit", "/your-first-visit"]]} answer={`Your first visit to ${clinic.name} in ${clinic.city} takes around 40 minutes. You will complete a short medical history, talk with your dentist, have a full examination and leave with a written plan. No treatment is started without your agreement, and you can bring someone with you.`}>
    <h2>Before you arrive</h2><p>Bring a list of your medicines, your glasses if you use them, and any denture, retainer or night guard. Please arrive ten minutes early. If mobility, hearing, language or anxiety make visits harder, tell us beforehand so that we can prepare.</p>
    <h2>On the day</h2><ol><li>Check in at reception and confirm your medical history.</li><li>Tell your dentist what brings you in and what you would like to avoid.</li><li>Have your teeth, gums, bite and mouth examined. X-rays are taken only if they would help.</li><li>Look at the findings together and ask questions.</li><li>Take home a written plan with costs and an order of priority.</li></ol>
    <h2>What it costs</h2><p>{f && hasPrivate ? `A private new patient examination costs from ${gbp(f.from)}. ` : ""}If we suggest X-rays or anything else, you will know the price first. <Link href="/fees">See the fee guide</Link>.</p>
    <h2>After you leave</h2><p>Take as long as you like to think. Call or email with questions, or ask for a second conversation. If you would rather start with a chat, read about <Link href={tHref("nervous-patients")}>support for nervous patients</Link>.</p>
  </SimplePage>); }
