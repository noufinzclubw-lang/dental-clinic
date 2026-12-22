import type { MetadataRoute } from "next";
import { siteUrl, clinic, treatments, tHref, nav, legal, areas } from "@/lib/site";
import { articles } from "@/content/articles";
export default function sitemap(): MetadataRoute.Sitemap {
  const p = new Set(["", "/treatments", "/new-patients", "/contact", ...treatments.map((t) => tHref(t.slug)), ...Object.values(nav).flat().map(([, h]) => h), ...legal.map(([, h]) => h), ...areas.map((a) => `/areas/${a.slug}`), ...articles.map((a) => `/advice/${a.slug}`)]);
  return [...p].map((u) => ({ url: siteUrl + u, lastModified: clinic.lastUpdated }));
}
