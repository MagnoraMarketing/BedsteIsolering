import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CookieSettingsLink } from "@/components/consent/CookieConsent";
import { md } from "@/lib/markdown";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Cookiepolitik", description: `Sådan bruger ${site.name} cookies.`, alternates: { canonical: "/cookiepolitik" } };

const body = `
_Senest opdateret: december 2026_

Vi bruger cookies og lignende teknologier. Statistik- og marketingcookies sættes **kun**, hvis du giver samtykke. Du kan til enhver tid ændre eller trække dit samtykke tilbage.

| Kategori | Formål | Udbyder | Varighed |
|---|---|---|---|
| Nødvendige | Gemmer dit cookievalg (localStorage \`fi_consent\`) og holder administratorer logget ind | ${site.name} | 12 måneder / session |
| Statistik | Anonymiseret måling af besøg og brug af prisberegneren | Google Analytics 4 | op til 14 måneder |
| Marketing | Måling af konverteringer fra annoncer | Google Ads | op til 90 dage |

Prisberegneren gemmer ikke cookies. Adresseopslag sendes til vores server, som slår adressen op hos DanskAdresseAPI/Adressevælgeren.
`;

export default function Page() {
  return (
    <section className="container-x max-w-3xl py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Cookiepolitik", href: "/cookiepolitik" }]} />
      <h1 className="mt-5 text-4xl text-forest-900 md:text-5xl">Cookiepolitik</h1>
      <div className="prose-fair mt-6" dangerouslySetInnerHTML={{ __html: md(body) }} />
      <CookieSettingsLink className="btn-dark mt-6" />
    </section>
  );
}
