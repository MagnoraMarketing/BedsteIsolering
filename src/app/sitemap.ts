import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { servicePages } from "@/content/pages";
import { areas } from "@/content/areas";
import { CATEGORIES, getPublishedPosts } from "@/lib/blog";
import { getPublishedProjects } from "@/lib/projects";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const u = (p: string) => `${site.url}${p}`;
  const [posts, projects] = await Promise.all([getPublishedPosts(), getPublishedProjects()]);
  return [
    { url: u("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: u("/prisberegner"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...servicePages.map((p) => ({ url: u(p.path), lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: u("/isolering"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    ...areas.map((a) => ({ url: u(`/isolering/${a.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: u("/viden"), lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    ...CATEGORIES.map((c) => ({ url: u(`/viden/kategori/${c.slug}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.5 })),
    ...posts.map((p) => ({ url: u(`/viden/${p.slug}`), lastModified: p.updatedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...(projects.length
      ? [
          { url: u("/udfoerte-opgaver"), lastModified: projects[0].updatedAt, changeFrequency: "weekly" as const, priority: 0.7 },
          ...projects.map((p) => ({ url: u(`/udfoerte-opgaver/${p.slug}`), lastModified: p.updatedAt, changeFrequency: "yearly" as const, priority: 0.6 })),
        ]
      : []),
    { url: u("/om-os"), lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: u("/kontakt"), lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: u("/privatlivspolitik"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: u("/cookiepolitik"), lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
