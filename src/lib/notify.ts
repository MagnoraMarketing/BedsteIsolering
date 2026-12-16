import "server-only";
import type { Lead } from "@prisma/client";
import { site } from "@/config/site";
import type { CalcResult } from "@/lib/pricing/engine";
import type { EnergyLabelData } from "@/lib/energylabel/types";
import { HOUSING_LABELS, ROOF_CODES, WALL_MATERIAL_CODES, label, type HousingCategory } from "@/lib/bbr/codes";

/**
 * Leadnotifikation. Prioritet: Resend → SMTP → log. Valgfri webhook (CRM/Slack/Zapier).
 * Fejl i notifikation må aldrig få leadet til at gå tabt – leadet er gemt før dette kaldes.
 */

const kr = (n?: number | null) => (n == null ? "–" : `${Math.round(n).toLocaleString("da-DK")} kr.`);
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const SERVICE_LABELS: Record<string, string> = { hulmur: "Hulmursisolering", loft: "Loftisolering", efterisolering: "Efterisolering" };

async function sendMail(to: string, subject: string, html: string, replyTo?: string, fallbackRows?: Record<string, string>) {
  const from = process.env.MAIL_FROM || `${site.name} <noreply@${site.domain}>`;
  if (process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject, html, reply_to: replyTo }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return;
  }
  if (process.env.SMTP_HOST) {
    const nodemailer = await import("nodemailer");
    const t = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    });
    await t.sendMail({ from, to, subject, html, replyTo });
    return;
  }
  if (fallbackRows && process.env.LEAD_FORMSUBMIT !== "false") {
    // Nødløsning uden mailopsætning: FormSubmit videresender til modtageren (kræver én aktiveringsklik første gang)
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ _subject: subject, _template: "table", _captcha: "false", ...(replyTo && { _replyto: replyTo }), ...fallbackRows }),
      signal: AbortSignal.timeout(10000),
    });
    const json = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
    if (!res.ok || String(json.success) !== "true") throw new Error(`FormSubmit ${res.status}: ${json.message ?? ""}`);
    return;
  }
  throw new Error(`Ingen mailudbyder konfigureret (RESEND_API_KEY eller SMTP_HOST) – mail til ${to} ikke sendt: "${subject}"`);
}

const HEAT: Record<string, string> = { fjernvarme: "Fjernvarme", naturgas: "Naturgas", olie: "Olie", el: "Elvarme", varmepumpe: "Varmepumpe", biobraendsel: "Træpiller/biobrændsel" };
const yesNo = (v: unknown) => (v === true ? "Ja" : v === false ? "Nej" : "–");

/** Alle felter til sælgeren som [label, tekst]. Tekst er ikke HTML-escapet. */
function leadRows(lead: Lead): [string, string][] {
  const calc = lead.calculation as unknown as { result?: CalcResult } | null;
  const r = calc?.result;
  const bbr = (lead.bbrConfirmed ?? {}) as Record<string, unknown>;
  const str = (v: unknown, unit = "") => (v === null || v === undefined || v === "" ? "–" : `${v}${unit}`);
  return [
    ["Telefon", lead.phone],
    ["E-mail", lead.email],
    ["Navn", lead.name],
    ["Adresse", lead.address ?? "–"],
    ["Ønsker", lead.services.map((s) => SERVICE_LABELS[s] ?? s).join(", ") || "–"],
    ["Vægtype (kundens svar)", lead.wallType ?? "–"],
    ["Boligtype (BBR)", HOUSING_LABELS[bbr.category as HousingCategory] ?? str(bbr.category)],
    ["Byggeår (BBR)", str(bbr.yearBuilt)],
    ["Etager (BBR)", str(bbr.floors)],
    ["Boligareal (BBR)", str(bbr.livingArea, " m²")],
    ["Bebygget areal (BBR)", str(bbr.footprintArea, " m²")],
    ["Ydervæg materiale (BBR)", label(WALL_MATERIAL_CODES, bbr.wallMaterialCode as string) ?? "–"],
    ["Tag (BBR)", label(ROOF_CODES, bbr.roofCode as string) ?? "–"],
    ["Opvarmning (BBR)", HEAT[bbr.heatSource as string] ?? str(bbr.heatSource)],
    ["Udnyttet tagetage", yesNo(bbr.atticUtilized)],
    ["Kælder", yesNo(bbr.basement)],
    ["Ydervæg (estimeret)", lead.wallAreaM2 ? `${Math.round(lead.wallAreaM2)} m²` : "–"],
    ["Loft (estimeret)", lead.atticAreaM2 ? `${Math.round(lead.atticAreaM2)} m²` : "–"],
    ["Beregnet pris (kunden har IKKE set den)", lead.priceLow ? `${kr(lead.priceLow)} – ${kr(lead.priceHigh)}` : "–"],
    ["Fradrag (skøn)", r ? `${kr(r.fradrag.value)} (${r.fradrag.adults} voksne)` : "–"],
    ["Årlig besparelse (skøn)", r?.savings?.annualKr ? kr(r.savings.annualKr) : "–"],
    ...energyRows(lead.energyLabel as unknown as EnergyLabelData | null),
    ["Kommentar", lead.message ?? "–"],
    ["Kilde", `${lead.source}${lead.pagePath ? ` (${lead.pagePath})` : ""}`],
    ["Markedsføringssamtykke", lead.marketingConsent ? "Ja" : "Nej"],
  ];
}

function energyRows(e: EnergyLabelData | null): [string, string][] {
  if (!e) return [];
  const ins = e.proposals.filter((p) => p.insulation);
  return [
    ["Energimærke", `${e.currentLabel ?? "?"}${e.possibleLabelProfitable ? ` → kan blive ${e.possibleLabelProfitable}` : ""}${e.expired ? " (udløbet)" : ""}`],
    ["Isoleringsforslag i energimærket", ins.length ? ins.map((p) => `${p.headline || p.text}${p.savingsKr ? ` (besp. ${kr(p.savingsKr)}/år${p.investment ? `, inv. ${kr(p.investment)}` : ""})` : ""}`).join("; ") : "Ingen"],
  ];
}

function leadHtml(lead: Lead) {
  const rows = leadRows(lead).map(([k, v]): [string, string] =>
    k === "Telefon" ? [k, `<a href="tel:${esc(v)}">${esc(v)}</a>`] : k === "E-mail" ? [k, `<a href="mailto:${esc(v)}">${esc(v)}</a>`] : [k, esc(v)],
  );
  return `<div style="font-family:system-ui,sans-serif;max-width:620px">
<h2 style="color:#1f3d2f;margin:0 0 4px">Nyt lead fra fairisolering.dk</h2>
<p style="margin:0 0 12px;color:#666">Ring kunden op og giv prisen personligt.</p>
<table cellpadding="8" style="border-collapse:collapse;width:100%;font-size:14px">
${rows.map(([k, v]) => `<tr><td style="border-bottom:1px solid #eee;color:#666;width:220px">${k}</td><td style="border-bottom:1px solid #eee">${v}</td></tr>`).join("")}
</table>
<p style="margin-top:18px"><a href="${site.url}/admin/leads/${lead.id}" style="background:#1f3d2f;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none">Åbn lead i admin</a></p></div>`;
}

function customerHtml(lead: Lead) {
  return `<div style="font-family:system-ui,sans-serif;max-width:560px;color:#1b1d1a">
<h2 style="color:#1f3d2f">Tak for din henvendelse</h2>
<p>Vi har modtaget din forespørgsel${lead.address ? ` vedrørende <strong>${esc(lead.address)}</strong>` : ""} og kontakter dig hurtigst muligt – typisk inden for én hverdag.</p>
${lead.source === "beregner" ? `<p>En rådgiver gennemgår din beregning og ringer dig op på <strong>${esc(lead.phone)}</strong> med din pris og svar på dine spørgsmål.</p>` : ""}
<p>Venlig hilsen<br/>${site.name}${site.phone ? `<br/>${esc(site.phone)}` : ""}</p>
<p style="font-size:12px;color:#888">Du modtager denne mail, fordi du har udfyldt en formular på ${site.domain}. Læs hvordan vi behandler dine oplysninger: ${site.url}/privatlivspolitik</p></div>`;
}

/** Returnerer true, hvis virksomheden faktisk har fået leadet (mail eller webhook). */
export async function notifyNewLead(lead: Lead) {
  const tasks: Promise<unknown>[] = [];
  const ownerTasks: Promise<unknown>[] = [];
  const to = process.env.LEAD_NOTIFY_EMAIL;
  const who = lead.name !== "Ikke oplyst" ? lead.name : lead.phone;
  if (to) ownerTasks.push(sendMail(to, `Nyt lead: ${who}${lead.address ? ` – ${lead.address}` : ""}`, leadHtml(lead), lead.email, Object.fromEntries(leadRows(lead))));
  if (process.env.SEND_CUSTOMER_CONFIRMATION !== "false") tasks.push(sendMail(lead.email, `Tak for din henvendelse – ${site.name}`, customerHtml(lead), site.email));
  if (process.env.LEAD_WEBHOOK_URL) {
    ownerTasks.push(
      fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "lead.created", lead: { ...lead, adminUrl: `${site.url}/admin/leads/${lead.id}` } }),
        signal: AbortSignal.timeout(8000),
      }).then((r) => { if (!r.ok) throw new Error(`Webhook ${r.status}`); }),
    );
  }
  const [owner, other] = await Promise.all([Promise.allSettled(ownerTasks), Promise.allSettled(tasks)]);
  [...owner, ...other].forEach((r) => r.status === "rejected" && console.error("[notify]", r.reason instanceof Error ? r.reason.message : r.reason));
  return owner.some((r) => r.status === "fulfilled");
}
