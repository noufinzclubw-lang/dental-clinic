"use client";
import { useEffect, useRef, useState } from "react";
import { toE164, isEmail } from "@/lib/phone";
import { track, TrackLink } from "./client";

const TOPICS = ["Check-up", "Emergency", "Implants", "Straightening", "Cosmetic", "Hygiene", "Nervous patient", "Something else"];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
type Data = { topic: string; treatment: string; patient: string; care: string; days: string[]; time: string; name: string; phone: string; email: string; contact: string; message: string; privacy: boolean; marketing: boolean; website: string };
type Props = { topic?: string; treatment?: string; mixed: boolean; phone: string; phoneE164: string; emergency: string; replyTime: string; openDays: string[] };
type TS = Window & { turnstile?: { render: (e: HTMLElement, o: object) => string; reset: (id?: string) => void } };
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function EnquiryForm({ topic = "", treatment = "", mixed, phone, phoneE164, emergency, replyTime, openDays }: Props) {
  const [step, setStep] = useState(1), [d, setD] = useState<Data>({ topic, treatment, patient: "", care: "", days: [], time: "", name: "", phone: "", email: "", contact: "", message: "", privacy: false, marketing: false, website: "" });
  const [err, setErr] = useState<Record<string, string>>({}), [state, setState] = useState<"idle" | "sending" | "done" | "failed">("idle"), [note, setNote] = useState(""), [token, setToken] = useState("");
  const head = useRef<HTMLHeadingElement>(null), form = useRef<HTMLFormElement>(null), ts = useRef<HTMLDivElement>(null), moved = useRef(false);
  const up = (p: Partial<Data>) => { setD((x) => ({ ...x, ...p })); setErr((e) => { const n = { ...e }; Object.keys(p).forEach((k) => delete n[k]); return n; }); };
  useEffect(() => { if (moved.current) head.current?.focus(); }, [step, state]);
  useEffect(() => {
    if (step !== 3 || !SITE_KEY || !ts.current) return;
    const el = ts.current, w = window as TS, go = () => { if (!el.childElementCount) w.turnstile?.render(el, { sitekey: SITE_KEY, callback: setToken, "expired-callback": () => setToken("") }); };
    if (w.turnstile) return go();
    const s = document.createElement("script"); s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"; s.onload = go; document.head.append(s);
  }, [step]);

  const check = (n: number) => {
    const e: Record<string, string> = {};
    if (n === 1 && !d.topic) e.topic = "Please choose the closest option.";
    if (n === 2) { if (!d.patient) e.patient = "Please tell us if you have been here before."; if (mixed && !d.care) e.care = "Please choose one. You can change your mind later."; }
    if (n === 3) {
      if (d.name.trim().length < 2) e.name = "Please enter your full name.";
      if (!toE164(d.phone)) e.phone = "Please enter a UK number, such as 07700 900123.";
      if (!isEmail(d.email.trim())) e.email = "Please check your email address. It should look like name@example.co.uk.";
      if (!d.contact) e.contact = "Please choose how you would like us to reply.";
      if (!d.privacy) e.privacy = "Please confirm that you have read the privacy notice.";
      if (SITE_KEY && !token) e.turnstile = "Please wait for the security check to finish.";
    }
    setErr(e);
    const k = Object.keys(e)[0]; if (k) requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[name="${k}"]`)?.focus());
    return !k;
  };
  const move = (n: number) => { if (n > step && !check(step)) return; moved.current = true; setErr({}); setStep(n); track("form_step", { step: String(n) }); };
  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault(); if (step < 3) return move(step + 1); if (!check(3)) return;
    setState("sending");
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...d, phone: toE164(d.phone), token }), signal: AbortSignal.timeout(20000) });
      const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error);
      moved.current = true; setNote(j.demo ? "This is a demonstration site, so nothing was sent." : ""); setState("done"); track("form_sent", { topic: d.topic });
    } catch (e) { setNote(e instanceof Error && e.message && r429(e.message) ? e.message : ""); setState("failed"); (window as TS).turnstile?.reset(); setToken(""); }
  };
  const E = ({ k }: { k: string }) => (err[k] ? <p id={`e-${k}`} className="err">{err[k]}</p> : null);
  const aria = (k: string) => ({ "aria-invalid": !!err[k] || undefined, "aria-describedby": err[k] ? `e-${k}` : undefined });
  const radios = (k: "topic" | "patient" | "care" | "time" | "contact", legend: string, opts: string[], optional = false) => (
    <fieldset className="mt-8" aria-describedby={err[k] ? `e-${k}` : undefined}><legend className="font-medium">{legend}{optional && <span className="muted font-normal"> (optional)</span>}</legend>
      <div className="mt-3 flex flex-wrap gap-2.5">{opts.map((o) => <label key={o} className="choice"><input type="radio" name={k} value={o} checked={d[k] === o} onChange={() => up({ [k]: o })} /><span>{o}</span></label>)}</div><E k={k} /></fieldset>);
  const text = (k: "name" | "phone" | "email", label: string, type: string, ac: string) => (
    <div className="mt-7"><label htmlFor={`f-${k}`} className="font-medium">{label}</label><input id={`f-${k}`} name={k} type={type} autoComplete={ac} required className="field block" value={d[k]} onChange={(e) => up({ [k]: e.target.value })} {...aria(k)} /><E k={k} /></div>);

  if (state === "done") return (
    <div role="status"><h3 ref={head} tabIndex={-1} className="!text-3xl outline-none">Thank you, {d.name.split(" ")[0]}.</h3>
      <p className="mt-4">We have your enquiry about {(d.treatment || d.topic).toLowerCase()}. {replyTime}, by {d.contact === "Email" ? "email" : d.contact === "Phone" ? "phone" : "WhatsApp"}, to suggest a time. Nothing is booked until you agree it.</p>
      {note && <p className="mt-4 font-medium">{note}</p>}<p className="mt-4">If anything changes or you are in pain, call <a className="inline" href={`tel:${phoneE164}`}>{phone}</a>.</p></div>);

  return (
    <form ref={form} onSubmit={submit} noValidate aria-label="Enquiry form">
      <p className="muted">Step {step} of 3</p>
      <h3 ref={head} tabIndex={-1} className="mt-1 !text-3xl outline-none">{["How can we help?", "About your visit", "Your details"][step - 1]}</h3>
      {step === 1 && <>{d.treatment && <p className="mt-4">You are asking about <strong className="font-medium">{d.treatment}</strong>. <button type="button" className="inline min-h-11" onClick={() => up({ treatment: "" })}>Clear</button></p>}
        {radios("topic", "Choose the closest option", TOPICS)}
        <div aria-live="polite">{d.topic === "Emergency" && <div className="mt-8 border-l-2 border-pine bg-mist p-5"><p className="font-medium">Please call instead of using this form.</p><TrackLink event="phone_click" href={`tel:${phoneE164}`} className="btn mt-3">Call {phone}</TrackLink><p className="mt-4">{emergency}</p></div>}</div></>}
      {step === 2 && <>{radios("patient", "Have you been here before?", ["New patient", "Existing patient"])}{mixed && radios("care", "Private or NHS care?", ["Private", "NHS", "Not sure"])}
        <fieldset className="mt-8"><legend className="font-medium">Preferred days <span className="muted font-normal">(optional)</span></legend><div className="mt-3 flex flex-wrap gap-2.5">{DAYS.filter((x) => openDays.includes(x)).map((o) => <label key={o} className="choice"><input type="checkbox" name="days" checked={d.days.includes(o)} onChange={() => up({ days: d.days.includes(o) ? d.days.filter((x) => x !== o) : [...d.days, o] })} /><span>{o}</span></label>)}</div></fieldset>
        {radios("time", "Time of day", ["Morning", "Afternoon", "Either"], true)}</>}
      {step === 3 && <>{text("name", "Full name", "text", "name")}<div className="grid gap-x-8 sm:grid-cols-2">{text("phone", "UK phone number", "tel", "tel")}{text("email", "Email", "email", "email")}</div>
        {radios("contact", "How should we reply?", ["Phone", "Email", "WhatsApp"])}
        <div className="mt-8"><label htmlFor="f-message" className="font-medium">Message <span className="muted font-normal">(optional)</span></label><textarea id="f-message" rows={3} maxLength={1000} className="field block" value={d.message} onChange={(e) => up({ message: e.target.value })} aria-describedby="msg-help" /><p id="msg-help" className="muted mt-2 text-base">Please don&apos;t include detailed medical information here.</p></div>
        <div aria-hidden className="absolute -left-[9999px]"><label>Leave this empty<input tabIndex={-1} autoComplete="off" name="website" value={d.website} onChange={(e) => up({ website: e.target.value })} /></label></div>
        <label className="mt-7 flex min-h-11 items-start gap-3"><input type="checkbox" name="privacy" required checked={d.privacy} onChange={(e) => up({ privacy: e.target.checked })} className="mt-1 h-6 w-6 shrink-0 accent-[var(--pine)]" {...aria("privacy")} /><span>I have read the <a className="inline" href="/privacy" target="_blank">privacy notice</a> (required)</span></label><E k="privacy" />
        <label className="mt-3 flex min-h-11 items-start gap-3"><input type="checkbox" name="marketing" checked={d.marketing} onChange={(e) => up({ marketing: e.target.checked })} className="mt-1 h-6 w-6 shrink-0 accent-[var(--pine)]" /><span>Send me occasional news from the practice by email (optional)</span></label>
        <div ref={ts} className="mt-5" /><E k="turnstile" /></>}
      <div role="alert">{state === "failed" && <p className="mt-6 border-l-2 border-[#9b2c1f] pl-4">{note || "Sorry, your enquiry did not go through."} Your answers are still here, so please try again or call <a className="inline" href={`tel:${phoneE164}`}>{phone}</a>.</p>}</div>
      <div className="mt-9 flex flex-wrap items-center gap-3">
        {step > 1 && <button type="button" className="btn btn-line" onClick={() => move(step - 1)}>Back</button>}
        <button type="submit" className="btn min-w-40" disabled={state === "sending"} aria-busy={state === "sending"}>{state === "sending" ? "Sending…" : step < 3 ? "Continue" : state === "failed" ? "Try again" : "Send enquiry"}</button>
      </div>
    </form>
  );
}
const r429 = (m: string) => m.startsWith("Too many");
