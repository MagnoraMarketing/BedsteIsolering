import { describe, expect, it } from "vitest";
import { classifyProposal, mapEnergyLabelResponse, normalizeClass, parseDate, parseNumber } from "@/lib/energylabel/parse";

// Testdata opbygget efter feltnavnene i EMOData's swagger (GetEnergyLabelImprovementSuggestionsResultWrapper)
const fixture = {
  GetEnergyLabelImprovementSuggestionsResult: {
    NumberOfEnergyLabelsFound: 2,
    Response: { Status: "RESULT_OK" },
    EnergyLabels: [
      { EnergyLabelNumber: 100000001, CurrentEnergyLabel: "F", ValidFrom: "/Date(1262304000000+0100)/", ValidTo: "/Date(1577836800000+0100)/", Proposals: [] },
      {
        EnergyLabelNumber: 311234567,
        Address: "Testvej 1, 1234 Testby",
        CurrentEnergyLabel: "D",
        PossibleEnergyLabelForAllProfitableProposals: "B",
        PossibleEnergyLabelForAllProposals: "A2015",
        ValidFrom: "2022-03-01T00:00:00",
        ValidTo: "2032-03-01T00:00:00",
        PDF: "https://example.org/label.pdf",
        Buildings: [{ YearOfConstruction: 1968, TotalHeatedSpace: 142, PrimaryHeatSupplyType: "Fjernvarme" }],
        Proposals: [
          { ProposalHeadline: "Udskiftning af vinduer", ProposalText: "Nye 3-lags ruder", Investment: 95000, Savings: "2.150", Profitable: false, LifeTime: 30 },
          { ProposalHeadline: "Hulmursisolering", ProposalText: "Hulmuren efterisoleres med granulat", Investment: 21000, Savings: "4.300,50", Profitable: true, LifeTime: 40 },
          { ProposalHeadline: "Efterisolering af loft", ProposalText: "Loftet efterisoleres til 300 mm", Investment: 18000, Savings: "1800", Profitable: true },
        ],
      },
    ],
  },
};

describe("energimærke-parser", () => {
  it("vælger det nyeste mærke og normaliserer felterne", () => {
    const l = mapEnergyLabelResponse(fixture, new Date("2026-12-01"))!;
    expect(l.labelNumber).toBe(311234567);
    expect(l.currentLabel).toBe("D");
    expect(l.possibleLabelProfitable).toBe("B");
    expect(l.possibleLabelAll).toBe("A2015");
    expect(l.expired).toBe(false);
    expect(l.yearBuilt).toBe(1968);
    expect(l.heatSupply).toBe("Fjernvarme");
    expect(l.pdfUrl).toBe("https://example.org/label.pdf");
  });

  it("sorterer isoleringsforslag først og kobler dem til ydelser", () => {
    const l = mapEnergyLabelResponse(fixture)!;
    expect(l.proposals.map((p) => p.service)).toEqual(["hulmur", "loft", null]);
    expect(l.proposals[0].savingsKr).toBeCloseTo(4300.5);
    expect(l.proposals[2].insulation).toBe(false);
  });

  it("markerer udløbne mærker og håndterer tomt svar", () => {
    const old = { GetEnergyLabelImprovementSuggestionsResult: { EnergyLabels: [fixture.GetEnergyLabelImprovementSuggestionsResult.EnergyLabels[0]] } };
    expect(mapEnergyLabelResponse(old, new Date("2026-12-01"))!.expired).toBe(true);
    expect(mapEnergyLabelResponse({ GetEnergyLabelImprovementSuggestionsResult: { EnergyLabels: [] } })).toBeNull();
    expect(mapEnergyLabelResponse(null)).toBeNull();
  });

  it("parser danske og engelske talformater", () => {
    expect(parseNumber("1.234,5")).toBeCloseTo(1234.5);
    expect(parseNumber("1,234.5")).toBeCloseTo(1234.5);
    expect(parseNumber("4.300")).toBe(4300);
    expect(parseNumber("12,5 kr")).toBeCloseTo(12.5);
    expect(parseNumber("")).toBeNull();
    expect(parseNumber(undefined)).toBeNull();
  });

  it("validerer energiklasser, datoer og klassifikation", () => {
    expect(normalizeClass(" c ")).toBe("C");
    expect(normalizeClass("X")).toBeNull();
    expect(parseDate("/Date(0)/")).toBe("1970-01-01T00:00:00.000Z");
    expect(classifyProposal("Efterisolering af ydervæg", "")).toEqual({ insulation: true, service: "efterisolering" });
    expect(classifyProposal("Ny varmepumpe", "")).toEqual({ insulation: false, service: null });
  });
});
