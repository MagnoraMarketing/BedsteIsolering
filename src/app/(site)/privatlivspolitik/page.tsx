import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { site } from "@/config/site";
import { md } from "@/lib/markdown";

export const metadata: Metadata = { title: "Privatlivspolitik", description: `Sådan behandler ${site.name} dine personoplysninger.`, alternates: { canonical: "/privatlivspolitik" } };

const company = [site.legalName, site.street && `${site.street}, ${site.postalCode} ${site.city}`, site.cvr && `CVR ${site.cvr}`, site.email].filter(Boolean).join(" · ");

const body = `
_Senest opdateret: december 2026_

## Dataansvarlig
${company}

## Hvilke oplysninger behandler vi?
Når du bruger vores prisberegner eller kontaktformular, behandler vi:

- **Kontaktoplysninger:** navn, telefonnummer og e-mail
- **Boligoplysninger:** adresse og offentligt tilgængelige BBR-data om bygningen (fx areal, byggeår, ydervæggens materiale og varmeinstallation) samt de oplysninger, du selv angiver
- **Beregning:** valgte isoleringsløsninger, estimerede arealer og vejledende pris
- **Din besked** og eventuelle kommentarer
- **Samtykke** til markedsføring, hvis du har givet det, med tidspunkt og ordlyd
- **Kampagneparametre** (fx utm-koder) uden direkte personhenførbare oplysninger

## Formål og retsgrundlag
- **Behandling af din forespørgsel og udarbejdelse af tilbud** – retsgrundlag: databeskyttelsesforordningens art. 6, stk. 1, litra b (foranstaltninger forud for indgåelse af en kontrakt).
- **Opfølgning på din henvendelse** – art. 6, stk. 1, litra f (legitim interesse i at besvare henvendelser).
- **Nyhedsbreve og markedsføring** – kun med dit udtrykkelige samtykke, jf. art. 6, stk. 1, litra a, og markedsføringslovens § 10. Samtykket kan til enhver tid trækkes tilbage.
- **Bogføring**, hvis du bliver kunde – art. 6, stk. 1, litra c (bogføringsloven).

## Modtagere
Vi videresælger aldrig dine oplysninger. Vi bruger databehandlere til hosting, database og afsendelse af e-mails, som kun må behandle oplysningerne efter vores instruks. Adresseopslag sker hos DanskAdresseAPI og Klimadatastyrelsens Adressevælger; her sendes kun adressen – ikke dine kontaktoplysninger.

## Opbevaring
Henvendelser, der ikke fører til en aftale, slettes senest 12 måneder efter sidste kontakt. Kundeoplysninger opbevares så længe, det er nødvendigt for at opfylde aftalen og lovkrav (bogføringsloven: 5 år efter regnskabsårets afslutning).

## Dine rettigheder
Du har ret til indsigt, berigtigelse, sletning, begrænsning af behandling, dataportabilitet og til at gøre indsigelse. Kontakt os${site.email ? ` på ${site.email}` : ""}. Du kan klage til Datatilsynet, www.datatilsynet.dk.

## Cookies
Se vores [cookiepolitik](/cookiepolitik).
`;

export default function Page() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Privatlivspolitik", href: "/privatlivspolitik" }]} />
      <h1 className="mt-5 text-4xl text-forest-900 md:text-5xl">Privatlivspolitik</h1>
      <div className="prose-fair mt-6" dangerouslySetInnerHTML={{ __html: md(body) }} />
    </section>
  );
}
