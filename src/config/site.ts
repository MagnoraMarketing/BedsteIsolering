/**
 * Centrale virksomhedsoplysninger. Værdierne sættes via miljøvariabler (se .env.example),
 * så de kan ændres uden kodeændringer. Tomme felter skjules automatisk på sitet.
 */
const env = (v: string | undefined) => (v && v.trim() ? v.trim() : undefined);

export const site = {
  name: "Fair Isolering",
  legalName: "Fair Isolering",
  domain: "fairisolering.dk",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://fairisolering.dk").replace(/\/$/, ""),
  tagline: "Professionel isolering af danske boliger",
  description:
    "Fair Isolering udfører hulmursisolering, loftisolering og efterisolering af danske boliger. Beregn en vejledende pris ud fra din adresse på under et minut.",
  phone: env(process.env.NEXT_PUBLIC_COMPANY_PHONE),
  email: env(process.env.NEXT_PUBLIC_COMPANY_EMAIL),
  street: env(process.env.NEXT_PUBLIC_COMPANY_STREET),
  postalCode: env(process.env.NEXT_PUBLIC_COMPANY_POSTAL),
  city: env(process.env.NEXT_PUBLIC_COMPANY_CITY),
  cvr: env(process.env.NEXT_PUBLIC_COMPANY_CVR),
  openingHours: env(process.env.NEXT_PUBLIC_COMPANY_OPENING_HOURS) || "Man–fre 8–17",
  locale: "da_DK",
};

export function phoneHref(phone = site.phone) {
  return phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : undefined;
}

export const mainNav = [
  {
    label: "Løsninger",
    href: "/hulmursisolering",
    children: [
      { label: "Hulmursisolering", href: "/hulmursisolering", desc: "Isolering af hulrummet i ydervæggen" },
      { label: "Loftisolering", href: "/loftisolering", desc: "Mere isolering over det øverste loft" },
      { label: "Efterisolering", href: "/efterisolering", desc: "Ydervægge, lette facader og gulve" },
      { label: "Isolering af ældre huse", href: "/isolering-af-aeldre-huse", desc: "Byggeskik før 1960 kræver omtanke" },
      { label: "Energioptimering", href: "/energioptimering", desc: "Den rigtige rækkefølge for din bolig" },
    ],
  },
  {
    label: "Priser & økonomi",
    href: "/hulmursisolering/pris",
    children: [
      { label: "Pris på hulmursisolering", href: "/hulmursisolering/pris", desc: "Hvad bestemmer prisen?" },
      { label: "Pris på loftisolering", href: "/loftisolering/pris", desc: "Pris pr. m² og regneeksempel" },
      { label: "Pris på efterisolering", href: "/efterisolering/pris", desc: "Udvendig og indvendig" },
      { label: "Gratis besigtigelse", href: "/gratis-besigtigelse", desc: "Sådan foregår kundebesøget" },
      { label: "Hvor meget kan du spare?", href: "/besparelse-ved-isolering", desc: "Beregn din årlige besparelse" },
      { label: "Håndværkerfradrag", href: "/haandvaerkerfradrag-isolering", desc: "Fradrag for arbejdsløn" },
      { label: "Tilskud til isolering", href: "/tilskud-til-isolering", desc: "Ordninger og betingelser" },
    ],
  },
  { label: "Viden", href: "/viden" },
  { label: "Om os", href: "/om-os" },
  { label: "Kontakt", href: "/kontakt" },
];
