/** Normaliseret energimærke til visning og lagring (kilde: Energistyrelsen, EMOData). */
export interface EnergyLabelProposal {
  headline: string;
  text: string;
  /** Investering i kr. inkl. moms ifølge energimærket */
  investment: number | null;
  /** Besparelse i kr. pr. år ifølge energimærket */
  savingsKr: number | null;
  energySaved: string | null;
  lifetimeYears: number | null;
  profitable: boolean;
  /** Forslaget handler om isolering (hulmur, loft, ydervæg m.m.) */
  insulation: boolean;
  /** Hvilken af Fair Isolerings ydelser forslaget svarer til */
  service: "hulmur" | "loft" | "efterisolering" | null;
}

export interface EnergyLabelData {
  source: "emodata";
  fetchedAt: string;
  labelNumber: number | null;
  address: string | null;
  currentLabel: string | null;
  possibleLabelProfitable: string | null;
  possibleLabelAll: string | null;
  validFrom: string | null;
  validTo: string | null;
  expired: boolean;
  pdfUrl: string | null;
  yearBuilt: number | null;
  heatedArea: number | null;
  heatSupply: string | null;
  proposals: EnergyLabelProposal[];
}

export interface EnergyLabelLookup {
  available: boolean;
  label?: EnergyLabelData;
  reason?: "not_configured" | "not_found" | "error";
}
