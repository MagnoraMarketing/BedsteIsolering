import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";
import { getPublishedProjects } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";

/** Udvalgte udførte opgaver. Vises kun, når der findes udgivne opgaver med kundens samtykke. */
export async function ProjectsStrip({
  service, areaSlug, featured, title = "Udførte opgaver", intro, className = "py-16 md:py-24",
}: { service?: string; areaSlug?: string; featured?: boolean; title?: string; intro?: string; className?: string }) {
  let projects = await getPublishedProjects({ service, areaSlug, featured, take: 3 });
  if (projects.length === 0 && featured) projects = await getPublishedProjects({ take: 3 });
  if (projects.length === 0) return null;
  return (
    <section className={className}>
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow"><Camera size={14} /> Før & efter</p>
            <h2 className="mt-3 text-3xl text-forest-900 md:text-4xl">{title}</h2>
            {intro && <p className="mt-2 max-w-2xl text-stone-700">{intro}</p>}
          </div>
          <Link href={service ? `/udfoerte-opgaver?ydelse=${service}` : "/udfoerte-opgaver"} className="btn-ghost">Se alle opgaver <ArrowRight size={16} /></Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {projects.map((p) => <ProjectCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}
