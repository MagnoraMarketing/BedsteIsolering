import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Phone, BookOpen } from "lucide-react";
import { phoneHref, site } from "@/config/site";
import { BookingPanel } from "@/components/booking/BookingPanel";

export const metadata: Metadata = { title: "Tak for din henvendelse", robots: { index: false, follow: false } };

const steps = [
  ["Vi kontakter dig", "Typisk inden for én hverdag ringer vi dig op og hører nærmere om dit hus."],
  ["Besigtigelse", "Vi aftaler et tidspunkt, hvor vi kigger på huset, tager en boreprøve og måler op."],
  ["Skriftligt tilbud", "Du får et tilbud med fast pris, materialer og arbejdsløn opgjort separat."],
];

const calcSteps = [
  ["Vi gennemgår din beregning", "En rådgiver kigger dine BBR-data og svar igennem, så prisen passer til netop dit hus."],
  ["Vi ringer dig op med prisen", "Typisk inden for én hverdag får du din pris og svar på dine spørgsmål."],
  ["Fast pris efter besigtigelse", "Vil du gå videre, kommer vi forbi, måler op og giver et skriftligt tilbud med fast pris."],
];

export default async function Page({ searchParams }: { searchParams: Promise<{ kilde?: string }> }) {
  const { kilde } = await searchParams;
  const calc = kilde === "beregner";
  const tel = phoneHref();
  return (
    <section className="bg-cream">
      <div className="container-x max-w-3xl py-16 text-center md:py-24">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest-800 text-white"><CheckCircle2 size={32} /></span>
        <h1 className="mt-6 text-4xl text-forest-900 md:text-5xl">{calc ? "Tak – din beregning er sendt" : "Tak – vi har modtaget din henvendelse"}</h1>
        <p className="mt-4 text-lg text-stone-700">{calc ? "Vi kontakter dig snarest med din pris. Her er, hvad der sker nu:" : "Du modtager en bekræftelse på e-mail. Her er, hvad der sker nu:"}</p>
        <ol className="mt-10 grid gap-4 text-left md:grid-cols-3">
          {(calc ? calcSteps : steps).map(([t, d], i) => (
            <li key={t} className="card p-6">
              <span className="font-display text-3xl text-clay-600">{i + 1}</span>
              <p className="mt-2 font-semibold text-forest-900">{t}</p>
              <p className="mt-1 text-sm text-stone-700">{d}</p>
            </li>
          ))}
        </ol>
        <BookingPanel />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {tel && <a href={tel} className="btn-dark"><Phone size={18} /> Haster det? Ring {site.phone}</a>}
          <Link href="/viden" className="btn-ghost"><BookOpen size={18} /> Læs om isolering imens</Link>
        </div>
      </div>
    </section>
  );
}
