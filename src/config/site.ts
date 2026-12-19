/**
 * Centrale virksomhedsoplysninger. Værdierne kommer fra /kunde.json (se src/config/kunde.ts),
 * så sitet kan tilpasses en ny kunde ved kun at ændre den fil. Tomme felter skjules automatisk.
 */
import { kunde } from "./kunde";

const k = kunde;

export const site = {
  name: k.virksomhed.navn,
  legalName: k.virksomhed.juridiskNavn || k.virksomhed.navn,
  domain: k.domaene.domaene,
  url: k.domaene.url.replace(/\/$/, ""),
  tagline: k.virksomhed.undertitel,
  description: k.virksomhed.beskrivelse,
  about: k.virksomhed.omOs,
  founded: k.virksomhed.stiftet ?? undefined,
  owner: k.virksomhed.indehaver,
  phone: k.kontakt.telefon,
  email: k.kontakt.email,
  street: k.kontakt.adresse,
  postalCode: k.kontakt.postnr,
  city: k.kontakt.by,
  cvr: k.virksomhed.cvr || undefined,
  openingHours: k.kontakt.aabningstider,
  region: k.omraader.hovedomraade,
  google: k.google,
  colors: k.farver,
  /** Kundens egen Cal.com-begivenhed til booking af besigtigelse (tom = bookingpanelet skjules) */
  bookingUrl: k.booking.calUrl || process.env.NEXT_PUBLIC_BOOKING_URL || "",
  video: k.praesentationsvideo ?? null,
  locale: "da_DK",
};

/** Indeksering tillades kun på Vercel-produktion (eller med INDEXERING="on"). Demo-/preview-links er noindex. */
export const allowIndexing =
  process.env.INDEXERING === "on" || (process.env.INDEXERING !== "off" && process.env.VERCEL_ENV === "production");

/** Basis-URL til absolutte links (OG-billeder m.m.). På preview-deploys bruges preview-adressen, så delte demo-links får billede. */
export const publicBaseUrl =
  process.env.VERCEL_ENV === "preview" && process.env.VERCEL_BRANCH_URL ? `https://${process.env.VERCEL_BRANCH_URL}` : site.url;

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
