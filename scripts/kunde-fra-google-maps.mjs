#!/usr/bin/env node
/**
 * Udfylder /kunde.json ud fra en virksomheds Google Maps-profil (Google Places API, New).
 *
 *   npm run kunde:fra-maps -- "<Google Maps-link | place ID | firmanavn + by>"
 *
 * Kræver GOOGLE_MAPS_API_KEY (miljøvariabel eller .env.local) med "Places API (New)" slået til.
 * Uden nøgle: udfyld kunde.json i hånden ud fra Maps-profilen (se docs/00-tilpas-til-ny-kunde.md).
 *
 * Valg:
 *   --dry-run      vis resultatet uden at skrive filer
 *   --alle-anmeldelser  medtag også anmeldelser under 4 stjerner
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith("--")));
const input = args.filter((a) => !a.startsWith("--")).join(" ").trim();

function fail(msg) {
  console.error(`\n✖ ${msg}\n`);
  process.exit(1);
}

if (!input) fail('Angiv et Google Maps-link, et place ID eller "firmanavn by". Eksempel:\n  npm run kunde:fra-maps -- "https://maps.app.goo.gl/abc123"');

function loadKey() {
  if (process.env.GOOGLE_MAPS_API_KEY) return process.env.GOOGLE_MAPS_API_KEY;
  for (const f of [".env.local", ".env"]) {
    const p = join(root, f);
    if (!existsSync(p)) continue;
    const m = readFileSync(p, "utf8").match(/^GOOGLE_MAPS_API_KEY\s*=\s*"?([^"\n]+)"?/m);
    if (m && m[1].trim()) return m[1].trim();
  }
  return null;
}
const KEY = loadKey();
if (!KEY) fail("GOOGLE_MAPS_API_KEY mangler. Sæt den som miljøvariabel eller i .env.local (Places API (New) skal være aktiveret).");

const FIELDS = [
  "id", "displayName", "formattedAddress", "addressComponents", "nationalPhoneNumber", "internationalPhoneNumber",
  "websiteUri", "googleMapsUri", "rating", "userRatingCount", "regularOpeningHours", "reviews", "businessStatus",
  "primaryTypeDisplayName", "location",
];

/* ── 1. Find ud af, hvad input er ─────────────────────────────────────────── */
async function expandShortLink(url) {
  let current = url;
  for (let i = 0; i < 6; i++) {
    const res = await fetch(current, { redirect: "manual" });
    const loc = res.headers.get("location");
    if (!loc) break;
    current = new URL(loc, current).toString();
  }
  return current;
}

async function parseInput(raw) {
  if (/^ChIJ[\w-]{10,}$/.test(raw)) return { placeId: raw };
  if (!/^https?:\/\//i.test(raw)) return { query: raw };
  let url = raw;
  if (/goo\.gl|maps\.app/i.test(url)) url = await expandShortLink(url);
  const u = new URL(url);
  const out = {};
  const qpid = u.searchParams.get("query_place_id") || u.searchParams.get("place_id");
  if (qpid) out.placeId = qpid;
  const pid = url.match(/!1s(ChIJ[\w-]+)/) || url.match(/(ChIJ[\w-]{20,})/);
  if (!out.placeId && pid) out.placeId = pid[1];
  const name = url.match(/\/maps\/place\/([^/@?]+)/);
  if (name) out.query = decodeURIComponent(name[1].replace(/\+/g, " "));
  if (!out.query) out.query = u.searchParams.get("q") || u.searchParams.get("query") || undefined;
  const at = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/) || url.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
  if (at) out.location = { latitude: Number(at[1]), longitude: Number(at[2]) };
  if (!out.placeId && !out.query) fail(`Kunne ikke læse virksomheden ud af linket:\n  ${url}\nPrøv i stedet med "firmanavn by".`);
  return out;
}

/* ── 2. Hent fra Places API ───────────────────────────────────────────────── */
async function places(path, init = {}) {
  const res = await fetch(`https://places.googleapis.com/v1/${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": KEY, ...(init.headers || {}) },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) fail(`Google Places svarede ${res.status}: ${body?.error?.message || JSON.stringify(body)}`);
  return body;
}

async function fetchPlace(p) {
  if (p.placeId) {
    return places(`places/${encodeURIComponent(p.placeId)}?languageCode=da&regionCode=DK`, { headers: { "X-Goog-FieldMask": FIELDS.join(",") } });
  }
  const body = { textQuery: p.query, languageCode: "da", regionCode: "DK", pageSize: 3 };
  if (p.location) body.locationBias = { circle: { center: p.location, radius: 3000 } };
  const res = await places("places:searchText", {
    method: "POST",
    headers: { "X-Goog-FieldMask": FIELDS.map((f) => `places.${f}`).join(",") },
    body: JSON.stringify(body),
  });
  if (!res.places?.length) fail(`Ingen virksomhed fundet for "${p.query}".`);
  if (res.places.length > 1) {
    console.log("Flere mulige virksomheder – bruger den første:");
    res.places.forEach((x, i) => console.log(`  ${i === 0 ? "→" : " "} ${x.displayName?.text} · ${x.formattedAddress}`));
  }
  return res.places[0];
}

/* ── 3. Omsæt til kunde.json ──────────────────────────────────────────────── */
const comp = (place, type) => place.addressComponents?.find((c) => c.types?.includes(type))?.longText;

const DAGE = ["søn", "man", "tir", "ons", "tor", "fre", "lør"];
const t = (h, m) => (m ? `${h}.${String(m).padStart(2, "0")}` : `${h}`);
function openingHours(place) {
  const periods = place.regularOpeningHours?.periods;
  if (!periods?.length) return null;
  const byDay = new Map();
  for (const p of periods) {
    if (!p.open) continue;
    if (!p.close) return "Døgnåbent";
    byDay.set(p.open.day, `${t(p.open.hour, p.open.minute)}–${t(p.close.hour, p.close.minute)}`);
  }
  const order = [1, 2, 3, 4, 5, 6, 0];
  const groups = [];
  for (const d of order) {
    const h = byDay.get(d);
    if (!h) continue;
    const last = groups[groups.length - 1];
    if (last && last.h === h && order.indexOf(last.to) === order.indexOf(d) - 1) last.to = d;
    else groups.push({ from: d, to: d, h });
  }
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  return groups
    .map((g, i) => {
      const days = g.from === g.to ? DAGE[g.from] : `${DAGE[g.from]}–${DAGE[g.to]}`;
      return `${i === 0 ? cap(days) : days} ${g.h}`;
    })
    .join(", ");
}

// Postnummer → eksisterende områdeside (src/content/areas.ts)
function areaFor(postal) {
  const n = Number(postal);
  if (!n) return [];
  if (n >= 1000 && n <= 2999) return ["koebenhavn"];
  if (n >= 3000 && n <= 3699) return ["nordsjaelland"];
  if (n >= 5000 && n <= 5999) return ["odense"];
  if ((n >= 6000 && n <= 6099) || (n >= 7000 && n <= 7199)) return ["trekantomraadet"];
  if (n >= 8000 && n <= 8999) return ["aarhus"];
  if (n >= 9000 && n <= 9999) return ["aalborg"];
  return [];
}

const slugify = (s) =>
  s.toLowerCase().replace(/æ/g, "ae").replace(/ø/g, "oe").replace(/å/g, "aa").normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, "og").replace(/\b(aps|a\/s|ivs|i\/s)\b/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

function phone(place) {
  const n = place.nationalPhoneNumber || place.internationalPhoneNumber;
  if (!n) return "";
  const d = n.replace(/\D/g, "").replace(/^45(?=\d{8}$)/, "");
  return d.length === 8 ? `${d.slice(0, 2)} ${d.slice(2, 4)} ${d.slice(4, 6)} ${d.slice(6)}` : n;
}

const place = await fetchPlace(await parseInput(input));
const fuldtNavn = (place.displayName?.text || "").trim();
if (!fuldtNavn) fail("Google returnerede ingen virksomhedsnavn.");
// "Hansens Isolering ApS" → vises som "Hansens Isolering"; selskabsformen bevares i juridiskNavn
const navn = fuldtNavn.replace(/[\s,]+(ApS|A\/S|IVS|I\/S|K\/S|P\/S)$/i, "").trim() || fuldtNavn;

const street = [comp(place, "route"), comp(place, "street_number")].filter(Boolean).join(" ");
const postnr = comp(place, "postal_code") || "";
const by = comp(place, "postal_town") || comp(place, "locality") || "";
const slug = slugify(navn) || "kunde";
// "Aarhus V" / "Odense C" → "Aarhus" / "Odense" i brødtekst
const byNavn = by.replace(/\s+(C|K|V|N|S|Ø|SV|NV|SØ|NØ|M|J)$/, "");
const omraade = byNavn || "dit område";

const minStars = flags.has("--alle-anmeldelser") ? 1 : 4;
const anmeldelser = (place.reviews || [])
  .map((r) => ({
    forfatter: r.authorAttribution?.displayName || "Google-bruger",
    bedoemmelse: r.rating,
    tekst: (r.originalText?.text || r.text?.text || "").trim(),
    dato: (r.publishTime || "").slice(0, 10),
    kilde: "Google",
    link: r.googleMapsUri || place.googleMapsUri || null,
  }))
  .filter((r) => r.tekst && r.bedoemmelse >= minStars && /^\d{4}-\d{2}-\d{2}$/.test(r.dato))
  .slice(0, 6);

const template = JSON.parse(readFileSync(join(root, "kunde.json"), "utf8"));
// Bruges som meta-beskrivelse: hold den under 160 tegn
const beskrivelse = [
  `${navn} udfører hulmursisolering, loftisolering og efterisolering i ${omraade} og omegn. Beregn en vejledende pris ud fra din adresse.`,
  `${navn}: hulmurs-, loft- og efterisolering i ${omraade} og omegn. Beregn en vejledende pris ud fra din adresse.`,
  `${navn}: isolering af boliger i ${omraade}. Beregn din pris online.`,
].find((b) => b.length <= 160) || `${navn}: isolering af boliger i ${omraade}.`;

const kunde = {
  ...template,
  virksomhed: {
    navn,
    juridiskNavn: fuldtNavn,
    undertitel: "Isolering & energiforbedring",
    beskrivelse,
    cvr: "",
    stiftet: null,
    indehaver: "",
    omOs: `${navn} er et lokalt isoleringsfirma${byNavn ? ` i ${byNavn}` : ""}. Vi tror på ærlig rådgivning og en fair pris – uden pres og uden overraskelser. Isolering er en af de mest rentable investeringer i en bolig, men kun når løsningen passer til huset. Derfor starter vi altid med en grundig vurdering af dit hus.`,
  },
  domaene: { domaene: `${slug}.dk`, url: `https://${slug}.dk` },
  kontakt: {
    telefon: phone(place),
    email: "",
    adresse: street,
    postnr,
    by,
    aabningstider: openingHours(place) || template.kontakt?.aabningstider || "Man–fre 8–17",
  },
  google: {
    mapsUrl: place.googleMapsUri || "",
    placeId: place.id || "",
    bedoemmelse: typeof place.rating === "number" ? Math.round(place.rating * 10) / 10 : null,
    antalAnmeldelser: typeof place.userRatingCount === "number" ? place.userRatingCount : null,
    anmeldelser,
  },
  omraader: { landingssider: areaFor(postnr), hovedomraade: byNavn },
  tillid: { garantiAar: null, certificeringer: [], forsikring: null, trustpilotUrl: null },
  farver: { primaer: null, accent: null },
  praesentationsvideo: null,
};

/* ── 4. Skriv og opsummer ────────────────────────────────────────────────── */
const json = JSON.stringify(kunde, null, 2) + "\n";
if (flags.has("--dry-run")) {
  console.log(json);
} else {
  writeFileSync(join(root, "kunde.json"), json);
  mkdirSync(join(root, "kunder"), { recursive: true });
  writeFileSync(join(root, "kunder", `${slug}.json`), json);
}

const warn = [];
if (place.websiteUri) warn.push(`Virksomheden har allerede en hjemmeside: ${place.websiteUri}`);
if (place.businessStatus && place.businessStatus !== "OPERATIONAL") warn.push(`Google angiver status: ${place.businessStatus}`);
if (place.primaryTypeDisplayName?.text) console.log(`Branche på Google: ${place.primaryTypeDisplayName.text}`);
if (!kunde.kontakt.telefon) warn.push("Intet telefonnummer på Google-profilen – udfyld kontakt.telefon.");
if (!kunde.omraader.landingssider.length) warn.push(`Postnr. ${postnr || "?"} matcher ingen færdig områdeside – områdesiderne skjules (sitet nævner ${by || "byen"} i stedet).`);

console.log(`
✔ ${flags.has("--dry-run") ? "(dry-run) " : ""}kunde.json udfyldt for: ${navn}
  Adresse:   ${[street, `${postnr} ${by}`.trim()].filter(Boolean).join(", ") || "–"}
  Telefon:   ${kunde.kontakt.telefon || "–"}
  Åbent:     ${kunde.kontakt.aabningstider}
  Google:    ${kunde.google.bedoemmelse ?? "–"} ★ (${kunde.google.antalAnmeldelser ?? 0} anmeldelser), ${anmeldelser.length} vises på sitet
  Områder:   ${kunde.omraader.landingssider.join(", ") || "ingen landingssider"}
  Domæne:    ${kunde.domaene.domaene} (forslag)
  Branch:    kunde/${slug}
${warn.map((w) => `  ⚠ ${w}`).join("\n")}
Næste skridt: npm run kunde:tjek  →  commit på branch kunde/${slug}  →  push (Vercel laver demo-linket).
`);
