import { NextResponse } from "next/server";
import { clinic } from "@/config/clinic";
import { toE164, isEmail } from "@/lib/phone";

// Per-instance limit. For strict limits across serverless instances, back this with Redis or a Vercel Firewall rule.
const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now(), list = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (hits.size > 5000) hits.clear();
  list.push(now); hits.set(ip, list); return list.length > 5;
};
const str = (v: unknown, n = 200) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const line = (v: unknown, n = 200) => str(v, n).replace(/[\r\n]+/g, " ");
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return fail("Too many enquiries from this connection. Please wait a few minutes.", 429);
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return fail("Invalid request", 400);
  if (str(b.website)) return NextResponse.json({ ok: true }); // honeypot
  const phone = toE164(str(b.phone, 30)), email = line(b.email), name = line(b.name, 120), topic = line(b.topic, 60);
  if (!phone || !isEmail(email) || name.length < 2 || !topic || b.privacy !== true) return fail("Please check your details", 422);

  if (process.env.TURNSTILE_SECRET_KEY) {
    const v = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY, response: str(b.token, 3000), remoteip: ip }) }).then((r) => r.json()).catch(() => null);
    if (!v?.success) return fail("Security check failed", 403);
  }
  const data = {
    topic, treatment: line(b.treatment, 80), patient: line(b.patient, 40), care: line(b.care, 40), days: Array.isArray(b.days) ? b.days.map((x) => line(x, 12)).slice(0, 7).join(", ") : "",
    time: line(b.time, 20), name, phone, email, contact: line(b.contact, 20), message: str(b.message, 1000), marketingConsent: b.marketing === true ? "Yes" : "No", receivedAt: new Date().toISOString(),
  };
  const { RESEND_API_KEY: key, ENQUIRY_FROM: from, ENQUIRY_TO: to, CRM_WEBHOOK_URL: crm } = process.env;
  if (!key || !from) return clinic.demoMode ? NextResponse.json({ ok: true, demo: true }) : fail("Email is not set up", 503);
  try {
    const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, signal: AbortSignal.timeout(10000),
      body: JSON.stringify({ from, to: [to || clinic.email], reply_to: email, subject: `Website enquiry: ${topic}`, text: Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n") }) });
    if (!r.ok) { console.error("Enquiry email failed with status", r.status); return fail("Could not send", 502); } // never log contents
  } catch { console.error("Enquiry email failed: network"); return fail("Could not send", 502); }
  if (crm) await fetch(crm, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), signal: AbortSignal.timeout(5000) }).catch(() => console.error("CRM webhook failed"));
  return NextResponse.json({ ok: true });
}
