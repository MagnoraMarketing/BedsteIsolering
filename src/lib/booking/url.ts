import type { BookingPrefill } from "./prefill";

/** Er bookinglinket en Cal.com-side, der kan indlejres med forudfyldning? */
export function isCalUrl(url: string) {
  try {
    const h = new URL(url).hostname;
    return h === "cal.com" || h.endsWith(".cal.com") || h === "cal.eu" || h.endsWith(".cal.eu");
  } catch {
    return false;
  }
}

/** Bygger Cal.com-link med forudfyldte felter og lead-id som metadata (returneres i webhooken). */
export function buildBookingUrl(base: string, p: BookingPrefill, embed: boolean) {
  const u = new URL(base);
  if (!isCalUrl(base)) return u.toString();
  if (embed) u.searchParams.set("embed", "true");
  if (p.name && p.name !== "Ikke oplyst") u.searchParams.set("name", p.name);
  if (p.email) u.searchParams.set("email", p.email);
  if (p.phone) u.searchParams.set("attendeePhoneNumber", p.phone);
  if (p.address) u.searchParams.set("notes", `Adresse: ${p.address}`);
  if (p.leadId && !p.leadId.startsWith("unsaved-")) u.searchParams.set("metadata[leadId]", p.leadId);
  return u.toString();
}
