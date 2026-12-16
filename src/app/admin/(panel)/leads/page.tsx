import Link from "next/link";
import type { LeadStatus, Prisma } from "@prisma/client";
import { Download, Search } from "lucide-react";
import { prisma } from "@/lib/db";
import { STATUS, STATUS_KEYS, SERVICE_LABEL, bookingLabel } from "@/lib/lead-status";

const kr = (n?: number | null) => (n ? n.toLocaleString("da-DK") : "");

export default async function Leads({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  const sp = await searchParams;
  const status = STATUS_KEYS.includes(sp.status as LeadStatus) ? (sp.status as LeadStatus) : undefined;
  const q = sp.q?.trim();
  const where: Prisma.LeadWhereInput = {
    ...(status ? { status } : {}),
    ...(q ? { OR: ["name", "email", "phone", "address", "city", "postalCode"].map((f) => ({ [f]: { contains: q, mode: "insensitive" } })) } : {}),
  };
  const leads = await prisma.lead.findMany({ where, orderBy: { createdAt: "desc" }, take: 300 });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-sans text-2xl font-semibold text-forest-900">Leads <span className="text-stone-700/60">({leads.length})</span></h1>
        <a href="/api/admin/leads/export" className="btn-ghost !py-2 text-sm"><Download size={16} /> Eksportér CSV</a>
      </div>
      <form className="mt-5 flex flex-wrap gap-2">
        <div className="relative min-w-60 flex-1">
          <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-700/50" />
          <input name="q" defaultValue={q} placeholder="Søg navn, telefon, e-mail, adresse…" className="input !pl-10" />
        </div>
        <select name="status" defaultValue={status ?? ""} className="input !w-auto">
          <option value="">Alle statusser</option>
          {STATUS_KEYS.map((s) => <option key={s} value={s}>{STATUS[s].label}</option>)}
        </select>
        <button className="btn-dark !py-2">Filtrér</button>
      </form>
      <div className="card mt-5 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-forest-900/10 text-xs uppercase tracking-wider text-stone-700">
            <tr><th className="p-3">Dato</th><th className="p-3">Navn</th><th className="p-3">Adresse</th><th className="p-3">Ydelser</th><th className="p-3 text-right">Pris (kr.)</th><th className="p-3">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-forest-900/5">
            {leads.map((l) => (
              <tr key={l.id} className="hover:bg-forest-50/50">
                <td className="whitespace-nowrap p-3 text-stone-700">{l.createdAt.toLocaleString("da-DK", { dateStyle: "short", timeStyle: "short" })}</td>
                <td className="p-3"><Link href={`/admin/leads/${l.id}`} className="font-semibold text-forest-900 hover:underline">{l.name}</Link><span className="block text-stone-700">{l.phone}</span></td>
                <td className="p-3">{l.address ?? "–"}</td>
                <td className="p-3">{l.services.map((s) => SERVICE_LABEL[s] ?? s).join(", ") || <span className="text-stone-700">{l.source}</span>}</td>
                <td className="whitespace-nowrap p-3 text-right">{l.priceLow ? `${kr(l.priceLow)}–${kr(l.priceHigh)}` : "–"}</td>
                <td className="p-3"><span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${STATUS[l.status].cls}`}>{STATUS[l.status].label}</span>{bookingLabel(l) && <span className={`mt-1 block w-fit whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${bookingLabel(l)!.cls}`}>{bookingLabel(l)!.text}</span>}</td>
              </tr>
            ))}
            {leads.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-stone-700">Ingen leads matcher.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
