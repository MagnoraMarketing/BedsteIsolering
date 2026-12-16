"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";
import type { ProjectImage } from "@/lib/projects";

const slugify = (s: string) =>
  s.toLowerCase().replace(/æ/g, "ae").replace(/ø/g, "oe").replace(/å/g, "aa").normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 90);

const int = z.coerce.number().int().min(0).max(100000).optional();
const txt = (max: number) => z.string().trim().max(max).optional();
const schema = z.object({
  title: z.string().trim().min(5, "Titel mangler").max(140),
  slug: txt(90),
  summary: z.string().trim().min(20, "Resumé skal være mindst 20 tegn").max(400),
  body: txt(10000),
  city: z.string().trim().min(2, "By mangler").max(60),
  areaSlug: txt(40),
  houseType: txt(60),
  yearBuilt: z.coerce.number().int().min(1600).max(2100).optional(),
  services: z.array(z.enum(["hulmur", "loft", "efterisolering"])).min(1, "Vælg mindst én ydelse"),
  wallAreaM2: int, atticAreaM2: int, insulationMm: int,
  material: txt(80), durationText: txt(60), priceText: txt(80), savingsText: txt(120),
  energyBefore: z.enum(["A2020", "A2015", "A2010", "B", "C", "D", "E", "F", "G"]).optional(),
  energyAfter: z.enum(["A2020", "A2015", "A2010", "B", "C", "D", "E", "F", "G"]).optional(),
  quote: txt(600), quoteAuthor: txt(80),
  completedAt: z.coerce.date().optional(),
  featured: z.boolean(), published: z.boolean(), customerConsent: z.boolean(),
  images: z.string().max(10000).optional(),
});

export type ProjectFormState = { error?: string } | undefined;

/** Billeder: én pr. linje – "før|efter|undervejs  URL  Alt-tekst" adskilt af | */
function parseImages(src?: string): ProjectImage[] | string {
  if (!src?.trim()) return [];
  const out: ProjectImage[] = [];
  for (const [n, line] of src.split("\n").map((l) => l.trim()).filter(Boolean).entries()) {
    const [k, url, ...alt] = line.split("|").map((x) => x.trim());
    const kind = ({ før: "foer", foer: "foer", efter: "efter", undervejs: "under", under: "under" } as const)[k?.toLowerCase() as "før"];
    if (!kind) return `Billede ${n + 1}: start linjen med før, efter eller undervejs`;
    if (!/^(https:\/\/|\/)\S+$/.test(url ?? "")) return `Billede ${n + 1}: URL skal starte med https:// eller /`;
    out.push({ kind, url, alt: alt.join(" | ").slice(0, 200) });
  }
  return out.slice(0, 20);
}

function revalidate(slug: string, areaSlug?: string | null) {
  revalidatePath("/udfoerte-opgaver");
  revalidatePath(`/udfoerte-opgaver/${slug}`);
  if (areaSlug) revalidatePath(`/isolering/${areaSlug}`);
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
}

export async function saveProject(id: string | null, _prev: ProjectFormState, form: FormData): Promise<ProjectFormState> {
  await requireAdmin();
  const get = (k: string) => { const v = form.get(k); return v == null || String(v).trim() === "" ? undefined : String(v); };
  const parsed = schema.safeParse({
    title: get("title"), slug: get("slug"), summary: get("summary"), body: get("body"), city: get("city"), areaSlug: get("areaSlug"),
    houseType: get("houseType"), yearBuilt: get("yearBuilt"), services: form.getAll("services").map(String),
    wallAreaM2: get("wallAreaM2"), atticAreaM2: get("atticAreaM2"), insulationMm: get("insulationMm"), material: get("material"),
    durationText: get("durationText"), priceText: get("priceText"), savingsText: get("savingsText"),
    energyBefore: get("energyBefore"), energyAfter: get("energyAfter"), quote: get("quote"), quoteAuthor: get("quoteAuthor"),
    completedAt: get("completedAt"), featured: form.get("featured") === "on", published: form.get("published") === "on",
    customerConsent: form.get("customerConsent") === "on", images: get("images"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { images: imgSrc, slug: rawSlug, ...d } = parsed.data;
  const images = parseImages(imgSrc);
  if (typeof images === "string") return { error: images };
  // Billeder og kundens historie må kun vises med kundens samtykke
  if (d.published && !d.customerConsent) return { error: "Opgaven kan kun udgives, når kunden har givet samtykke til billeder og omtale." };
  if (d.quote && !d.customerConsent) return { error: "Kundecitater kræver kundens samtykke." };
  const slug = slugify(rawSlug || `${d.title} ${d.city}`);
  if (!slug) return { error: "Ugyldig URL (slug)" };
  const clash = await prisma.project.findUnique({ where: { slug } });
  if (clash && clash.id !== id) return { error: `URL'en /udfoerte-opgaver/${slug} er allerede i brug` };

  const data = {
    ...d, slug, images,
    body: d.body ?? null, areaSlug: d.areaSlug ?? null, houseType: d.houseType ?? null, yearBuilt: d.yearBuilt ?? null,
    wallAreaM2: d.wallAreaM2 ?? null, atticAreaM2: d.atticAreaM2 ?? null, insulationMm: d.insulationMm ?? null, material: d.material ?? null,
    durationText: d.durationText ?? null, priceText: d.priceText ?? null, savingsText: d.savingsText ?? null,
    energyBefore: d.energyBefore ?? null, energyAfter: d.energyAfter ?? null, quote: d.quote ?? null, quoteAuthor: d.quoteAuthor ?? null,
    completedAt: d.completedAt ?? null,
  };
  const old = id ? await prisma.project.findUnique({ where: { id } }) : null;
  const saved = id ? await prisma.project.update({ where: { id }, data }) : await prisma.project.create({ data });
  revalidate(saved.slug, saved.areaSlug);
  if (old && (old.slug !== saved.slug || old.areaSlug !== saved.areaSlug)) revalidate(old.slug, old.areaSlug);
  redirect(`/admin/opgaver?saved=${saved.id}`);
}

export async function deleteProject(id: string) {
  await requireAdmin();
  const p = await prisma.project.delete({ where: { id } });
  revalidate(p.slug, p.areaSlug);
  redirect("/admin/opgaver");
}

/** Upload af billede til Vercel Blob (kun når BLOB_READ_WRITE_TOKEN er sat). Returnerer den offentlige URL. */
export async function uploadProjectImage(form: FormData): Promise<{ url?: string; error?: string }> {
  await requireAdmin();
  if (!process.env.BLOB_READ_WRITE_TOKEN) return { error: "Billedupload er ikke sat op (BLOB_READ_WRITE_TOKEN mangler)." };
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Vælg et billede." };
  if (!/^image\/(jpeg|png|webp|avif)$/.test(file.type)) return { error: "Kun JPG, PNG, WebP eller AVIF." };
  if (file.size > 8 * 1024 * 1024) return { error: "Billedet må højst fylde 8 MB." };
  const { put } = await import("@vercel/blob");
  const ext = file.type.split("/")[1].replace("jpeg", "jpg");
  const blob = await put(`opgaver/${Date.now()}.${ext}`, file, { access: "public", addRandomSuffix: true, contentType: file.type });
  return { url: blob.url };
}
