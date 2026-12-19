import type { LeadStatus } from "@prisma/client";

export const STATUS: Record<LeadStatus, { label: string; cls: string }> = {
  NY: { label: "Nyt lead", cls: "bg-clay-100 text-clay-700" },
  KONTAKTET: { label: "Kontaktet", cls: "bg-blue-50 text-blue-800" },
  TILBUD_SENDT: { label: "Tilbud sendt", cls: "bg-amber-50 text-amber-800" },
  OPFOELGNING: { label: "Opfølgning", cls: "bg-purple-50 text-purple-800" },
  VUNDET: { label: "Vundet", cls: "bg-forest-100 text-forest-800" },
  TABT: { label: "Tabt", cls: "bg-stone-100 text-stone-700" },
};
export const STATUS_KEYS = Object.keys(STATUS) as LeadStatus[];
export const SERVICE_LABEL: Record<string, string> = { hulmur: "Hulmur", loft: "Loft", efterisolering: "Efterisolering" };

/** Visning af en besigtigelse booket via Cal.com */
export function bookingLabel(l: { bookingStart: Date | null; bookingStatus: string | null }) {
  if (!l.bookingStatus) return null;
  const when = l.bookingStart?.toLocaleString("da-DK", { timeZone: "Europe/Copenhagen", weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const cancelled = l.bookingStatus === "aflyst";
  return { text: cancelled ? `Besigtigelse aflyst${when ? ` (${when})` : ""}` : `Besigtigelse ${when ?? "booket"}`, cls: cancelled ? "bg-stone-200 text-stone-700" : "bg-clay-100 text-clay-700" };
}
