import { site } from "@/config/site";

/**
 * Overskriver temaets farveskalaer, når kunde.json → farver er udfyldt.
 * Hele paletten (forest-50…950 og clay-100…700) afledes af én primær- og én accentfarve,
 * så kunden kan få sine egne farver uden at røre CSS.
 */
export function BrandTheme() {
  const { primaer, accent } = site.colors;
  if (!primaer && !accent) return null;
  const mix = (c: string, pct: number, to: "white" | "black") => `color-mix(in oklab, ${c} ${pct}%, ${to})`;
  const vars: string[] = [];
  if (primaer) {
    vars.push(
      `--color-forest-950:${mix(primaer, 55, "black")}`,
      `--color-forest-900:${mix(primaer, 75, "black")}`,
      `--color-forest-800:${primaer}`,
      `--color-forest-700:${mix(primaer, 88, "white")}`,
      `--color-forest-600:${mix(primaer, 76, "white")}`,
      `--color-forest-500:${mix(primaer, 62, "white")}`,
      `--color-forest-400:${mix(primaer, 46, "white")}`,
      `--color-forest-300:${mix(primaer, 30, "white")}`,
      `--color-forest-200:${mix(primaer, 18, "white")}`,
      `--color-forest-100:${mix(primaer, 10, "white")}`,
      `--color-forest-50:${mix(primaer, 5, "white")}`,
    );
  }
  if (accent) {
    vars.push(
      `--color-clay-700:${mix(accent, 72, "black")}`,
      `--color-clay-600:${mix(accent, 86, "black")}`,
      `--color-clay-500:${accent}`,
      `--color-clay-300:${mix(accent, 60, "white")}`,
      `--color-clay-100:${mix(accent, 16, "white")}`,
    );
  }
  return <style>{`:root{${vars.join(";")}}`}</style>;
}
