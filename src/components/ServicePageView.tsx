import Link from "next/link";
import { ArrowRight, Calculator as CalcIcon, Check, Phone } from "lucide-react";
import type { ServicePage } from "@/content/types";
import { pageTitles } from "@/content/pages";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProjectsStrip } from "@/components/projects/ProjectsStrip";
import { serviceFromPath } from "@/lib/projects";
import { Faq, faqSchema } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Visual } from "@/components/ui/Visual";
import { Reveal } from "@/components/ui/Reveal";
import { PresentationVideo } from "@/components/ui/PresentationVideo";
import { ContactForm } from "@/components/forms/ContactForm";
import { Calculator } from "@/components/calculator/Calculator";
import { SavingsCalculator } from "@/components/calculator/SavingsCalculator";
import { md } from "@/lib/markdown";
import { serviceSchema } from "@/lib/schema";
import { phoneHref, site } from "@/config/site";

export function ServicePageView({ page }: { page: ServicePage }) {
  const crumbs = page.path.split("/").filter(Boolean).map((_, i, arr) => {
    const href = "/" + arr.slice(0, i + 1).join("/");
    return { name: pageTitles[href] ?? arr[i], href };
  });
  const tel = phoneHref();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream">
        <div className="container-x grid grid-cols-1 items-center gap-10 py-10 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div className="min-w-0 animate-fade-up">
            <Breadcrumbs items={crumbs} />
            <p className="eyebrow mt-6">{page.eyebrow}</p>
            <h1 className="mt-3 text-[2.4rem] leading-[1.08] text-forest-900 md:text-5xl lg:text-[3.4rem]">{page.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-700">{page.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={page.showCalculator ? "#beregner" : "/prisberegner"} className="btn-primary"><CalcIcon size={18} /> {page.cta.button ?? "Beregn din pris"}</Link>
              {tel ? (
                <a href={tel} className="btn-ghost"><Phone size={18} /> {site.phone}</a>
              ) : (
                <Link href="#kontakt" className="btn-ghost">Få vurderet din bolig</Link>
              )}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
            <Visual k={page.illustration} priority />
          </div>
        </div>
        <div className="container-x pb-12">
          <ul className="grid gap-4 md:grid-cols-3">
            {page.highlights.map((h, i) => (
              <Reveal as="li" key={h.title} delay={i * 80} className="flex gap-4 rounded-2xl bg-white/70 p-5 ring-1 ring-forest-900/5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest-800 text-white"><Check size={17} /></span>
                <span>
                  <span className="block font-semibold text-forest-900">{h.title}</span>
                  <span className="block text-sm text-stone-700">{h.text}</span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {page.showCalculator && (
        <section id="beregner" className="container-x py-16">
          <h2 className="mb-8 text-3xl text-forest-900 md:text-4xl">Beregn prisen for dit hus</h2>
          <Calculator embedded sourcePath={page.path} />
        </section>
      )}

      {/* Indhold */}
      <section className="container-x grid gap-12 py-16 md:py-20 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 max-w-3xl">
          {page.showVideo && <PresentationVideo className="mb-12" />}
          <article className="prose-fair">
            {page.sections.map((s) => (
              <Reveal key={s.h2}>
                <h2>{s.h2}</h2>
                <div dangerouslySetInnerHTML={{ __html: md(s.body) }} />
              </Reveal>
            ))}
          </article>
        </div>
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <p className="font-display text-xl text-forest-900">Beregn din pris på 1 minut</p>
            <p className="mt-2 text-sm text-stone-700">Vi henter dit hus' data fra BBR og beregner et vejledende prisinterval – inkl. håndværkerfradrag.</p>
            <Link href="/prisberegner" className="btn-primary mt-4 w-full"><CalcIcon size={17} /> Beregn din pris</Link>
          </div>
          <div className="card p-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-forest-600">Læs også</p>
            <ul className="mt-3 space-y-2">
              {page.related.map((r) => (
                <li key={r}>
                  <Link href={r} className="group flex items-center justify-between gap-3 rounded-xl px-2 py-2 text-[15px] font-medium text-forest-900 hover:bg-forest-50">
                    {pageTitles[r] ?? r} <ArrowRight size={16} className="text-forest-400 transition group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {page.showSavings && (
        <section id="besparelse" className="bg-cream py-16 md:py-20">
          <div className="container-x">
            <h2 className="text-3xl text-forest-900 md:text-4xl">Beregn din besparelse</h2>
            <p className="mt-3 max-w-2xl text-stone-700">Juster tallene, så de passer til dit hus. Beregningen bruger samme forudsætninger som vores prisberegner.</p>
            <div className="mt-8"><SavingsCalculator /></div>
          </div>
        </section>
      )}

      <ProjectsStrip service={serviceFromPath(page.path)} title="Eksempler fra vores opgaver" className="bg-forest-50/50 py-16" />

      <section className="container-x py-16">
        <h2 className="mb-8 text-3xl text-forest-900 md:text-4xl">Ofte stillede spørgsmål</h2>
        <Faq items={page.faq} />
      </section>

      <section id="kontakt" className="container-x pb-4">
        <div className="card grid gap-10 p-6 md:p-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow">Kontakt</p>
            <h2 className="mt-3 text-3xl text-forest-900">Få vurderet din bolig</h2>
            <p className="mt-3 text-stone-700">Skriv til os, så ringer vi dig op og aftaler en uforpligtende besigtigelse. Du får altid et skriftligt tilbud med fast pris.</p>
          </div>
          <ContactForm source={`side:${page.path}`} />
        </div>
      </section>

      <CtaBanner title={page.cta.title} text={page.cta.text} button={page.cta.button} />

      <JsonLd data={faqSchema(page.faq)} />
      {page.serviceType && <JsonLd data={serviceSchema({ name: page.eyebrow, description: page.metaDescription, path: page.path, serviceType: page.serviceType })} />}
    </>
  );
}

export function serviceMetadata(page: ServicePage) {
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: page.path },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url: page.path, type: "article" as const },
  };
}
