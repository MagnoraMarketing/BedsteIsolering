/**
 * Kundedata til skabelonen. ALT, der er specifikt for den enkelte isoleringsvirksomhed,
 * ligger i /kunde.json i roden af projektet – det er den eneste fil, der skal ændres for at
 * tilpasse sitet til en ny kunde (se docs/00-tilpas-til-ny-kunde.md).
 *
 * Filen valideres her ved build. Er noget forkert, fejler build med en dansk fejlbesked.
 */
import { z } from "zod";
import raw from "../../kunde.json";

const tekst = z.string().trim();
const valgfri = z.string().trim().nullish().transform((v) => (v ? v : undefined));
const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, "skal være en hex-farve som #1f3d2f").nullish();

export const omraadeSlugs = ["koebenhavn", "nordsjaelland", "aarhus", "odense", "aalborg", "trekantomraadet"] as const;

const anmeldelse = z.object({
  forfatter: tekst.min(1),
  bedoemmelse: z.number().int().min(1).max(5),
  tekst: tekst.min(1),
  dato: z.string().regex(/^\d{4}-\d{2}(-\d{2})?$/, "dato skal være ÅÅÅÅ-MM eller ÅÅÅÅ-MM-DD"),
  kilde: tekst.default("Google"),
  link: valgfri,
});

export const kundeSchema = z.object({
  virksomhed: z.object({
    navn: tekst.min(2),
    juridiskNavn: valgfri,
    undertitel: tekst.default("Isolering & energiforbedring"),
    beskrivelse: tekst.min(40).max(300),
    cvr: z.string().trim().regex(/^(\d{8})?$/, "CVR skal være 8 cifre (eller tom)").default(""),
    stiftet: z.number().int().min(1900).max(2100).nullish(),
    indehaver: valgfri,
    omOs: tekst.min(40),
  }),
  domaene: z.object({
    domaene: tekst.min(4),
    url: z.string().url(),
  }),
  kontakt: z.object({
    telefon: valgfri,
    email: z.union([z.literal(""), z.string().email()]).nullish().transform((v) => (v ? v : undefined)),
    adresse: valgfri,
    postnr: valgfri,
    by: valgfri,
    aabningstider: tekst.default("Man–fre 8–17"),
  }),
  google: z.object({
    mapsUrl: valgfri,
    placeId: valgfri,
    bedoemmelse: z.number().min(1).max(5).nullish(),
    antalAnmeldelser: z.number().int().min(0).nullish(),
    anmeldelser: z.array(anmeldelse).default([]),
  }),
  omraader: z.object({
    landingssider: z.array(z.enum(omraadeSlugs)).default([]),
    hovedomraade: valgfri,
  }),
  tillid: z.object({
    garantiAar: z.number().int().min(1).max(50).nullish(),
    certificeringer: z.array(tekst.min(1)).default([]),
    forsikring: valgfri,
    trustpilotUrl: valgfri,
  }),
  booking: z.object({ calUrl: valgfri }).default({ calUrl: undefined }),
  farver: z.object({ primaer: hex, accent: hex }).default({ primaer: null, accent: null }),
  praesentationsvideo: z
    .object({ mp4: tekst.min(1), poster: tekst.min(1) })
    .nullish(),
});

export type Kunde = z.infer<typeof kundeSchema>;

function load(): Kunde {
  const res = kundeSchema.safeParse(raw);
  if (!res.success) {
    const msg = res.error.issues.map((i) => `  • kunde.json → ${i.path.join(".")}: ${i.message}`).join("\n");
    throw new Error(`kunde.json er ikke gyldig:\n${msg}`);
  }
  return res.data;
}

export const kunde = load();
