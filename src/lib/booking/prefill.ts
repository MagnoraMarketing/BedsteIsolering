"use client";
/** Gemmer kundens kontaktdata kortvarigt i fanen, så bookingkalenderen på tak-siden kan forudfyldes. */
const KEY = "fi_booking_prefill";

export type BookingPrefill = { leadId?: string; name?: string; email?: string; phone?: string; address?: string };

export function saveBookingPrefill(p: BookingPrefill) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* privat tilstand e.l. – kalenderen virker blot uden forudfyldning */
  }
}

export function readBookingPrefill(): BookingPrefill {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as BookingPrefill) : {};
  } catch {
    return {};
  }
}
