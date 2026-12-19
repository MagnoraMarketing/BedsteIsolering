# Tilpas sitet til en ny isoleringsvirksomhed

Sitet er en skabelon. Firmanavn, kontaktoplysninger, åbningstider, Google-bedømmelse og -anmeldelser,
områdesider, farver og video styres fra **én fil: `/kunde.json`**. Alt andet (BBR-prisberegneren,
energimærke-/besparelsesberegning, 9 SEO-landingssider, videnscenter, leads og administration) er fælles
og virker med det samme for alle kunder.

Skabelonen hedder "Isoleringsfirma Eksempel", indtil `kunde.json` udfyldes.

## Sådan bruger du det med dine agenter

Giv agenten linket til repoet og en prompt som denne:

```
Repo: https://github.com/MagnoraMarketing/BedsteIsolering
Følg AGENTS.md i roden af repoet og lav et demo-site til denne virksomhed:
<Google Maps-link>
Svar med demo-linket og eventuelle advarsler.
```

Agenten laver en branch `kunde/<firmanavn>`, udfylder `kunde.json` og pusher. Vercel bygger automatisk et
preview-link til branchen. Det link sender du til firmaet. Hver kunde koster kun én fil og én commit,
så det bruger meget få credits.

Med en Google-nøgle klarer ét script det meste:

```bash
npm run kunde:fra-maps -- "https://maps.app.goo.gl/…"   # eller place ID, eller "Firmanavn By"
npm run kunde:tjek                                      # validering + advarsler
```

Scriptet bruger Google Places API (New) og henter navn, adresse, telefon, åbningstider, bedømmelse,
op til 5 anmeldelser (kun 4–5 stjerner, med `--alle-anmeldelser` alle) og vælger områdeside ud fra
postnummeret. Det skriver `kunde.json` og gemmer en kopi i `kunder/<slug>.json`.

## Engangsopsætning i Vercel (gøres én gang)

1. **Preview-links skal være offentlige:** Project → Settings → Deployment Protection → slå *Vercel
   Authentication* fra for Preview. Ellers møder firmaerne en Vercel-login.
2. **Miljøvariabler til Preview:** `DANSKADRESSEAPI_KEY` (BBR i prisberegneren), `EMO_USERNAME` og
   `EMO_PASSWORD` (energimærke), `DATABASE_URL`,
   `LEAD_NOTIFY_EMAIL` (din egen mail, så du ser, når en demo bliver testet) og
   `SEND_CUSTOMER_CONFIRMATION=false` (demo-sites sender ikke kvitteringsmails til besøgende).
3. **Google-nøgle til agenterne (valgfri):** opret en API-nøgle i Google Cloud med *Places API (New)*
   slået til, og giv den til agenterne som `GOOGLE_MAPS_API_KEY`. Uden nøgle udfylder agenten filen
   i hånden ud fra Maps-profilen (tabellen i `AGENTS.md`).

Demo-sites er altid `noindex`. Kun Vercel-produktion (`VERCEL_ENV=production`) åbnes for Google.

## Når en kunde køber

1. Opret et nyt Vercel-projekt fra samme repo med kundens branch (`kunde/<slug>`) som *Production Branch*,
   eller kopiér `kunder/<slug>.json` til `kunde.json` i et separat repo til kunden.
2. Tilknyt kundens domæne, og ret `domaene.domaene` og `domaene.url` i `kunde.json`.
3. Sæt kundens egne miljøvariabler: egen `DATABASE_URL`, `LEAD_NOTIFY_EMAIL` (kundens mail),
   `MAIL_FROM`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `SEND_CUSTOMER_CONFIRMATION=true`.
4. Udfyld det, Google ikke har: `virksomhed.cvr`, `kontakt.email`, `tillid` (garanti, certificeringer,
   forsikring – kun det, kunden kan dokumentere) og evt. egne fotos i `src/config/images.ts`.
5. Kalibrér priserne i admin (`/admin/priser`) sammen med kunden.
6. Sæt `MAGNORA_LABEL=off`, når kunden har betalt.

## Alle felter i kunde.json

| Felt | Bruges til |
|---|---|
| `virksomhed.navn` | Logo, titler, tekster, schema, mails |
| `virksomhed.juridiskNavn` | Footer © og privatlivspolitik |
| `virksomhed.undertitel` | Linjen under navnet i logoet |
| `virksomhed.beskrivelse` | Meta-beskrivelse og footer (hold den under 160 tegn) |
| `virksomhed.omOs` | Indledning på /om-os |
| `virksomhed.cvr`, `stiftet`, `indehaver` | Dokumentationsboks på /om-os, footer, schema |
| `domaene.domaene`, `domaene.url` | Canonical-URL'er, sitemap, OG-billede, mails |
| `kontakt.*` | Header, footer, kontaktside, mobil-CTA, schema |
| `google.mapsUrl` | Link til Google-profilen (footer, anmeldelser, forside) |
| `google.bedoemmelse`, `antalAnmeldelser` | "4,8 på Google (37 anmeldelser)" og AggregateRating-schema |
| `google.anmeldelser[]` | Kundeudtalelser på forsiden (ordret fra Google) |
| `omraader.landingssider` | Hvilke områdesider der findes: `koebenhavn`, `nordsjaelland`, `aarhus`, `odense`, `aalborg`, `trekantomraadet` |
| `omraader.hovedomraade` | Bruges, når der ingen områdeside er ("Vi isolerer boliger i …") |
| `tillid.*` | Garanti, certificeringer, forsikring, Trustpilot. Vises kun, når de er udfyldt |
| `booking.calUrl` | Kundens Cal.com-link til booking af besigtigelse. `null` = bookingpanelet skjules |
| `farver.primaer`, `farver.accent` | Hele farvepaletten afledes af de to farver. `null` = standard skovgrøn/kobber |
| `praesentationsvideo` | `{ "mp4": "/video/….mp4", "poster": "/video/….jpg" }` eller `null` (så vises en illustration) |

Gemte kundeprofiler ligger i `kunder/`. Du skifter aktiv kunde med `cp kunder/<slug>.json kunde.json`.
`kunder/fair-isolering.json` er den oprindelige Fair Isolering-opsætning med præsentationsvideo.
