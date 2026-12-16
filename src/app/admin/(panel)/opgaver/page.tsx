import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/db";
import { SERVICE_LABEL } from "@/lib/lead-status";

export default async function ProjectsAdmin({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { saved } = await searchParams;
  const projects = await prisma.project.findMany({ orderBy: [{ published: "asc" }, { completedAt: { sort: "desc", nulls: "first" } }, { createdAt: "desc" }] });
  return (
    <div className="max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-sans text-2xl font-semibold text-forest-900">Udførte opgaver</h1>
        <Link href="/admin/opgaver/ny" className="btn-dark !py-2 text-sm"><Plus size={16} /> Ny opgave</Link>
      </div>
      <p className="mt-2 max-w-3xl text-sm text-stone-700">Før/efter-cases vises på /udfoerte-opgaver, på forsiden (markeret som fremhævet), på områdesiden og på den relevante serviceside. En opgave kan kun udgives, når kunden har givet samtykke til billeder og omtale.</p>
      {saved && <p role="status" className="mt-4 rounded-xl bg-forest-100 px-4 py-3 text-sm text-forest-800">Opgaven er gemt.</p>}
      <div className="card mt-5 divide-y divide-forest-900/5">
        {projects.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <Link href={`/admin/opgaver/${p.id}`} className="font-semibold text-forest-900 hover:underline">{p.title}</Link>
              <p className="text-sm text-stone-700">{p.city} · {p.services.map((s) => SERVICE_LABEL[s] ?? s).join(", ")}{p.featured ? " · fremhævet" : ""}</p>
            </div>
            <div className="flex items-center gap-3 text-sm">
              {!p.customerConsent && <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-800">Mangler samtykke</span>}
              <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${p.published ? "bg-forest-100 text-forest-800" : "bg-sand-200 text-stone-700"}`}>{p.published ? "Udgivet" : "Kladde"}</span>
              {p.published && <Link href={`/udfoerte-opgaver/${p.slug}`} target="_blank" className="text-forest-600 hover:underline">Vis</Link>}
            </div>
          </div>
        ))}
        {projects.length === 0 && <p className="p-5 text-stone-700">Ingen opgaver endnu. Tilføj den første med knappen ovenfor.</p>}
      </div>
    </div>
  );
}
