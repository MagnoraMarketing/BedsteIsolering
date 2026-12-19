import type { MetadataRoute } from "next";
import { allowIndexing, site } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const isProd = allowIndexing;
  return {
    rules: isProd ? [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/tak"] }] : [{ userAgent: "*", disallow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
