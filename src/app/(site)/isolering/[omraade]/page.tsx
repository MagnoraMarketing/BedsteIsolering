import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calculator as CalcIcon, MapPin } from "lucide-react";
import { areas, getArea } from "@/content/areas";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Faq, faqSchema } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { ContactForm } from "@/components/forms/ContactForm";
import { ProjectsStrip } from "@/components/projects/ProjectsStrip";
import { HeroAddress } from "@/components/home/HeroAddress";
import { Calculator } from "@/components/calculator/Calculator";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/config/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return areas.map((a) => ({ omraade: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ omraade: string }> }): Promise<Metadata> {
  const a = getArea((await params).omraade);
  if (!a) return {};
  return { title: { absolute: a.metaTitle }, description: a.metaDescription, alternates: { canonical: `/isolering/${a.slug}` } };
}

export default async function AreaPage({ params }: { params: Promise<{ omraade: string }> }) {
  const a = getArea((await params).omraade);
  if (!a) notFound();
  return (
    <>
      <section className="bg-cream">
        <div className="container-x py-10 md:py-16">
          <Breadcrumbs items={[{ name: "Områder", href: "/isolering" }, { name: a.name, href: `/isolering/${a.slug}` }]} />
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow"><MapPin size={14} /> {a.longName}</p>
              <h1 className="mt-3 text-4xl leading-tight text-forest-900 md:text-[3.2rem]">Hulmursisolering og isolering i {a.name}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-700">{a.intro}</p>
            </div>
            <div className="card p-6">
              <p className="font-semibold text-forest-900">Beregn prisen for dit hus i {a.name}</p>
              <div className="mt-3"><HeroAddress /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-16 md:py-20">
        <h2 className="text-3xl text-forest-900 md:text-4xl">Typiske huse i {a.longName}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {a.housing.map((h, i) => (
            <Reveal key={h.title} delay={i * 80} className="card p-6">
              <h3 className="font-sans text-lg font-semibold text-forest-900">{h.title}</h3>
              <p className="mt-2 text-stone-700">{h.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="prose-fair">
            <h2>Det skal du vide som boligejer i {a.name}</h2>
            <p>{a.local}</p>
            <p>
              Uanset hvor du bor, starter vi med en <Link href="/hulmursisolering">vurdering af hulmuren</Link> og <Link href="/loftisolering">loftet</Link>, og du får altid et skriftligt tilbud. Arbejdslønnen er omfattet af <Link href="/haandvaerkerfradrag-isolering">håndværkerfradraget</Link>.
            </p>
          </div>
          <div className="card p-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-forest-600">Vi kommer bl.a. til</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {a.towns.map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
            <Link href="/prisberegner" className="btn-primary mt-6 w-full"><CalcIcon size={17} /> Beregn din pris</Link>
          </div>
        </div>
      </section>

      <section id="beregner" className="bg-cream py-16">
        <div className="container-x">
          <h2 className="mb-8 text-3xl text-forest-900 md:text-4xl">Prisberegner</h2>
          <Calculator embedded sourcePath={`/isolering/${a.slug}`} />
        </div>
      </section>

      <section className="container-x py-16">
        <h2 className="mb-8 text-3xl text-forest-900">Spørgsmål fra boligejere i {a.name}</h2>
        <Faq items={a.faq} />
      </section>

      <ProjectsStrip areaSlug={a.slug} title={`Udførte opgaver i ${a.name}`} className="py-12" />

      <section className="container-x pb-6">
        <div className="card grid gap-10 p-6 md:p-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-3xl text-forest-900">Få vurderet din bolig i {a.name}</h2>
            <p className="mt-3 text-stone-700">Vi ringer dig op og aftaler en gratis besigtigelse.</p>
            {areas.length > 1 && <p className="mt-6 text-sm text-stone-700">Andre områder: {areas.filter((x) => x.slug !== a.slug).map((x, i, arr) => (
              <span key={x.slug}><Link href={`/isolering/${x.slug}`} className="underline">{x.name}</Link>{i < arr.length - 1 ? ", " : ""}</span>
            ))}</p>}
          </div>
          <ContactForm source={`omraade:${a.slug}`} />
        </div>
      </section>

      <CtaBanner title={`Et varmere hjem i ${a.name}`} text="Start med adressen – så klarer vi resten." />
      <JsonLd data={faqSchema(a.faq)} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: `Isolering i ${a.longName}`, serviceType: "Hulmursisolering", provider: { "@id": `${site.url}/#organization` }, areaServed: { "@type": "City", name: a.name } }} />
    </>
  );
}
