import { createHmac, timingSafeEqual } from "node:crypto";

/** Verificerer Cal.com's X-Cal-Signature-256 (HMAC-SHA256 i hex af den rå body). */
export function verifyCalSignature(rawBody: string, signature: string | null, secret: string) {
  if (!signature || !secret) return false;
  const expected = createHmac("sha256", secret).update(rawBody, "utf8").digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(signature.trim().toLowerCase(), "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

export type BookingEvent = {
  trigger: "BOOKING_CREATED" | "BOOKING_RESCHEDULED" | "BOOKING_CANCELLED";
  uid: string;
  start: Date | null;
  leadId?: string;
  attendee: { name?: string; email?: string; phone?: string };
  notes?: string;
};

const STATUS: Record<BookingEvent["trigger"], string> = { BOOKING_CREATED: "booket", BOOKING_RESCHEDULED: "flyttet", BOOKING_CANCELLED: "aflyst" };
export const bookingStatusFor = (t: BookingEvent["trigger"]) => STATUS[t];

/** Læser de felter, vi bruger, fra Cal.com's webhook-payload. Ukendte triggere ignoreres (null). */
export function parseCalWebhook(body: unknown): BookingEvent | null {
  if (!body || typeof body !== "object") return null;
  const b = body as { triggerEvent?: string; payload?: Record<string, unknown> };
  const trigger = b.triggerEvent;
  if (trigger !== "BOOKING_CREATED" && trigger !== "BOOKING_RESCHEDULED" && trigger !== "BOOKING_CANCELLED") return null;
  const p = b.payload ?? {};
  const uid = typeof p.uid === "string" ? p.uid : typeof p.bookingId === "number" ? String(p.bookingId) : "";
  if (!uid) return null;
  const start = typeof p.startTime === "string" && !Number.isNaN(Date.parse(p.startTime)) ? new Date(p.startTime) : null;
  const meta = (p.metadata ?? {}) as Record<string, unknown>;
  const attendees = Array.isArray(p.attendees) ? (p.attendees as Record<string, unknown>[]) : [];
  const a = attendees[0] ?? {};
  const responses = (p.responses ?? {}) as Record<string, { value?: unknown } | undefined>;
  const resp = (k: string) => (typeof responses[k]?.value === "string" ? (responses[k]!.value as string) : undefined);
  return {
    trigger,
    uid,
    start,
    leadId: typeof meta.leadId === "string" && meta.leadId.length <= 64 ? meta.leadId : undefined,
    attendee: {
      name: (typeof a.name === "string" ? a.name : undefined) ?? resp("name"),
      email: ((typeof a.email === "string" ? a.email : undefined) ?? resp("email"))?.toLowerCase(),
      phone: (typeof a.phoneNumber === "string" ? a.phoneNumber : undefined) ?? resp("attendeePhoneNumber"),
    },
    notes: typeof p.additionalNotes === "string" ? p.additionalNotes.slice(0, 2000) : resp("notes"),
  };
}
