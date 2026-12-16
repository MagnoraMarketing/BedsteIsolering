# AGENTS.md – tilpas sitet til en ny isoleringsvirksomhed

Denne fil er til AI-agenter. Opgaven er næsten altid den samme: **du får et Google Maps-link til et
isoleringsfirma og skal lave et demo-site til dem.** Sitet er en skabelon. **Alt, der er
kundespecifikt, ligger i én fil: `/kunde.json`.** Ret ikke andre filer.

Brug så få skridt som muligt. Læs ikke resten af kodebasen. Den er færdig.

## Fremgangsmåde (5 skridt)

1. **Branch:** `git checkout -b kunde/<firmanavn-som-slug>` (fx `kunde/hansens-isolering`) fra `main`.
2. **Udfyld `kunde.json`.** Vælg A eller B:
   - **A. Med Google-nøgle** (`GOOGLE_MAPS_API_KEY` i miljøet eller `.env.local`, Places API (New) slået til):
     `npm ci && npm run kunde:fra-maps -- "<Google Maps-link>"`
     Scriptet udfylder navn, adresse, telefon, åbningstider, bedømmelse, anmeldelser og område og
     gemmer en kopi i `kunder/<slug>.json`. Ret derefter kun det, scriptet advarer om (⚠).
   - **B. Uden nøgle:** åbn Maps-linket, og skriv felterne ind i `kunde.json` efter tabellen nedenfor.
     Gem også en kopi som `kunder/<slug>.json`.
3. **Tjek:** `npm run kunde:tjek`. Det skal give ✔. Kan du ikke køre npm, så sørg for, at filen er gyldig JSON.
   Vercel-build fejler med en dansk fejlbesked, hvis et felt er forkert.
4. **Commit og push:** `git add kunde.json kunder/ && git commit -m "Kunde: <navn>" && git push -u origin kunde/<slug>`
5. **Svar** med firmanavnet, demo-linket (Vercel-preview for branchen) og listen over ⚠-advarsler.

## Felter: Google Maps → kunde.json

| Google Maps | kunde.json | Bemærk |
|---|---|---|
| Virksomhedens navn | `virksomhed.navn` (og `juridiskNavn`) | Præcis som på Google |
| – | `virksomhed.beskrivelse` | 1–2 sætninger, under 160 tegn, nævn navn + by. Bruges som meta-beskrivelse |
| – | `virksomhed.omOs` | 2–4 sætninger om firmaet. Brug kun fakta fra profilen (by, år, ydelser) |
| "Åbnede i …" / beskrivelse | `virksomhed.stiftet` | Kun hvis det står der, ellers `null` |
| Telefon | `kontakt.telefon` | Format `12 34 56 78` |
| Adresse | `kontakt.adresse`, `postnr`, `by` | Gade + nr. / postnr. / by |
| Åbningstider | `kontakt.aabningstider` | Kort: `Man–fre 7–16, lør 8–12` |
| Linket du fik | `google.mapsUrl` | |
| Stjerner (fx 4,8) | `google.bedoemmelse` | Tal med punktum: `4.8` |
| Antal anmeldelser | `google.antalAnmeldelser` | Heltal |
| Anmeldelser | `google.anmeldelser[]` | Højst 6, **ordret kopi**: `{ "forfatter", "bedoemmelse", "tekst", "dato": "ÅÅÅÅ-MM-DD", "kilde": "Google" }` |
| Postnummer | `omraader.landingssider` | 1000–2999 `koebenhavn` · 3000–3699 `nordsjaelland` · 5xxx `odense` · 6000–6099/7000–7199 `trekantomraadet` · 8xxx `aarhus` · 9xxx `aalborg` · ellers `[]` |
| By / region | `omraader.hovedomraade` | Fx `Odense` eller `Midtjylland` |
| Logoets farver (valgfrit) | `farver.primaer`, `farver.accent` | Hex som `#1d3557`. Primær skal være mørk nok til hvid tekst. `null` = standardgrøn |
| – | `domaene.domaene` / `domaene.url` | Forslag: `<slug>.dk` / `https://<slug>.dk` |

Felterne `virksomhed.cvr`, `tillid.*`, `booking.calUrl` og `praesentationsvideo` lader du stå tomme (`""` / `null` / `[]`),
medmindre du har dokumentation for dem.

## Regler

- **Opfind aldrig noget:** ingen anmeldelser, garantier, certificeringer, CVR-numre, stiftelsesår eller tal, der ikke står
  på Google-profilen eller i CVR-registret. Tomme felter skjules automatisk på sitet.
- Anmeldelser kopieres ordret, med forfatterens navn som på Google. Vælg gerne de bedste, men kun ægte.
- Ret kun `kunde.json` og `kunder/<slug>.json`. Skal noget andet ændres, så spørg i stedet.
- Har firmaet allerede en hjemmeside (`websiteUri` på Google), så nævn det i dit svar. Målgruppen er firmaer uden hjemmeside.
- Demo-links er altid `noindex`, så Google indekserer dem ikke. Først når kunden har købt og sitet kører på Vercel-produktion med eget domæne, åbnes der for indeksering.

Fuld vejledning for mennesker: `docs/00-tilpas-til-ny-kunde.md`.
