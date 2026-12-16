import type { Metadata } from "next";
import Link from "next/link";
import { Calculator as CalcIcon, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { phoneHref, site } from "@/config/site";

export const metadata: Metadata = {
  title: `Kontakt ${site.name} – få et uforpligtende tilbud`,
  description: `Kontakt ${site.name} om hulmursisolering, loftisolering og efterisolering. Vi ringer dig op og aftaler en gratis besigtigelse.`,
  alternates: { canonical: "/kontakt" },
};

export default function Page() {
  const tel = phoneHref();
  return (
    <section className="bg-cream">
      <div className="container-x grid gap-10 py-12 md:py-16 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <Breadcrumbs items={[{ name: "Kontakt", href: "/kontakt" }]} />
          <h1 className="mt-5 text-4xl text-forest-900 md:text-5xl">Lad os tale om dit hus</h1>
          <p className="mt-4 text-lg text-stone-700">Skriv eller ring – så finder vi sammen ud af, hvilken isolering der giver mest mening for dig.</p>
          <ul className="mt-8 space-y-4 text-[16px]">
            {tel && <li><a href={tel} className="flex items-center gap-3 font-semibold text-forest-900 hover:underline"><Phone className="text-clay-600" size={20} /> {site.phone}</a></li>}
            {site.email && <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 text-forest-900 hover:underline"><Mail className="text-clay-600" size={20} /> {site.email}</a></li>}
            {site.street && <li className="flex items-center gap-3 text-forest-900"><MapPin className="text-clay-600" size={20} /> {site.street}, {site.postalCode} {site.city}</li>}
            <li className="flex items-center gap-3 text-forest-900"><Clock className="text-clay-600" size={20} /> {site.openingHours}</li>
          </ul>
          <div className="card mt-10 p-6">
            <p className="font-semibold text-forest-900">Vil du hellere se en pris med det samme?</p>
            <p className="mt-1 text-sm text-stone-700">Prisberegneren henter dit hus' data fra BBR.</p>
            <Link href="/prisberegner" className="btn-primary mt-4"><CalcIcon size={17} /> Beregn din pris</Link>
          </div>
        </div>
        <div className="card p-6 md:p-10">
          <ContactForm source="kontakt" title="Få et uforpligtende tilbud" />
        </div>
      </div>
    </section>
  );
}
