import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { areas } from "@/content/areas";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { site } from "@/config/site";

const names = areas.map((a) => a.name);
const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} og ${names[names.length - 1]}` : names[0] ?? site.region ?? site.city ?? "Danmark";

export const metadata: Metadata = {
  title: `Områder – isolering i ${site.region || (names.length === 1 ? names[0] : "Danmark")}`,
  description: `${site.name} udfører hulmursisolering, loftisolering og efterisolering i bl.a. ${list}.`,
  alternates: { canonical: "/isolering" },
};

export default function Page() {
  return (
    <section className="container-x py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Områder", href: "/isolering" }]} />
      <h1 className="mt-5 text-4xl text-forest-900 md:text-5xl">Her isolerer vi</h1>
      <p className="mt-3 max-w-2xl text-lg text-stone-700">Lokal byggeskik betyder noget for, hvilken isoleringsløsning der er den rigtige. Vælg dit område.</p>
      {areas.length === 0 && (
        <p className="mt-10 max-w-2xl text-lg text-stone-700">
          Vi isolerer boliger i {site.region || site.city || "hele landet"}. <Link href="/kontakt" className="font-semibold text-forest-700 underline">Kontakt os</Link> og hør, om vi kommer i dit område.
        </p>
      )}
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map((a) => (
          <Link key={a.slug} href={`/isolering/${a.slug}`} className="card group p-6 transition hover:-translate-y-1">
            <MapPin className="text-clay-600" />
            <h2 className="mt-4 text-2xl text-forest-900">{a.name}</h2>
            <p className="mt-2 line-clamp-3 text-stone-700">{a.intro}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-forest-700">Læs mere <ArrowRight size={16} className="transition group-hover:translate-x-1" /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
