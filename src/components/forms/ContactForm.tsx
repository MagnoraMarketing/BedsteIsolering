"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { track } from "@/lib/track";
import { site } from "@/config/site";
import { saveBookingPrefill } from "@/lib/booking/prefill";

/** Kort kontaktformular (3 felter + valgfri besked) til servicesider og kontaktsiden. */
export function ContactForm({ source = "kontakt", title, compact = false }: { source?: string; title?: string; compact?: boolean }) {
  const router = useRouter();
  const [f, setF] = useState({ name: "", phone: "", email: "", address: "", message: "", marketing: false, website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [err, setErr] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const startedAt = useRef(Date.now());
  const consentText = `Ja tak, ${site.name} må sende mig nyheder og gode råd om energiforbedring på e-mail. Samtykket kan altid trækkes tilbage.`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setErr(null);
    setErrors({});
    try {
      const utm = Object.fromEntries([...new URLSearchParams(window.location.search)].filter(([k]) => k.startsWith("utm_") || k === "gclid"));
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.name, phone: f.phone, email: f.email, address: f.address || undefined, message: f.message || undefined,
          source, pagePath: window.location.pathname, marketingConsent: f.marketing, consentText: f.marketing ? consentText : undefined,
          utm: Object.keys(utm).length ? utm : undefined, website: f.website || undefined, startedAt: startedAt.current,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrors(json.fields ?? {});
        setErr(json.error ?? "Noget gik galt. Prøv igen.");
        return;
      }
      track("generate_lead", { source });
      saveBookingPrefill({ leadId: json.id, name: f.name, email: f.email, phone: f.phone, address: f.address || undefined });
      router.push(`/tak?kilde=${encodeURIComponent(source)}`);
    } catch {
      setErr("Vi kunne ikke sende din besked. Prøv igen.");
    } finally {
      setSending(false);
    }
  }

  const field = (id: keyof typeof f, label: string, type = "text", autoComplete?: string, optional = false) => (
    <div>
      <label htmlFor={`cf-${source}-${id}`} className="label">{label}{optional && <span className="font-normal text-stone-700/60"> (valgfri)</span>}</label>
      <input
        id={`cf-${source}-${id}`}
        type={type}
        autoComplete={autoComplete}
        className={`input ${errors[id] ? "!border-red-400" : ""}`}
        value={f[id] as string}
        onChange={(e) => setF({ ...f, [id]: e.target.value })}
        aria-invalid={!!errors[id]}
      />
      {errors[id] && <p className="mt-1 text-sm text-red-700">{errors[id]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      {title && <h3 className="text-2xl text-forest-900">{title}</h3>}
      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        {field("name", "Navn", "text", "name")}
        {field("phone", "Telefon", "tel", "tel")}
        {field("email", "E-mail", "email", "email")}
        {field("address", "Boligens adresse", "text", "street-address", true)}
      </div>
      <div>
        <label htmlFor={`cf-${source}-message`} className="label">Hvad kan vi hjælpe med? <span className="font-normal text-stone-700/60">(valgfri)</span></label>
        <textarea id={`cf-${source}-message`} rows={compact ? 3 : 4} className="input" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} className="hidden" aria-hidden />
      <label className="flex cursor-pointer items-start gap-3 text-sm text-stone-700">
        <input type="checkbox" className="mt-0.5 h-4 w-4 accent-forest-700" checked={f.marketing} onChange={(e) => setF({ ...f, marketing: e.target.checked })} />
        <span>{consentText}</span>
      </label>
      <p className="text-xs text-stone-700/80">Vi bruger dine oplysninger til at besvare din henvendelse. Læs vores <Link href="/privatlivspolitik" className="underline">privatlivspolitik</Link>.</p>
      {err && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">{err}</p>}
      <button type="submit" disabled={sending} className="btn-primary w-full sm:w-auto">
        {sending ? <Loader2 size={18} className="animate-spin" /> : <ArrowRight size={18} />} Få et uforpligtende tilbud
      </button>
    </form>
  );
}
