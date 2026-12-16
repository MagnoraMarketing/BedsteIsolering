import { z } from "zod";

/**
 * Konfigurerbar prismodel. Gemmes i databasen (PricingConfig) og redigeres i /admin/priser.
 * Standardværdierne er vejledende markedsniveauer og SKAL kalibreres af kunden før lancering.
 * Alle priser er inkl. moms.
 */

const service = z.object({
  label: z.string(),
  enabled: z.boolean(),
  materialPerM2: z.number().min(0),
  laborPerM2: z.number().min(0),
  minPrice: z.number().min(0),
  /** Fast tillæg pr. opgave (opstart, kørsel, afdækning) */
  startFee: z.number().min(0),
});

export const pricingSchema = z.object({
  services: z.object({
    hulmur: service,
    loft: service,
    efterisolering: service,
  }),
  /** Pris ud fra ønsket isoleringstykkelse – bruges når væg/isolering ikke kan aflæses i BBR, eller kunden selv vælger tykkelse */
  thickness: z.object({
    enabled: z.boolean(),
    /** Pris pr. m² pr. 100 mm isolering (inkl. moms) */
    pricePerM2Per100mm: z.number().min(0),
    /** Andel af prisen der er arbejdsløn (bruges til håndværkerfradrag) */
    laborSharePct: z.number().min(0).max(100),
    minMm: z.number().int().min(10),
    maxMm: z.number().int().max(1000),
    defaultMm: z.object({ hulmur: z.number().int(), loft: z.number().int(), efterisolering: z.number().int() }),
    /** Isoleringsmaterialets varmeledningsevne (W/mK) til besparelsesberegning */
    lambda: z.number().positive(),
  }),
  surcharges: z.object({
    /** Tillæg i % for huse opført før dette år (skrøbeligt murværk, uensartet hulmur) */
    oldHouseBeforeYear: z.number().int(),
    oldHousePct: z.number(),
    /** Tillæg i % pr. etage ud over den første (stillads/lift) */
    perExtraFloorPct: z.number(),
    /** Ekstra usikkerhed (bredere interval) når vægtypen er ukendt */
    unknownWallRangePct: z.number(),
    /** Tillæg i % for loftisolering når tagetagen er udnyttet (skunk/hanebånd – mere besværligt) */
    utilizedAtticPct: z.number(),
  }),
  discounts: z.object({
    /** Rabat i % når der vælges flere ydelser samtidig */
    comboPct: z.number().min(0).max(50),
    /** Generel kampagnerabat i % (0 = ingen) */
    campaignPct: z.number().min(0).max(50),
    campaignLabel: z.string(),
  }),
  range: z.object({
    lowPct: z.number(),
    highPct: z.number(),
    roundTo: z.number().int().min(1),
  }),
  geometry: z.object({
    wallHeightPerFloor: z.number().positive(),
    /** Andel af facaden der er vinduer/døre (fratrækkes) */
    openingsPct: z.number().min(0).max(60),
    /** Bygningens forhold mellem længde og bredde */
    aspectRatio: z.number().min(1).max(5),
    /** Andel af ydervægge der er udvendige (rækkehus deler vægge med naboer) */
    exteriorWallShare: z.object({
      parcelhus: z.number(),
      raekkehus: z.number(),
      dobbelthus: z.number(),
      etagebolig: z.number(),
      sommerhus: z.number(),
      stuehus: z.number(),
      andet: z.number(),
    }),
  }),
  fradrag: z.object({
    year: z.number().int(),
    /** Maks. fradrag pr. voksen (håndværkerfradrag, grøn del) */
    maxPerAdult: z.number().min(0),
    /** Fradragets skatteværdi i % */
    taxValuePct: z.number().min(0).max(100),
    enabled: z.boolean(),
  }),
  energy: z.object({
    /** Graddage (normalår) */
    degreeDays: z.number().positive(),
    /** Varmepris kr. pr. kWh leveret varme (efter virkningsgrad/COP) */
    heatPrice: z.object({
      fjernvarme: z.number(),
      naturgas: z.number(),
      olie: z.number(),
      el: z.number(),
      varmepumpe: z.number(),
      biobraendsel: z.number(),
    }),
    /** U-værdier (W/m²K) */
    uWall: z.object({ uninsulatedCavity: z.number(), partlyInsulatedCavity: z.number(), afterCavity: z.number(), solidWall: z.number(), afterExternal: z.number() }),
    uAtticAfter: z.number(),
    /** Antaget eksisterende loft-U-værdi efter opførelsesperiode */
    uAtticByEra: z.array(z.object({ toYear: z.number().int(), u: z.number() })),
    /** CO₂ g/kWh varme (gennemsnit) */
    co2PerKwh: z.number(),
  }),
  disclaimer: z.string(),
});

export type PricingConfig = z.infer<typeof pricingSchema>;
export type ServiceKey = keyof PricingConfig["services"];
export const SERVICE_KEYS: ServiceKey[] = ["hulmur", "loft", "efterisolering"];

export const defaultPricing: PricingConfig = {
  services: {
    hulmur: { label: "Hulmursisolering", enabled: true, materialPerM2: 95, laborPerM2: 110, minPrice: 9500, startFee: 2500 },
    loft: { label: "Loftisolering", enabled: true, materialPerM2: 140, laborPerM2: 120, minPrice: 8500, startFee: 2000 },
    efterisolering: { label: "Efterisolering af ydervæg", enabled: true, materialPerM2: 550, laborPerM2: 850, minPrice: 25000, startFee: 5000 },
  },
  thickness: {
    enabled: true,
    pricePerM2Per100mm: 160,
    laborSharePct: 50,
    minMm: 50,
    maxMm: 500,
    defaultMm: { hulmur: 100, loft: 200, efterisolering: 100 },
    lambda: 0.037,
  },
  surcharges: {
    oldHouseBeforeYear: 1930,
    oldHousePct: 10,
    perExtraFloorPct: 8,
    unknownWallRangePct: 15,
    utilizedAtticPct: 20,
  },
  discounts: { comboPct: 5, campaignPct: 0, campaignLabel: "" },
  range: { lowPct: -10, highPct: 15, roundTo: 500 },
  geometry: {
    wallHeightPerFloor: 2.7,
    openingsPct: 18,
    aspectRatio: 1.7,
    exteriorWallShare: { parcelhus: 1, raekkehus: 0.55, dobbelthus: 0.78, etagebolig: 1, sommerhus: 1, stuehus: 1, andet: 1 },
  },
  fradrag: { year: 2026, maxPerAdult: 9000, taxValuePct: 26, enabled: true },
  energy: {
    degreeDays: 2906,
    heatPrice: { fjernvarme: 0.75, naturgas: 1.05, olie: 1.45, el: 2.3, varmepumpe: 0.8, biobraendsel: 0.85 },
    uWall: { uninsulatedCavity: 1.45, partlyInsulatedCavity: 0.8, afterCavity: 0.42, solidWall: 1.7, afterExternal: 0.25 },
    uAtticAfter: 0.12,
    uAtticByEra: [
      { toYear: 1960, u: 0.75 },
      { toYear: 1977, u: 0.4 },
      { toYear: 1997, u: 0.25 },
      { toYear: 2009, u: 0.18 },
      { toYear: 9999, u: 0.13 },
    ],
    co2PerKwh: 110,
  },
  disclaimer:
    "Prisen er vejledende og baseret på BBR-oplysninger og dine svar. Den endelige pris afhænger af en faglig vurdering af hulrum, murværk, adgangsforhold og konstruktion og fremgår altid af et skriftligt tilbud.",
};
