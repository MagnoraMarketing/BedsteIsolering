import type { EnergyLabelData, EnergyLabelProposal } from "./types";

/** Tal fra EMOData kan komme som tal eller tekst i både "1234.5" og "1.234,5"-format. */
export function parseNumber(v: unknown): number | null {
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (typeof v !== "string") return null;
  let s = v.replace(/[^\d,.-]/g, "");
  if (!s) return null;
  if (s.includes(",") && s.includes(".")) s = s.lastIndexOf(",") > s.lastIndexOf(".") ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "");
  else if (s.includes(",")) s = s.replace(",", ".");
  else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/** Kun gyldige mærker A2020…G (ellers null) */
export function normalizeClass(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const s = v.trim().toUpperCase();
  return /^(A2020|A2015|A2010|A[0-9]*|B|C|D|E|F|G)$/.test(s) ? s : null;
}

/** EMOData returnerer .NET-datoer som "/Date(1700000000000+0100)/" eller ISO-tekst */
export function parseDate(v: unknown): string | null {
  if (typeof v !== "string" || !v) return null;
  const ms = v.match(/\/Date\((-?\d+)/);
  const d = ms ? new Date(Number(ms[1])) : new Date(v);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

const strip = (s: unknown) => (typeof s === "string" ? s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() : "");

export function classifyProposal(headline: string, text: string): Pick<EnergyLabelProposal, "insulation" | "service"> {
  const t = `${headline} ${text}`.toLowerCase();
  if (/hulmur|hulrum/.test(t)) return { insulation: true, service: "hulmur" };
  if (/loft|tagrum|tagkonstruktion|loftsbjælkelag|skunk|hanebånd|tagetage/.test(t)) return { insulation: true, service: "loft" };
  if (/ydervæg|facade|udvendig isolering|indvendig isolering|massiv(e)? mur|efterisoler/.test(t)) return { insulation: true, service: "efterisolering" };
  if (/isoler|krybekælder|terrændæk|gulv mod|kældervæg|kældergulv/.test(t)) return { insulation: true, service: null };
  return { insulation: false, service: null };
}

type Raw = Record<string, unknown>;

/** Vælg det nyeste gyldige energimærke og normalisér det. */
export function mapEnergyLabelResponse(json: unknown, now = new Date()): EnergyLabelData | null {
  const wrap = (json as Raw)?.GetEnergyLabelImprovementSuggestionsResult as Raw | undefined;
  const labels = (wrap?.EnergyLabels as Raw[] | undefined) ?? [];
  if (!labels.length) return null;
  const withDates = labels.map((l) => ({ l, from: parseDate(l.ValidFrom), to: parseDate(l.ValidTo) }));
  withDates.sort((a, b) => (b.from ?? "").localeCompare(a.from ?? ""));
  const { l, from, to } = withDates[0];
  const building = ((l.Buildings as Raw[] | undefined) ?? [])[0] ?? {};

  const proposals: EnergyLabelProposal[] = ((l.Proposals as Raw[] | undefined) ?? [])
    .map((p) => {
      const headline = strip(p.ProposalHeadline);
      const text = strip(p.ProposalText);
      return {
        headline,
        text,
        investment: parseNumber(p.Investment),
        savingsKr: parseNumber(p.Savings),
        energySaved: p.EnergySaved ? `${strip(p.EnergySaved)}${p.EnergySavedUnit ? ` ${strip(p.EnergySavedUnit)}` : ""}` : null,
        lifetimeYears: parseNumber(p.LifeTime),
        profitable: p.Profitable === true,
        ...classifyProposal(headline, text),
      };
    })
    .filter((p) => p.headline || p.text)
    // isoleringsforslag først, derefter største besparelse
    .sort((a, b) => Number(b.insulation) - Number(a.insulation) || (b.savingsKr ?? 0) - (a.savingsKr ?? 0));

  return {
    source: "emodata",
    fetchedAt: now.toISOString(),
    labelNumber: parseNumber(l.EnergyLabelNumber),
    address: strip(l.Address) || null,
    currentLabel: normalizeClass(l.CurrentEnergyLabel),
    possibleLabelProfitable: normalizeClass(l.PossibleEnergyLabelForAllProfitableProposals),
    possibleLabelAll: normalizeClass(l.PossibleEnergyLabelForAllProposals),
    validFrom: from,
    validTo: to,
    expired: to ? new Date(to) < now : false,
    pdfUrl: typeof l.PDF === "string" && /^https:\/\//.test(l.PDF) ? l.PDF : null,
    yearBuilt: parseNumber(building.YearOfConstruction),
    heatedArea: parseNumber(building.TotalHeatedSpace),
    heatSupply: strip(building.PrimaryHeatSupplyType) || null,
    proposals,
  };
}
