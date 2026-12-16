import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { getPublishedProjects } from "@/lib/projects";
import { SERVICE_LABEL } from "@/lib/lead-status";

export const revalidate = 600;

export async function generateMetadata(): Promise<Metadata> {
  const any = (await getPublishedProjects({ take: 1 })).length > 0;
  return {
    title: "Udførte opgaver – før og efter isolering",
    description: "Se eksempler på hulmursisolering, loftisolering og efterisolering, vi har udført – med før/efter-billeder, husets data og kundens oplevelse.",
    alternates: { canonical: "/udfoerte-opgaver" },
    robots: any ? undefined : { index: false, follow: true },
  };
}

export default async function Page({ searchParams }: { searchParams: Promise<{ ydelse?: string }> }) {
  const { ydelse } = await searchParams;
  const service = ydelse && SERVICE_LABEL[ydelse] ? ydelse : undefined;
  const projects = await getPublishedProjects({ service });
  const filters: [string | undefined, string][] = [[undefined, "Alle"], ...Object.entries(SERVICE_LABEL)];
  return (
    <>
      <section className="bg-cream">
        <div className="container-x py-12 md:py-16">
          <Breadcrumbs items={[{ name: "Udførte opgaver", href: "/udfoerte-opgaver" }]} />
          <h1 className="mt-4 text-4xl text-forest-900 md:text-5xl">Udførte opgaver</h1>
          <p className="mt-3 max-w-2xl text-lg text-stone-700">Rigtige huse, rigtige kunder. Se hvordan opgaverne blev løst – fra boreprøve til færdigt resultat.</p>
          <nav aria-label="Filtrér efter ydelse" className="mt-6 flex flex-wrap gap-2">
            {filters.map(([k, label]) => (
              <Link key={label} href={k ? `/udfoerte-opgaver?ydelse=${k}` : "/udfoerte-opgaver"}
                className={`rounded-full px-4 py-2 text-sm font-medium ${service === k ? "bg-forest-900 text-white" : "bg-white text-forest-900 hover:bg-forest-50"}`}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <section className="container-x py-12 md:py-16">
        {projects.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{projects.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
        ) : (
          <p className="card p-8 text-center text-stone-700">Vi er ved at samle billeder og historier fra vores seneste opgaver. Kig forbi igen snart – eller <Link href="/prisberegner" className="font-semibold text-forest-900 underline">beregn prisen på dit eget hus</Link>.</p>
        )}
      </section>
      <CtaBanner title="Skal dit hus være det næste?" text="Få vurderet dit hus ud fra BBR-data på under et minut." />
    </>
  );
}
