import { ImageResponse } from "next/og";
import { clinic, treatments, fill } from "@/lib/site";
import { articles } from "@/content/articles";
export const dynamic = "force-static"; export const dynamicParams = false;
const pages: Record<string, string> = { default: `Dentistry, at your pace.`, ...Object.fromEntries(treatments.map((t) => [t.slug, fill(t.h1 ?? t.name)])), ...Object.fromEntries(articles.map((a) => [a.slug, a.title])) };
export const generateStaticParams = () => Object.keys(pages).map((slug) => ({ slug }));
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params, t = clinic.theme;
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: t.pine, color: t.paper, padding: 80 }}><div style={{ fontSize: 34, color: t.accent }}>{clinic.name}</div><div style={{ fontSize: 84, lineHeight: 1.05, maxWidth: 950 }}>{pages[slug]}</div><div style={{ fontSize: 30 }}>{`${clinic.city}  ${clinic.phoneDisplay}`}</div></div>, { width: 1200, height: 630 });
}
