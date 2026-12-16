# Isoleringsfirma – website-skabelon med BBR-prisberegner

Universel hjemmeside til isoleringsvirksomheder. **Alt kundespecifikt ligger i `kunde.json`** – firmanavn,
kontakt, åbningstider, Google-bedømmelse og -anmeldelser, områder og farver. En ny kunde kan sættes op
ud fra deres Google Maps-profil med `npm run kunde:fra-maps -- "<link>"`.
Se **`docs/00-tilpas-til-ny-kunde.md`** (mennesker) og **`AGENTS.md`** (AI-agenter).

Next.js 15 (App Router, SSR/ISR) · TypeScript · Tailwind CSS v4 · Prisma + PostgreSQL.

## Indhold
- Forside med 12 sektioner, 9 SEO-landingssider, 6 områdesider, videnscenter med 9 artikler
- **Prisberegner:** adresse → BBR (DanskAdresseAPI) → kunden bekræfter/retter → ydelse → vægtype/tykkelse → vejledende prisinterval inkl. håndværkerfradrag (antal voksne) og besparelse → lead
- Leads i database + mailnotifikation, GDPR-samtykke, cookiebanner (Consent Mode v2), tak-side og konverteringsevents
- Teknisk SEO: metadata, canonical, Open Graph-billede, sitemap, robots, schema (LocalBusiness, Service, FAQ, Article, Breadcrumb)
- **Energimærke** på adressen fra Energistyrelsens EMOData med isoleringsforslag og forventet besparelse (kræver EMO-adgang)
- **Online booking af besigtigelse** via Cal.com på tak-siden, med webhook der kobler bookingen til leadet
- **Udførte opgaver:** før/efter-galleri (/udfoerte-opgaver) med sammenligningsskyder, vist på forside, service- og områdesider
- Administration: leads med status og bookinger, prisparametre, blog, udførte opgaver, anmeldelser

Dokumentation i `docs/`:
0. `00-tilpas-til-ny-kunde.md` – **tilpas sitet til en ny kunde ud fra Google Maps**
1. `01-seo-og-konkurrentanalyse.md` – konkurrenter, søgeord, strategi
2. `02-sitemap-og-informationsarkitektur.md`
3. `03-integrationer-og-mangler.md` – **API'er, nøgler og hvad kunden skal levere**
4. `screenshots/` – desktop, mobil og admin

## Kom i gang
```bash
cp .env.example .env.local      # udfyld DATABASE_URL, DANSKADRESSEAPI_KEY, ADMIN_PASSWORD m.fl.
npm install
npx prisma migrate deploy
npm run db:seed                 # standardpriser + 9 artikler
npm run dev
```
Admin: http://localhost:3000/admin (adgangskode fra `ADMIN_PASSWORD`).

## Scripts
| | |
|---|---|
| `npm run dev` / `build` / `start` | Udvikling / produktion |
| `npm test` | Enhedstest af prismotoren |
| `npm run typecheck` / `lint` | TypeScript / ESLint |
| `npm run db:migrate` / `db:seed` | Database |
| `npm run kunde:fra-maps -- "<link>"` | Udfyld `kunde.json` fra Google Maps |
| `npm run kunde:tjek` | Validér `kunde.json` |

## Vigtige filer
- `src/lib/pricing/config.ts` – prismodellens felter og standardværdier (redigeres i admin)
- `src/lib/pricing/engine.ts` – beregningen (deles af browser og server)
- `src/lib/integrations/` – adresse, BBR og husbillede
- `src/content/` – tekster til service- og områdesider; `content/blog/` – startartikler
- `kunde.json` – **al kundedata** (valideres af `src/config/kunde.ts`; `npm run kunde:tjek`)
- `kunder/` – gemte kundeprofiler
- `src/config/site.ts`, `trust.ts`, `images.ts` – læser fra `kunde.json`; fotos angives i `images.ts`
