import type { Project } from "@prisma/client";
import { prisma } from "@/lib/db";

export type ProjectImage = { url: string; alt: string; kind: "foer" | "efter" | "under" };
export const IMAGE_KIND_LABEL: Record<ProjectImage["kind"], string> = { foer: "Før", efter: "Efter", under: "Undervejs" };

export function projectImages(p: Pick<Project, "images">): ProjectImage[] {
  if (!Array.isArray(p.images)) return [];
  return (p.images as unknown[]).flatMap((x) => {
    const i = x as Partial<ProjectImage>;
    return typeof i?.url === "string" && /^(https:\/\/|\/)/.test(i.url)
      ? [{ url: i.url, alt: typeof i.alt === "string" ? i.alt : "", kind: i.kind === "foer" || i.kind === "efter" ? i.kind : "under" }]
      : [];
  });
}

/** Første før- og efterbillede – bruges til sammenligningsslideren */
export function beforeAfter(p: Pick<Project, "images">) {
  const imgs = projectImages(p);
  return { images: imgs, before: imgs.find((i) => i.kind === "foer"), after: imgs.find((i) => i.kind === "efter"), cover: imgs.find((i) => i.kind === "efter") ?? imgs[0] };
}

/** Udgivne opgaver – kun med kundens samtykke. Uden database vises ingen (tom liste). */
export async function getPublishedProjects(opts: { service?: string; areaSlug?: string; featured?: boolean; take?: number } = {}) {
  try {
    return await prisma.project.findMany({
      where: {
        published: true,
        customerConsent: true,
        ...(opts.service ? { services: { has: opts.service } } : {}),
        ...(opts.areaSlug ? { areaSlug: opts.areaSlug } : {}),
        ...(opts.featured ? { featured: true } : {}),
      },
      orderBy: [{ completedAt: { sort: "desc", nulls: "last" } }, { createdAt: "desc" }],
      take: opts.take,
    });
  } catch {
    return [];
  }
}

export async function getPublishedProject(slug: string) {
  try {
    return await prisma.project.findFirst({ where: { slug, published: true, customerConsent: true } });
  } catch {
    return null;
  }
}

/** Servicesidens sti → ydelse, så siden kan vise relevante opgaver */
export function serviceFromPath(path: string) {
  if (path.startsWith("/hulmursisolering")) return "hulmur";
  if (path.startsWith("/loftisolering")) return "loft";
  if (path.startsWith("/efterisolering")) return "efterisolering";
  return undefined;
}
