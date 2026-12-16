# Integrationer, opsætning og manglende oplysninger

## 1. Hvad mangler fra kunden (før lancering)

Sitet viser **kun** oplysninger, der er sat i konfigurationen – intet er opfundet. Følgende skal leveres:

| Mangler | Hvor det sættes | Konsekvens indtil da |
|---|---|---|
| Telefonnummer | `kunde.json` → `kontakt.telefon` | Telefonknapper skjules; mobil-CTA viser kun "Beregn pris" |
| E-mail | `kunde.json` → `kontakt.email` | Skjules i footer/kontakt |
| Adresse + CVR | `kunde.json` → `kontakt.adresse/postnr/by`, `virksomhed.cvr` | Mangler i footer og LocalBusiness-schema (vigtigt for lokal SEO og e-handelsloven) |
| Modtager af leads | `LEAD_NOTIFY_EMAIL` + mailudbyder (`RESEND_API_KEY` eller `SMTP_*`) | Leads gemmes i databasen, men der sendes ingen mail |
| Rigtige fotos af hold, biler, udførte opgaver | `public/images/` + `src/config/images.ts` | Der vises illustrationer i stedet |
| Garanti, certificeringer, forsikring | `src/config/trust.ts` | Tillidsboksene skjules |
| Anmeldelser (Trustpilot/Google) | Admin → Anmeldelser (kræver verificeret + kildelink) | Anmeldelsessektionen skjules |
| Kalibrerede priser | Admin → Prisparametre | Standardværdierne er vejledende markedsniveauer |
| Google Analytics / Tag Manager / Ads | `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_GTM_ID` / `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION` | Ingen måling (cookiebanner er klar, Consent Mode v2) |
| Search Console | `GOOGLE_SITE_VERIFICATION` | – |

### Udsagn der skal bekræftes af virksomheden
Teksterne indeholder enkelte løfter, som er gængse for branchen, men som **skal bekræftes eller rettes** før lancering (søg i `src/content/` og `src/app/(site)/`):
- "Vores egne folk udfører arbejdet" (ingen underleverandører)
- "Alle punkter er med i tilbuddet, og prisen ændrer sig ikke undervejs" (fast pris)
- "Vi kontakter dig typisk inden for én hverdag"
- Gratis besigtigelse
- Fakturaer opgør altid arbejdsløn separat (til håndværkerfradrag)
- Dækningsområder (de 6 områdesider) og åbningstid (`site.openingHours`)

## 2. Adresse og BBR

| Funktion | Udbyder | Nøgle | Bemærkning |
|---|---|---|---|
| Adresse-autocomplete | Adressevælger (standard) → DanskAdresseAPI som fallback | `ADRESSEVAELGER_TOKEN` (valgfri) / `DANSKADRESSEAPI_KEY` | Sparer DanskAdresseAPI-kvoten |
| BBR-bygningsdata | **DanskAdresseAPI** `/v1/bbr/bygninger` + detalje m. etager | `DANSKADRESSEAPI_KEY` | 2 kald pr. opslag, caches 30 dage i databasen |
| BBR fallback | Datafordeler GraphQL (BBR v3) | `DATAFORDELER_API_KEY` | Valgfri – gratis, kræver oprettelse på datafordeler.dk |

**Kvote:** DanskAdresseAPI-planen har ca. 1.000 kald/md. Med cache og autocomplete via Adressevælger svarer det til ca. 500 unikke boligopslag pr. måned. Ved højere trafik: opgradér planen eller tilføj Datafordeler-nøgle som fallback. Endpointet `/v1/ejendom` (ejendomsdata) kræver Pro-plan og bruges ikke.

**Hvad BBR kan og ikke kan:** BBR giver boligareal, bebygget areal, etager, opførelsesår, ydervægsmateriale, tag, varmeinstallation og evt. registreret udvendig efterisolering. BBR indeholder **ikke** isoleringstype eller -tykkelse. Beregneren giver derfor et *sandsynligt* skøn ud fra materiale og byggeår (markeret som skøn), og kunden kan altid rette data eller angive ønsket tykkelse i mm (prissat efter "pris pr. m² pr. 100 mm", standard 160 kr.).

**Hvis BBR ikke svarer** (fejl, kvote, ukendt adresse): kunden får besked og udfylder felterne manuelt. Der vises aldrig opdigtede BBR-tal.

## 3. Billede af huset
Udbyder vælges med `HOUSE_IMAGE_PROVIDER`:
- `google` – Street View-foto (fallback til satellit). Kræver `GOOGLE_MAPS_API_KEY` med Street View Static API + Maps Static API. Betalt pr. billede efter gratis kvote.
- `dataforsyningen` – ortofoto (luftfoto) fra Klimadatastyrelsen, gratis. Kræver `DATAFORSYNINGEN_TOKEN` (opret bruger på dataforsyningen.dk).
- Uden nøgle vises en tegning af huset genereret ud fra BBR (etager, tag, materiale).

Billeder hentes server-side (nøglen eksponeres aldrig) og caches.

## 4. Leads
- Gemmes i PostgreSQL (`Lead`) med adresse, rå BBR-data, kundens bekræftede data, fuld beregning inkl. prismodel-version, samtykker og UTM.
- Prisen genberegnes på serveren ved indsendelse (klienten kan ikke manipulere den).
- Notifikation: Resend → SMTP → log. Kunden får kvitteringsmail (slå fra med `SEND_CUSTOMER_CONFIRMATION=false`). Valgfri webhook (`LEAD_WEBHOOK_URL`) til CRM/Zapier/Make.
- Spambeskyttelse: honeypot, tidskontrol og rate limiting pr. IP.
- GDPR: oplysningspligt ved formularen, separat (ikke forudafkrydset) markedsføringssamtykke med tidsstempel og ordlyd, sletning af lead i admin, CSV-eksport.

## 5. Administration
`/admin` – beskyttet af adgangskode (`ADMIN_PASSWORD`, min. 12 tegn) og signeret session-cookie (`ADMIN_SESSION_SECRET`, 12 timer).
- **Overblik:** nye leads, åben pipeline, vinderrate.
- **Leads:** søg/filtrér, status (Nyt lead → Kontaktet → Tilbud sendt → Opfølgning → Vundet/Tabt), interne noter, BBR-data vs. kundens data, beregningslinjer, CSV-eksport, sletning.
- **Prisparametre:** alle priser, tillæg, rabatter, fradragssatser, varmepriser og U-værdier. Versioneres.
- **Blog:** opret/redigér artikler i Markdown, SEO-felter, FAQ (giver FAQ-schema), kladde/publicér.
- **Anmeldelser:** kun verificerede anmeldelser med kildelink kan publiceres.

## 6. Drift / deployment (anbefalet)
- **Hosting:** Vercel (Next.js SSR/ISR) – region `fra1`/`arn1`.
- **Database:** Neon eller Supabase Postgres (EU-region). `DATABASE_URL` sættes i Vercel.
- **Første deploy:** `npm run db:migrate` og `npm run db:seed` (indlæser standardpriser og 9 artikler).
- **Domæne:** sæt `domaene.url` i `kunde.json`. robots.txt og meta-robots tillader kun indeksering på Vercel-produktion (`VERCEL_ENV=production`) eller med `INDEXERING=on` – preview-/demo-miljøer indekseres aldrig.
- **Databehandleraftaler:** hosting, database, mailudbyder, Google (Analytics/Maps) og DanskAdresseAPI.
- Hemmelige nøgler ligger kun i miljøvariabler – aldrig i koden eller i browseren.
