import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Trash2 } from "lucide-react";
import { prisma } from "@/lib/db";
import { areas } from "@/content/areas";
import { IMAGE_KIND_LABEL, projectImages } from "@/lib/projects";
import { saveProject, deleteProject } from "../actions";
import { ProjectForm } from "../ProjectForm";

export default async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "ny";
  const p = isNew ? null : await prisma.project.findUnique({ where: { id } });
  if (!isNew && !p) notFound();
  const imagesText = p ? projectImages(p).map((i) => [IMAGE_KIND_LABEL[i.kind].toLowerCase(), i.url, i.alt].filter(Boolean).join(" | ")).join("\n") : "";
  return (
    <div className="max-w-5xl">
      <Link href="/admin/opgaver" className="inline-flex items-center gap-1.5 text-sm text-stone-700 hover:text-forest-900"><ArrowLeft size={15} /> Alle opgaver</Link>
      <h1 className="mb-5 mt-3 font-sans text-2xl font-semibold text-forest-900">{isNew ? "Ny opgave" : "Redigér opgave"}</h1>
      <ProjectForm
        action={saveProject.bind(null, p?.id ?? null)}
        project={p ? { ...p, completedAt: p.completedAt ? p.completedAt.toISOString().slice(0, 10) : "", imagesText } : undefined}
        areas={areas.map((a) => ({ slug: a.slug, name: a.name }))}
        blobUpload={Boolean(process.env.BLOB_READ_WRITE_TOKEN)}
      />
      {p && (
        <form action={deleteProject.bind(null, p.id)} className="mt-6">
          <button className="inline-flex items-center gap-2 text-sm font-semibold text-red-700 hover:underline"><Trash2 size={15} /> Slet opgave</button>
        </form>
      )}
    </div>
  );
}
