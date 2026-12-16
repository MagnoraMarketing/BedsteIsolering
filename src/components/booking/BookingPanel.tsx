"use client";
import { useEffect, useState } from "react";
import { CalendarCheck, ExternalLink } from "lucide-react";
import { readBookingPrefill, type BookingPrefill } from "@/lib/booking/prefill";
import { buildBookingUrl, isCalUrl } from "@/lib/booking/url";
import { track } from "@/lib/track";
import { site } from "@/config/site";

const BOOKING_URL = site.bookingUrl;

/**
 * Kunden vælger selv tid til gratis besigtigelse. Kalenderen (Cal.com) indlæses først ved klik,
 * så der ikke sættes tredjeparts-cookies, før kunden selv vælger den.
 */
export function BookingPanel({ title = "Vælg selv tid til gratis besigtigelse", intro }: { title?: string; intro?: string }) {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill>({});
  useEffect(() => setPrefill(readBookingPrefill()), []);

  if (!BOOKING_URL) return null;
  const embeddable = isCalUrl(BOOKING_URL);

  return (
    <div className="card mt-10 p-6 text-left md:p-8">
      <div className="flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-clay-100 text-clay-700"><CalendarCheck size={24} /></span>
        <div>
          <h2 className="text-2xl text-forest-900">{title}</h2>
          <p className="mt-1 text-stone-700">
            {intro ?? "Spring ventetiden over: Book et tidspunkt, hvor vi kommer forbi, tager en boreprøve og måler op. Det er gratis og uforpligtende."}
          </p>
        </div>
      </div>
      {open && embeddable ? (
        <iframe
          title="Book besigtigelse"
          src={buildBookingUrl(BOOKING_URL, prefill, true)}
          className="mt-6 h-[720px] w-full rounded-xl border border-stone-200 bg-white"
          loading="lazy"
        />
      ) : (
        <div className="mt-6 flex flex-wrap gap-3">
          {embeddable ? (
            <button type="button" className="btn-primary" onClick={() => { setOpen(true); track("booking_opened", { mode: "embed" }); }}>
              <CalendarCheck size={18} /> Se ledige tider
            </button>
          ) : (
            <a href={buildBookingUrl(BOOKING_URL, prefill, false)} target="_blank" rel="noopener" className="btn-primary" onClick={() => track("booking_opened", { mode: "link" })}>
              <CalendarCheck size={18} /> Se ledige tider <ExternalLink size={16} />
            </a>
          )}
          <p className="self-center text-xs text-stone-500">Kalenderen leveres af Cal.com og indlæses først, når du klikker.</p>
        </div>
      )}
    </div>
  );
}
