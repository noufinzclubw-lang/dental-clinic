// Run after `npm run build`:  npm run check            (links, titles, structured data, wording)
//                             npm run check -- Alder Manchester 0161   (also searches for leftover words)
import fs from "node:fs"; import path from "node:path";
const root = ".next/server/app", files = fs.readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith(".html") && !f.startsWith("_"));
const url = (f) => "/" + f.replace(/\\/g, "/").replace(/\.html$/, "").replace(/^index$/, "");
const pages = new Map(files.map((f) => [url(f), fs.readFileSync(path.join(root, f), "utf8")]));
for (const [u, h] of pages) if (/<title>Page not found<\/title>|NEXT_HTTP_ERROR_FALLBACK;404/.test(h)) pages.delete(u); // hidden pages return 404
const decode = (s) => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const text = (h) => decode(h.replace(/<(script|style|noscript)[\s\S]*?<\/\1>/g, " ").replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));
const bad = [], warn = [], titles = new Map(), descs = new Map(), ext = new Set(), leftovers = process.argv.slice(2);
const banned = /\b(the best|no\. ?1|painless(?! clicking)|guaranteed|perfect smile|permanent results|botox|botulinum|anti-wrinkle|outstanding|lorem ipsum|coming soon)\b/i;
for (const [u, h] of pages) {
  const title = decode(h.match(/<title>(.*?)<\/title>/)?.[1] ?? ""), desc = decode(h.match(/<meta name="description" content="(.*?)"/)?.[1] ?? ""), t = text(h), main = text(h.match(/<main[\s\S]*<\/main>/)?.[0] ?? "");
  if ((h.match(/<h1[\s>]/g) ?? []).length !== 1) bad.push(`${u}: needs exactly one h1`);
  if (!desc || desc.length > 160) bad.push(`${u}: description length ${desc.length}`);
  if (title.length > 65) warn.push(`${u}: title is ${title.length} characters`);
  if (titles.has(title)) bad.push(`${u}: same title as ${titles.get(title)}`); titles.set(title, u);
  if (descs.has(desc)) bad.push(`${u}: same description as ${descs.get(desc)}`); descs.set(desc, u);
  if (!h.includes('rel="canonical"')) bad.push(`${u}: no canonical`);
  const b = main.match(banned); if (b) bad.push(`${u}: wording "${b[0]}"`);
  if (/\{(city|clinic|phone|fee)\}|undefined|NaN/.test(t)) bad.push(`${u}: unfilled token`);
  for (const w of leftovers) if (h.includes(w)) bad.push(`${u}: contains "${w}"`);
  for (const m of h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) try { const j = JSON.parse(m[1]); if (!j["@type"]) bad.push(`${u}: JSON-LD without a type`); if (j["@type"] === "FAQPage") for (const q of j.mainEntity) if (!t.includes(q.name.replace(/\s+/g, " "))) bad.push(`${u}: FAQ not visible: ${q.name}`); } catch { bad.push(`${u}: invalid JSON-LD`); }
  for (const m of h.matchAll(/<a [^>]*href="(.*?)"/g)) { const l = decode(m[1]); if (/^https?:/.test(l)) { if (!l.includes("wa.me")) ext.add(l); continue; } if (/^(tel|mailto):/.test(l)) continue; const [p, id] = l.split("#"), target = pages.get(p || u); if (!target) bad.push(`${u}: broken link ${l}`); else if (id && !target.includes(`id="${id}"`)) bad.push(`${u}: missing anchor ${l}`); }
  for (const m of h.matchAll(/<img[^>]*?>/g)) if (!/ alt="/.test(m[0])) bad.push(`${u}: image without alt`);
  if (u.startsWith("/treatments/")) { const n = main.split("Tell us what you need.")[0].split(" ").length; if (n < 600) warn.push(`${u}: ${n} words`); }
}
if (process.env.EXTERNAL) await Promise.all([...ext].map(async (l) => { try { const r = await fetch(l, { signal: AbortSignal.timeout(15000), headers: { "User-Agent": "Mozilla/5.0" } }); if (r.status === 404 || r.status === 410 || r.status >= 500) bad.push(`external ${r.status}: ${l}`); else if (r.status >= 400) warn.push(`external ${r.status} (may block scripts): ${l}`); } catch (e) { warn.push(`external no answer: ${l}`); } }));
if (!pages.size) bad.push("no built pages found: run npm run build first");
console.log(`${pages.size} pages checked`); if (warn.length) console.log("Warnings:\n  " + warn.join("\n  ")); if (bad.length) { console.log("Problems:\n  " + bad.join("\n  ")); process.exit(1); } console.log("No problems found");
