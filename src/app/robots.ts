import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Until 2026-11-29 the site had no robots.txt of its own. Cloudflare's managed
// "content signals" preamble was served on its own, with no rules and no
// Sitemap line, and Google had never discovered the funding guide (URL
// Inspection: "URL is unknown to Google"). Cloudflare still prepends its
// preamble to this file.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
