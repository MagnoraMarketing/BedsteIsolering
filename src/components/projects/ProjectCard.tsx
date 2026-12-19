import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Project } from "@prisma/client";
import { beforeAfter } from "@/lib/projects";
import { SERVICE_LABEL } from "@/lib/lead-status";

export function ProjectCard({ p }: { p: Project }) {
  const { cover, before } = beforeAfter(p);
  return (
    <Link href={`/udfoerte-opgaver/${p.slug}`} className="card group flex flex-col overflow-hidden transition hover:-translate-y-1">
      <div className="relative aspect-[4/3] bg-forest-50">
        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover.url} alt={cover.alt || p.title} loading="lazy" className="h-full w-full object-cover" />
        )}
        {before && cover?.kind === "efter" && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-forest-900">Før & efter</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-1.5 text-sm text-stone-700"><MapPin size={14} /> {p.city}{p.yearBuilt ? ` · opført ${p.yearBuilt}` : ""}</p>
        <h3 className="mt-2 font-sans text-lg font-semibold text-forest-900 group-hover:underline">{p.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-stone-700">{p.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.services.map((s) => <span key={s} className="rounded-full bg-forest-50 px-2.5 py-1 text-xs font-medium text-forest-900">{SERVICE_LABEL[s] ?? s}</span>)}
        </div>
      </div>
    </Link>
  );
}
