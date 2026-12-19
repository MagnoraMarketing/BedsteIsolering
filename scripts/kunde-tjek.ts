/**
 * Validerer /kunde.json og viser, hvad der mangler, før en demo sendes til kunden.
 *   npm run kunde:tjek
 */
import { readFileSync } from "node:fs";
import { kundeSchema } from "../src/config/kunde";

const raw = JSON.parse(readFileSync(new URL("../kunde.json", import.meta.url), "utf8"));
const res = kundeSchema.safeParse(raw);
if (!res.success) {
  console.error("\n✖ kunde.json er ikke gyldig:");
  for (const i of res.error.issues) console.error(`  • ${i.path.join(".")}: ${i.message}`);
  process.exit(1);
}
const k = res.data;
const warn: string[] = [];
if (k.virksomhed.navn === "Isoleringsfirma Eksempel") warn.push("virksomhed.navn er stadig skabelonens eksempelnavn");
if (!k.kontakt.telefon) warn.push("kontakt.telefon mangler (vises ikke på sitet)");
if (!k.kontakt.adresse) warn.push("kontakt.adresse mangler");
if (!k.google.mapsUrl) warn.push("google.mapsUrl mangler (ingen link til Google-anmeldelser)");
if (k.omraader.landingssider.length === 0) warn.push("omraader.landingssider er tom – områdesiderne skjules");
if (k.virksomhed.beskrivelse.length > 160) warn.push(`virksomhed.beskrivelse er ${k.virksomhed.beskrivelse.length} tegn – hold den under 160 (bruges som meta-beskrivelse i Google)`);
if (!k.virksomhed.beskrivelse.includes(k.virksomhed.navn)) warn.push("virksomhed.beskrivelse nævner ikke firmanavnet");
if (!k.virksomhed.omOs.includes(k.virksomhed.navn)) warn.push("virksomhed.omOs nævner ikke firmanavnet");

console.log(`\n✔ kunde.json er gyldig: ${k.virksomhed.navn} (${k.domaene.domaene})`);
console.log(`  ${k.google.anmeldelser.length} Google-anmeldelser · områder: ${k.omraader.landingssider.join(", ") || "ingen"}`);
for (const w of warn) console.log(`  ⚠ ${w}`);
console.log("");
