import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, Phone, Trash2, CalendarCheck } from "lucide-react";
import { prisma } from "@/lib/db";
import { STATUS, STATUS_KEYS, SERVICE_LABEL, bookingLabel } from "@/lib/lead-status";
import type { CalcResult } from "@/lib/pricing/engine";
import { updateLead, deleteLead } from "./actions";
import type { EnergyLabelData } from "@/lib/energylabel/types";
import { LabelBadge } from "@/components/calculator/EnergyLabelCard";

const kr = (n?: number | null) => (n == null ? "–" : `${Math.round(n).toLocaleString("da-DK")} kr.`);

const LABELS: Record<string, string> = {
  address: "Adresse", usageText: "Anvendelse", category: "Boligtype", yearBuilt: "Opført", yearRebuilt: "Om-/tilbygget", floors: "Etager",
  livingArea: "Boligareal (m²)", totalArea: "Samlet areal (m²)", footprintArea: "Bebygget areal (m²)", atticUtilizedArea: "Udnyttet tagetage (m²)", atticUtilized: "Udnyttet tagetage",
  basementArea: "Kælder (m²)", basement: "Kælder", wallMaterialText: "Ydervæg", wallMaterialCode: "Ydervæg (kode)", roofText: "Tag", heatingText: "Varmeinstallation", heatingMediumText: "Opvarmningsmiddel",
  heatSource: "Varmekilde", exteriorInsulationArea: "Udvendig efterisolering (m²)", wallType: "Vægtype", source: "Kilde", fetchedAt: "Hentet",
};
const ORDER = Object.keys(LABELS);

function Rows({ data }: { data: Record<string, unknown> | null | undefined }) {
  if (!data || typeof data !== "object") return <p className="text-sm text-stone-700">Ingen data.</p>;
  const fmt = (v: unknown) => (v === true ? "Ja" : v === false ? "Nej" : String(v));
  const entries = Object.entries(data)
    .filter(([k, v]) => v !== null && v !== undefined && v !== "" && typeof v !== "object" && (k in LABELS || !/Code$|^utm|^lat$|^lon$|Id$/.test(k)))
    .sort(([a], [b]) => (ORDER.indexOf(a) + 1 || 99) - (ORDER.indexOf(b) + 1 || 99))
    .map(([k, v]) => [LABELS[k] ?? k, k === "fetchedAt" ? new Date(String(v)).toLocaleString("da-DK") : fmt(v)] as const);
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
      {entries.map(([k, v]) => (
        <div key={k} className="contents"><dt className="text-stone-700">{k}</dt><dd className="font-medium text-forest-900">{v}</dd></div>
      ))}
    </dl>
  );
}

export default async function LeadDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const l = await prisma.lead.findUnique({ where: { id } });
  if (!l) notFound();
  const stored = l.calculation as unknown as { result?: CalcResult; pricingVersion?: number; input?: Record<string, unknown> } | null;
  const calc = stored?.result ?? null;
  const bbr = l.bbrData as Record<string, unknown> | null;
  const primary = (bbr?.primary ?? bbr) as Record<string, unknown> | null;
  const energy = l.energyLabel as unknown as EnergyLabelData | null;
  const update = updateLead.bind(null, l.id);
  const del = deleteLead.bind(null, l.id);

  return (
    <div className="max-w-5xl">
      <Link href="/admin/leads" className="inline-flex items-center gap-1.5 text-sm text-stone-700 hover:text-forest-900"><ArrowLeft size={15} /> Alle leads</Link>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="font-sans text-2xl font-semibold text-forest-900">{l.name}</h1>
        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS[l.status].cls}`}>{STATUS[l.status].label}</span>
      </div>
      <p className="mt-1 text-sm text-stone-700">Modtaget {l.createdAt.toLocaleString("da-DK")} · kilde: {l.source}{l.pagePath ? ` (${l.pagePath})` : ""}</p>
      {bookingLabel(l) && (
        <p className={`mt-3 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium ${bookingLabel(l)!.cls}`}>
          <CalendarCheck size={16} /> {bookingLabel(l)!.text}{l.bookingStatus === "flyttet" ? " (flyttet af kunden)" : ""}
        </p>
      )}

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <section className="card p-5">
            <h2 className="font-sans font-semibold text-forest-900">Kontakt</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={`tel:${l.phone.replace(/\s/g, "")}`} className="btn-dark !py-2 text-sm"><Phone size={15} /> {l.phone}</a>
              <a href={`mailto:${l.email}`} className="btn-ghost !py-2 text-sm"><Mail size={15} /> {l.email}</a>
            </div>
            <p className="mt-4 text-sm"><span className="text-stone-700">Adresse:</span> <span className="font-medium">{l.address ?? "–"}</span></p>
            <p className="mt-1 text-sm"><span className="text-stone-700">Ønsker:</span> <span className="font-medium">{l.services.map((s) => SERVICE_LABEL[s] ?? s).join(", ") || "–"}</span>{l.wallType ? ` · vægtype: ${l.wallType}` : ""}</p>
            {l.message && <p className="mt-4 whitespace-pre-wrap rounded-xl bg-sand-100 p-4 text-sm">{l.message}</p>}
            <p className="mt-4 text-xs text-stone-700">Markedsføringssamtykke: {l.marketingConsent ? `Ja (${l.marketingConsentAt?.toLocaleString("da-DK")})` : "Nej"}</p>
          </section>

          {calc && (
            <section className="card p-5">
              <h2 className="font-sans font-semibold text-forest-900">Beregning {stored?.pricingVersion != null && <span className="text-xs font-normal text-stone-700">(prismodel v{stored.pricingVersion})</span>}</h2>
              <table className="mt-3 w-full text-sm">
                <tbody className="divide-y divide-forest-900/5">
                  {calc.lines?.map((x) => (
                    <tr key={x.key}><td className="py-2">{x.label}{x.thicknessMm ? ` · ${x.thicknessMm} mm` : ""}</td><td className="py-2 text-stone-700">{x.eligible ? `${Math.round(x.areaM2)} m²` : x.note ?? "Ikke egnet"}</td><td className="py-2 text-right">{kr(x.low)} – {kr(x.high)}</td></tr>
                  ))}
                  <tr className="font-semibold"><td className="py-2">I alt</td><td /><td className="py-2 text-right">{kr(calc.totalLow)} – {kr(calc.totalHigh)}</td></tr>
                  {calc.fradrag?.enabled && <tr><td className="py-2">Håndværkerfradrag ({calc.fradrag.adults} voksne)</td><td /><td className="py-2 text-right">− {kr(calc.fradrag.value)}</td></tr>}
                  {calc.savings && <tr><td className="py-2">Estimeret besparelse</td><td /><td className="py-2 text-right">{kr(calc.savings.annualKr)}/år</td></tr>}
                </tbody>
              </table>
              {calc.warnings?.length > 0 && <ul className="mt-3 list-disc pl-5 text-sm text-clay-700">{calc.warnings.map((w) => <li key={w}>{w}</li>)}</ul>}
            </section>
          )}

          {energy && (
            <section className="card p-5">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-sans font-semibold text-forest-900">Energimærke</h2>
                <LabelBadge label={energy.currentLabel} size="sm" />
                {energy.possibleLabelProfitable && <span className="text-sm text-stone-700">→ kan blive <strong>{energy.possibleLabelProfitable}</strong> med rentable forslag</span>}
                {energy.expired && <span className="rounded-full bg-clay-100 px-2 py-0.5 text-xs text-clay-700">Udløbet</span>}
                {energy.pdfUrl && <a href={energy.pdfUrl} target="_blank" rel="noopener noreferrer" className="ml-auto text-sm text-forest-600 underline">Åbn energimærke (PDF)</a>}
              </div>
              <table className="mt-3 w-full text-sm">
                <thead className="text-left text-xs uppercase tracking-wider text-stone-700"><tr><th className="py-1.5">Forslag</th><th className="py-1.5 text-right">Investering</th><th className="py-1.5 text-right">Besparelse/år</th></tr></thead>
                <tbody className="divide-y divide-forest-900/5">
                  {energy.proposals.map((p, i) => (
                    <tr key={i} className={p.insulation ? "font-medium text-forest-900" : "text-stone-700"}>
                      <td className="py-2 pr-3">{p.headline || p.text}{p.profitable ? " ✓" : ""}</td>
                      <td className="py-2 text-right">{p.investment ? kr(p.investment) : "–"}</td>
                      <td className="py-2 text-right">{p.savingsKr ? kr(p.savingsKr) : "–"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-stone-700">Kilde: Energistyrelsen (EMOData). ✓ = rentabelt ifølge energimærket. Isoleringsforslag er fremhævet.</p>
            </section>
          )}

          <section className="card grid gap-6 p-5 md:grid-cols-2">
            <div>
              <h2 className="font-sans font-semibold text-forest-900">BBR-data (hentet)</h2>
              <div className="mt-3"><Rows data={primary} /></div>
            </div>
            <div>
              <h2 className="font-sans font-semibold text-forest-900">Bekræftet af kunden</h2>
              <div className="mt-3"><Rows data={l.bbrConfirmed as Record<string, unknown> | null} /></div>
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <form action={update} className="card p-5">
            <label className="label" htmlFor="status">Status</label>
            <select id="status" name="status" defaultValue={l.status} className="input">
              {STATUS_KEYS.map((s) => <option key={s} value={s}>{STATUS[s].label}</option>)}
            </select>
            <label className="label mt-4" htmlFor="notes">Interne noter</label>
            <textarea id="notes" name="internalNotes" rows={7} defaultValue={l.internalNotes ?? ""} className="input" />
            <button className="btn-dark mt-4 w-full">Gem</button>
          </form>
          {l.utm && <div className="card p-5"><h2 className="font-sans text-sm font-semibold text-forest-900">Kampagne (UTM)</h2><div className="mt-2"><Rows data={l.utm as Record<string, unknown>} /></div></div>}
          <form action={del} className="card p-5">
            <p className="text-sm text-stone-700">Slet lead permanent (fx ved anmodning om sletning efter GDPR).</p>
            <button className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-red-700 hover:underline"><Trash2 size={15} /> Slet lead</button>
          </form>
        </aside>
      </div>
    </div>
  );
}
