import type { MetadataRoute } from "next";
import { demo, siteUrl } from "@/lib/site";
// In demo mode pages stay crawlable, so that search engines can read the noindex tag.
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, ...(demo ? {} : { sitemap: `${siteUrl}/sitemap.xml` }) }; }
