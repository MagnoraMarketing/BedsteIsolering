import "server-only";
import { cached } from "@/lib/db";
import { mapEnergyLabelResponse } from "@/lib/energylabel/parse";
import type { EnergyLabelLookup } from "@/lib/energylabel/types";

/**
 * Energimærke via Energistyrelsens EMOData-service (Basic Auth).
 * Adgang: brugernavn/adgangskode udstedes af Energistyrelsen. Uden adgang er funktionen skjult.
 */
const BASE = (process.env.EMO_BASE_URL || "https://emoweb.dk/EMOData/EMOData.svc").replace(/\/$/, "");

export const energyLabelConfigured = () => !!(process.env.EMO_USERNAME && process.env.EMO_PASSWORD);

export async function lookupEnergyLabel(addressLine: string): Promise<EnergyLabelLookup> {
  if (!energyLabelConfigured()) return { available: false, reason: "not_configured" };
  const q = addressLine.trim().replace(/\s+/g, " ").slice(0, 160);
  if (q.length < 5) return { available: false, reason: "not_found" };
  try {
    return await cached(
      `emo:v1:${q.toLowerCase()}`,
      30 * 86400,
      async () => {
        const auth = Buffer.from(`${process.env.EMO_USERNAME}:${process.env.EMO_PASSWORD}`).toString("base64");
        const res = await fetch(`${BASE}/GetEnergyLabelImprovementSuggestions/${encodeURIComponent(q)}`, {
          headers: { Authorization: `Basic ${auth}`, Accept: "application/json" },
          signal: AbortSignal.timeout(12000),
        });
        if (!res.ok) throw new Error(`EMOData HTTP ${res.status}`);
        const json = await res.json();
        const status = json?.GetEnergyLabelImprovementSuggestionsResult?.Response?.Status as string | undefined;
        if (status && !["RESULT_OK", "RESULT_EMPTY", "HIDDEN"].includes(status)) throw new Error(`EMOData ${status}`);
        const label = mapEnergyLabelResponse(json);
        return label ? ({ available: true, label } as EnergyLabelLookup) : ({ available: false, reason: "not_found" } as EnergyLabelLookup);
      },
      // gem også "ingen mærke" i cachen – men aldrig fejl
      () => true,
    );
  } catch (e) {
    console.error("[energimærke]", e instanceof Error ? e.message : e);
    return { available: false, reason: "error" };
  }
}
