import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Quote } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { BeforeAfter } from "@/components/projects/BeforeAfter";
import { LabelBadge } from "@/components/calculator/EnergyLabelCard";
import { beforeAfter, getPublishedProject, IMAGE_KIND_LABEL } from "@/lib/projects";
import { SERVICE_LABEL } from "@/lib/lead-status";
import { areas } from "@/content/areas";
import { md } from "@/lib/markdown";

export const revalidate = 600;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getPublishedProject((await params).slug);
  if (!p) return {};
  const cover = beforeAfter(p).cover;
  return {
    title: `${p.title} – ${p.city}`,
    description: p.summary.slice(0, 160),
    alternates: { canonical: `/udfoerte-opgaver/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, images: cover ? [{ url: cover.url, alt: cover.alt }] : undefined },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPublishedProject((await params).slug);
  if (!p) notFound();
  const { images, before, after } = beforeAfter(p);
  const single = after ?? before;
  // Billeder, der ikke allerede indgår i sammenligningen (eller enkeltbilledet) øverst
  const shown = before && after ? [before, after] : [after ?? before];
  const gallery = images.filter((i) => !shown.includes(i));
  const area = areas.find((a) => a.slug === p.areaSlug);
  const facts: [string, string | number | null][] = [
    ["Ydelse", p.services.map((s) => SERVICE_LABEL[s] ?? s).join(", ")],
    ["Hustype", p.houseType],
    ["Opført", p.yearBuilt],
    ["Isoleret areal", [p.wallAreaM2 && `${p.wallAreaM2} m² facade`, p.atticAreaM2 && `${p.atticAreaM2} m² loft`].filter(Boolean).join(" + ") || null],
    ["Isolering", [p.material, p.insulationMm && `${p.insulationMm} mm`].filter(Boolean).join(", ") || null],
    ["Varighed", p.durationText],
    ["Pris", p.priceText],
    ["Forventet besparelse", p.savingsText],
  ];
  return (
    <>
      <section className="bg-cream">
        <div className="container-x py-10 md:py-14">
          <Breadcrumbs items={[{ name: "Udførte opgaver", href: "/udfoerte-opgaver" }, { name: p.title, href: `/udfoerte-opgaver/${p.slug}` }]} />
          <p className="mt-5 flex items-center gap-1.5 text-stone-700"><MapPin size={16} /> {p.city}{p.completedAt ? ` · ${p.completedAt.toLocaleDateString("da-DK", { month: "long", year: "numeric" })}` : ""}</p>
          <h1 className="mt-2 text-4xl text-forest-900 md:text-5xl">{p.title}</h1>
          <p className="mt-3 max-w-3xl text-lg text-stone-700">{p.summary}</p>
        </div>
      </section>

      <section className="container-x grid gap-10 py-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          {before && after ? <BeforeAfter before={before} after={after} /> : single && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={single.url} alt={single.alt || p.title} className="aspect-[4/3] w-full rounded-2xl object-cover" />
          )}
          {p.body && <div className="prose-fair mt-10" dangerouslySetInnerHTML={{ __html: md(p.body) }} />}
          {gallery.length > 0 && (
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {gallery.map((g) => (
                <figure key={g.url}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.url} alt={g.alt || p.title} loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
                  <figcaption className="mt-1.5 text-sm text-stone-700">{IMAGE_KIND_LABEL[g.kind]}{g.alt ? ` – ${g.alt}` : ""}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
        <aside className="space-y-5">
          <div className="card p-6">
            <h2 className="font-sans text-lg font-semibold text-forest-900">Fakta om opgaven</h2>
            <dl className="mt-4 divide-y divide-forest-900/5 text-sm">
              {facts.filter(([, v]) => v != null && v !== "").map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-stone-700">{k}</dt><dd className="text-right font-medium text-forest-900">{v}</dd></div>
              ))}
            </dl>
            {(p.energyBefore || p.energyAfter) && (
              <div className="mt-4 flex items-center gap-3 text-sm">
                <span className="text-stone-700">Energimærke</span>
                {p.energyBefore && <LabelBadge label={p.energyBefore} size="sm" />}
                {p.energyBefore && p.energyAfter && <span aria-hidden>→</span>}
                {p.energyAfter && <LabelBadge label={p.energyAfter} size="sm" />}
              </div>
            )}
          </div>
          {p.quote && (
            <figure className="card bg-forest-950 p-6 text-white">
              <Quote size={22} className="text-clay-300" />
              <blockquote className="mt-3 text-lg">“{p.quote}”</blockquote>
              {p.quoteAuthor && <figcaption className="mt-3 text-sm text-white/70">{p.quoteAuthor}</figcaption>}
            </figure>
          )}
          {area && <Link href={`/isolering/${area.slug}`} className="btn-ghost w-full justify-center">Isolering i {area.name}</Link>}
        </aside>
      </section>
      <CtaBanner title="Ligner dit hus?" text="Få vurderet dit hus ud fra BBR-data – og hør hvad en løsning vil koste." />
    </>
  );
}
