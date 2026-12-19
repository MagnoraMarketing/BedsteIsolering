import Link from "next/link";
import { Mail, MapPin, Phone, Clock, Star } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { phoneHref, site } from "@/config/site";
import { areas } from "@/content/areas";
import { CookieSettingsLink } from "@/components/consent/CookieConsent";

const cols = [
  {
    title: "Isolering",
    links: [
      ["Hulmursisolering", "/hulmursisolering"],
      ["Loftisolering", "/loftisolering"],
      ["Efterisolering", "/efterisolering"],
      ["Isolering af ældre huse", "/isolering-af-aeldre-huse"],
      ["Energioptimering", "/energioptimering"],
    ],
  },
  {
    title: "Pris & økonomi",
    links: [
      ["Prisberegner", "/prisberegner"],
      ["Pris på hulmursisolering", "/hulmursisolering/pris"],
      ["Pris på loftisolering", "/loftisolering/pris"],
      ["Pris på efterisolering", "/efterisolering/pris"],
      ["Gratis besigtigelse", "/gratis-besigtigelse"],
      ["Hvor meget kan du spare?", "/besparelse-ved-isolering"],
      ["Håndværkerfradrag", "/haandvaerkerfradrag-isolering"],
      ["Tilskud til isolering", "/tilskud-til-isolering"],
    ],
  },
  {
    title: "Virksomheden",
    links: [
      [`Om ${site.name}`, "/om-os"],
      ["Videnscenter", "/viden"],
      ["Kontakt", "/kontakt"],
      ["Privatlivspolitik", "/privatlivspolitik"],
      ["Cookiepolitik", "/cookiepolitik"],
    ],
  },
];

export function Footer() {
  const tel = phoneHref();
  return (
    <footer className="bg-forest-950 text-white/75">
      <div className="container-x grid gap-12 py-16 md:py-20 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm leading-relaxed">{site.description}</p>
          <ul className="mt-6 space-y-2.5 text-[15px]">
            {site.phone && tel && (
              <li><a href={tel} className="inline-flex items-center gap-2.5 hover:text-white"><Phone size={16} className="text-clay-500" /> {site.phone}</a></li>
            )}
            {site.email && (
              <li><a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 hover:text-white"><Mail size={16} className="text-clay-500" /> {site.email}</a></li>
            )}
            {site.street && (
              <li className="inline-flex items-center gap-2.5"><MapPin size={16} className="text-clay-500" /> {site.street}, {site.postalCode} {site.city}</li>
            )}
            <li className="flex items-center gap-2.5"><Clock size={16} className="text-clay-500" /> {site.openingHours}</li>
            {site.google.mapsUrl && (
              <li>
                <a href={site.google.mapsUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 hover:text-white">
                  <Star size={16} className="text-clay-500" fill="currentColor" />
                  {site.google.bedoemmelse && site.google.antalAnmeldelser
                    ? `${site.google.bedoemmelse.toLocaleString("da-DK")} ud af 5 på Google (${site.google.antalAnmeldelser} anmeldelser)`
                    : "Find os på Google Maps"}
                </a>
              </li>
            )}
          </ul>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-white">{c.title}</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {c.links.map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {areas.length > 0 && <div className="border-t border-white/10">
        <div className="container-x py-6">
          <p className="text-sm text-white/55">
            <span className="mr-2 font-medium text-white/75">Vi isolerer bl.a. i:</span>
            {areas.map((a, i) => (
              <span key={a.slug}>
                <Link href={`/isolering/${a.slug}`} className="hover:text-white">{a.name}</Link>
                {i < areas.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </div>
      </div>}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-white/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}{site.cvr ? ` · CVR ${site.cvr}` : ""}</p>
          <p className="flex gap-4"><span>Priser på sitet er vejledende og inkl. moms.</span><CookieSettingsLink className="underline hover:text-white" /></p>
        </div>
      </div>
    </footer>
  );
}
