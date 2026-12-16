import Link from "next/link";
import { prisma } from "@/lib/db";
import { STATUS, STATUS_KEYS, SERVICE_LABEL, bookingLabel } from "@/lib/lead-status";

const kr = (n?: number | null) => (n ? `${n.toLocaleString("da-DK")} kr.` : "–");

export default async function Dashboard() {
  const since = new Date(Date.now() - 30 * 864e5);
  const [byStatus, last30, latest, pipeline, upcoming] = await Promise.all([
    prisma.lead.groupBy({ by: ["status"], _count: true }),
    prisma.lead.count({ where: { createdAt: { gte: since } } }),
    prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
    prisma.lead.aggregate({ where: { status: { in: ["NY", "KONTAKTET", "TILBUD_SENDT", "OPFOELGNING"] } }, _sum: { priceLow: true, priceHigh: true } }),
    prisma.lead.findMany({ where: { bookingStart: { gte: new Date() }, bookingStatus: { not: "aflyst" } }, orderBy: { bookingStart: "asc" }, take: 6 }),
  ]);
  const count = (s: string) => byStatus.find((b) => b.status === s)?._count ?? 0;
  const won = count("VUNDET");
  const lost = count("TABT");
  return (
    <div>
      <h1 className="font-sans text-2xl font-semibold text-forest-900">Overblik</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Leads seneste 30 dage" value={String(last30)} />
        <Stat label="Nye leads (ikke kontaktet)" value={String(count("NY"))} accent />
        <Stat label="Åben pipeline (vejl.)" value={`${kr(pipeline._sum.priceLow)} – ${kr(pipeline._sum.priceHigh)}`} small />
        <Stat label="Vinderrate (afsluttede)" value={won + lost ? `${Math.round((won / (won + lost)) * 100)} %` : "–"} />
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {STATUS_KEYS.map((s) => (
          <Link key={s} href={`/admin/leads?status=${s}`} className={`rounded-full px-3 py-1.5 text-sm font-medium ${STATUS[s].cls}`}>{STATUS[s].label}: {count(s)}</Link>
        ))}
      </div>
      {upcoming.length > 0 && (
        <>
          <h2 className="mt-10 font-sans text-lg font-semibold text-forest-900">Kommende besigtigelser</h2>
          <div className="card mt-3 divide-y divide-forest-900/5">
            {upcoming.map((l) => (
              <Link key={l.id} href={`/admin/leads/${l.id}`} className="flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-forest-50/50">
                <span><span className="font-semibold text-forest-900">{l.name}</span><span className="block text-sm text-stone-700">{l.address ?? l.email}</span></span>
                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${bookingLabel(l)!.cls}`}>{bookingLabel(l)!.text}</span>
              </Link>
            ))}
          </div>
        </>
      )}
      <h2 className="mt-10 font-sans text-lg font-semibold text-forest-900">Seneste leads</h2>
      <div className="card mt-3 divide-y divide-forest-900/5">
        {latest.length === 0 && <p className="p-5 text-stone-700">Ingen leads endnu.</p>}
        {latest.map((l) => (
          <Link key={l.id} href={`/admin/leads/${l.id}`} className="flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-forest-50/50">
            <span>
              <span className="font-semibold text-forest-900">{l.name}</span>
              <span className="block text-sm text-stone-700">{l.address ?? "Ingen adresse"} · {l.services.map((s) => SERVICE_LABEL[s] ?? s).join(", ") || l.source}</span>
            </span>
            <span className="flex items-center gap-3 text-sm">
              <span className="text-stone-700">{l.priceLow ? `${kr(l.priceLow)} – ${kr(l.priceHigh)}` : ""}</span>
              <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS[l.status].cls}`}>{STATUS[l.status].label}</span>
              <span className="text-stone-700/60">{l.createdAt.toLocaleDateString("da-DK")}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value, accent, small }: { label: string; value: string; accent?: boolean; small?: boolean }) {
  return (
    <div className={`card p-5 ${accent ? "!bg-forest-800 text-white" : ""}`}>
      <p className={`text-sm ${accent ? "text-white/70" : "text-stone-700"}`}>{label}</p>
      <p className={`mt-1 font-display ${small ? "text-lg" : "text-3xl"} ${accent ? "" : "text-forest-900"}`}>{value}</p>
    </div>
  );
}
