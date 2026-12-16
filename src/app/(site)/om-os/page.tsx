import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { Visual } from "@/components/ui/Visual";
import { site } from "@/config/site";
import { trust } from "@/config/trust";

export const metadata: Metadata = {
  title: `Om ${site.name} – ærlig rådgivning og fair priser`,
  description: `${site.name} isolerer danske boliger med fokus på faglighed, gennemsigtige tilbud og ordentlig kommunikation. Mød virksomheden bag.`,
  alternates: { canonical: "/om-os" },
};

const values = [
  ["Ærlighed", "Vi anbefaler kun løsninger, der passer til dit hus. Er huset ikke egnet, siger vi det – også selvom det betyder, at vi ikke får opgaven."],
  ["Gennemsigtighed", "Vores priser bygger på en åben prismodel. Tilbuddet viser materialer, mængder og arbejdsløn hver for sig."],
  ["Faglighed", "Forundersøgelse, korrekt materialevalg og kontrol af fyldningsgrad er standard – ikke tilvalg."],
  ["Ordentlighed", "Vi kommer, når vi har aftalt, holder byggepladsen ryddelig og efterlader huset, som vi fandt det – bare varmere."],
];

export default function Page() {
  return (
    <>
      <section className="bg-cream">
        <div className="container-x grid items-center gap-12 py-12 md:py-20 lg:grid-cols-2">
          <div>
            <Breadcrumbs items={[{ name: "Om os", href: "/om-os" }]} />
            <h1 className="mt-5 text-4xl leading-tight text-forest-900 md:text-5xl">Vi isolerer huse, som var det vores eget</h1>
            <p className="mt-5 text-lg leading-relaxed text-stone-700">
              {site.about}
            </p>
            <Link href="/prisberegner" className="btn-primary mt-8">Beregn din pris <ArrowRight size={17} /></Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift"><Visual k="about" /></div>
        </div>
      </section>
      <section className="container-x py-16 md:py-24">
        <h2 className="text-3xl text-forest-900 md:text-4xl">Det står vi for</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {values.map(([t, d]) => (
            <div key={t} className="card p-7">
              <h3 className="text-2xl text-forest-900">{t}</h3>
              <p className="mt-2 text-stone-700">{d}</p>
            </div>
          ))}
        </div>
        {(trust.certifications.length > 0 || trust.insurance || site.cvr || site.founded || site.owner) && (
          <div className="mt-12 rounded-3xl bg-forest-50 p-7">
            <h2 className="font-sans text-lg font-semibold text-forest-900">Dokumentation</h2>
            <ul className="mt-3 space-y-1 text-stone-700">
              {site.cvr && <li>CVR-nr.: {site.cvr}</li>}
              {site.founded && <li>Etableret {site.founded}</li>}
              {site.owner && <li>Indehaver: {site.owner}</li>}
              {trust.certifications.map((c) => <li key={c}>{c}</li>)}
              {trust.insurance && <li>{trust.insurance}</li>}
            </ul>
          </div>
        )}
      </section>
      <CtaBanner title="Lad os kigge på dit hus" text="Start med en vejledende pris – eller ring, så tager vi en snak." />
    </>
  );
}
