"use client";
import { ExternalLink, Leaf } from "lucide-react";
import type { EnergyLabelData } from "@/lib/energylabel/types";

/** Officielle energimærkefarver (A grøn → G rød) */
export const LABEL_COLORS: Record<string, string> = {
  A: "#00843d", B: "#4ba946", C: "#b7d433", D: "#fff200", E: "#fcb814", F: "#f37021", G: "#ed1c24",
};
const color = (l: string | null) => (l ? LABEL_COLORS[l[0]] ?? "#9ca3af" : "#9ca3af");
const textOn = (l: string | null) => (l && ["C", "D", "E"].includes(l[0]) ? "#1b1d1a" : "#fff");
const kr = (n: number) => `${Math.round(n).toLocaleString("da-DK")} kr.`;
const date = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("da-DK", { day: "numeric", month: "short", year: "numeric" }) : "–");

export function LabelBadge({ label, size = "md" }: { label: string | null; size?: "sm" | "md" }) {
  return (
    <span
      className={`inline-grid place-items-center rounded-lg font-display font-semibold ${size === "sm" ? "h-7 min-w-7 px-1.5 text-base" : "h-14 min-w-14 px-2 text-3xl"}`}
      style={{ background: color(label), color: textOn(label) }}
      aria-label={label ? `Energimærke ${label}` : "Ukendt energimærke"}
    >
      {label ?? "?"}
    </span>
  );
}

export function EnergyLabelCard({ label }: { label: EnergyLabelData }) {
  const insulation = label.proposals.filter((p) => p.insulation).slice(0, 3);
  return (
    <section className="mt-6 rounded-2xl border border-forest-900/10 bg-white p-5" aria-label="Boligens energimærke">
      <div className="flex flex-wrap items-center gap-4">
        <LabelBadge label={label.currentLabel} />
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-forest-900">Boligens energimærke{label.currentLabel ? `: ${label.currentLabel}` : ""}</p>
          <p className="text-sm text-stone-700">
            {label.expired ? `Udløbet ${date(label.validTo)} – oplysningerne kan være forældede` : `Gyldigt til ${date(label.validTo)}`}
          </p>
        </div>
        {label.possibleLabelProfitable && label.possibleLabelProfitable !== label.currentLabel && (
          <div className="flex items-center gap-2 text-sm text-forest-900">
            <span>Kan blive</span> <LabelBadge label={label.possibleLabelProfitable} size="sm" />
            <span className="text-stone-700">med rentable forbedringer</span>
          </div>
        )}
      </div>
      {insulation.length > 0 ? (
        <div className="mt-4">
          <p className="text-sm font-semibold text-forest-900">Energikonsulentens forslag om isolering</p>
          <ul className="mt-2 space-y-2">
            {insulation.map((p, i) => (
              <li key={i} className="flex gap-3 rounded-xl bg-forest-50/70 p-3 text-sm">
                <Leaf size={17} className="mt-0.5 shrink-0 text-forest-600" />
                <span className="min-w-0">
                  <span className="block font-medium text-forest-900">{p.headline || p.text}</span>
                  {p.savingsKr ? <span className="block text-stone-700">Besparelse ifølge energimærket: ca. {kr(p.savingsKr)} om året{p.profitable ? " · rentabelt" : ""}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-4 text-sm text-stone-700">Energimærket indeholder ingen forslag om isolering.</p>
      )}
      <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-700/80">
        <span>Kilde: Energistyrelsens energimærkeregister{label.labelNumber ? ` (nr. ${label.labelNumber})` : ""}.</span>
        {label.pdfUrl && <a href={label.pdfUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline">Se hele energimærket <ExternalLink size={12} /></a>}
      </p>
    </section>
  );
}
