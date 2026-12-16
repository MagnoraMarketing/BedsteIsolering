import type { Lead } from "@prisma/client";
import { NextResponse } from "next/server";
import { lookupEnergyLabel, energyLabelConfigured } from "@/lib/integrations/energy-label";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { calculate } from "@/lib/pricing/engine";
import { getPricing } from "@/lib/pricing/store";
import { lookupBbr } from "@/lib/integrations/bbr";
import { notifyNewLead } from "@/lib/notify";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const service = z.enum(["hulmur", "loft", "efterisolering"]);
const num = z.number().finite().nonnegative().max(100000).nullable().optional();

const calcInput = z.object({
  services: z.array(service).max(3),
  wallType: z.enum(["hulmur", "massiv", "trae", "ukendt"]),
  category: z.enum(["parcelhus", "raekkehus", "dobbelthus", "etagebolig", "sommerhus", "stuehus", "andet"]),
  yearBuilt: z.number().int().min(1500).max(2100).nullable().optional(),
  floors: z.number().int().min(1).max(6),
  footprintArea: num,
  livingArea: num,
  atticUtilized: z.boolean().optional(),
  wallAreaOverride: num,
  atticAreaOverride: num,
  heatSource: z.enum(["fjernvarme", "naturgas", "olie", "el", "varmepumpe", "biobraendsel"]).nullable().optional(),
  adults: z.number().int().min(1).max(6),
  thicknessMm: z.object({ hulmur: z.number().nullable().optional(), loft: z.number().nullable().optional(), efterisolering: z.number().nullable().optional() }).partial().optional(),
});

const schema = z.object({
  // Navn er valgfrit (prisberegneren beder kun om e-mail og telefon)
  name: z.string().trim().max(120).optional(),
  phone: z.string().trim().min(8, "Angiv et gyldigt telefonnummer").max(30).regex(/^[+\d\s()-]+$/, "Angiv et gyldigt telefonnummer"),
  email: z.string().trim().email("Angiv en gyldig e-mail").max(200),
  message: z.string().trim().max(3000).optional(),
  address: z.string().trim().max(200).optional(),
  addressId: z.string().guid().optional(),
  postalCode: z.string().trim().max(10).optional(),
  city: z.string().trim().max(80).optional(),
  source: z.string().max(40).default("kontakt"),
  pagePath: z.string().max(200).optional(),
  services: z.array(service).max(3).default([]),
  calc: calcInput.optional(),
  bbrConfirmed: z.record(z.string(), z.unknown()).optional(),
  marketingConsent: z.boolean().default(false),
  consentText: z.string().max(500).optional(),
  utm: z.record(z.string(), z.string().max(200)).optional(),
  // spam-beskyttelse
  website: z.string().max(0).optional(),
  startedAt: z.number().optional(),
});

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!rateLimit(`lead:${ip}`, 6, 15 * 60_000)) {
    return NextResponse.json({ error: "For mange henvendelser på kort tid. Prøv igen senere eller ring til os." }, { status: 429 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Ugyldig forespørgsel" }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const fields = Object.fromEntries(parsed.error.issues.map((i) => [i.path.join("."), i.message]));
    return NextResponse.json({ error: "Tjek venligst de markerede felter", fields }, { status: 422 });
  }
  const d = parsed.data;
  // Honeypot + for hurtig indsendelse = bot. Svar "ok" så bots ikke lærer noget.
  if (d.website || (d.startedAt && Date.now() - d.startedAt < 2500)) return NextResponse.json({ ok: true });

  let calculation: object | undefined;
  let priceLow: number | undefined;
  let priceHigh: number | undefined;
  let wallAreaM2: number | undefined;
  let atticAreaM2: number | undefined;

  if (d.calc && d.calc.services.length) {
    const { config, version } = await getPricing();
    const result = calculate(config, d.calc); // serveren genberegner – klientens tal bruges ikke
    calculation = { input: d.calc, result, pricingVersion: version, calculatedAt: new Date().toISOString() };
    if (result.totalMid > 0) {
      priceLow = result.totalLow;
      priceHigh = result.totalHigh;
    }
    wallAreaM2 = result.wallAreaM2 || undefined;
    atticAreaM2 = result.atticAreaM2 || undefined;
  }

  // Autoritative BBR-data hentes fra cachen (ingen ekstra kvote hvis kunden lige har slået op)
  let bbrData: object | undefined;
  if (d.addressId) {
    try {
      const r = await lookupBbr(d.addressId);
      if (r.available) bbrData = r;
    } catch {
      /* ignorer */
    }
  }

  // Energimærke (fra cachen, hvis kunden lige har set det i beregneren)
  let energyLabel: object | undefined;
  if (d.address && energyLabelConfigured()) {
    const r = await lookupEnergyLabel(d.address).catch(() => null);
    if (r?.available && r.label) energyLabel = r.label;
  }

  const data = {
      name: d.name && d.name.length >= 2 ? d.name : "Ikke oplyst",
      phone: d.phone,
      email: d.email.toLowerCase(),
      message: d.message || null,
      address: d.address,
      addressId: d.addressId,
      postalCode: d.postalCode,
      city: d.city,
      source: d.source,
      pagePath: d.pagePath,
      services: d.calc?.services ?? d.services,
      wallType: d.calc?.wallType,
      bbrData,
      energyLabel,
      bbrConfirmed: d.bbrConfirmed as object | undefined,
      calculation,
      wallAreaM2,
      atticAreaM2,
      priceLow,
      priceHigh,
      marketingConsent: d.marketingConsent,
      marketingConsentAt: d.marketingConsent ? new Date() : null,
      consentText: d.consentText,
      utm: d.utm,
  };

  let lead: Lead;
  let stored = true;
  try {
    lead = await prisma.lead.create({ data });
  } catch (e) {
    // Databasen er utilgængelig: send leadet pr. mail/webhook i stedet, så det ikke går tabt
    console.error("[leads] kunne ikke gemme i databasen", e instanceof Error ? e.message : e);
    stored = false;
    const now = new Date();
    lead = {
      ...data, id: `unsaved-${now.getTime()}`, createdAt: now, updatedAt: now, status: "NY",
      message: data.message, address: data.address ?? null, addressId: data.addressId ?? null, postalCode: data.postalCode ?? null, city: data.city ?? null,
      pagePath: data.pagePath ?? null, services: data.services ?? [], wallType: data.wallType ?? null, bbrData: data.bbrData ?? null, bbrConfirmed: (data.bbrConfirmed ?? null) as Lead["bbrConfirmed"],
      calculation: (data.calculation ?? null) as Lead["calculation"], wallAreaM2: data.wallAreaM2 ?? null, atticAreaM2: data.atticAreaM2 ?? null, priceLow: data.priceLow ?? null, priceHigh: data.priceHigh ?? null,
      privacyNoticeShownAt: now, consentText: data.consentText ?? null, utm: (data.utm ?? null) as Lead["utm"], internalNotes: null, notifiedAt: null, energyLabel: (data.energyLabel ?? null) as Lead["energyLabel"], bookingUid: null, bookingStart: null, bookingStatus: null,
    } as Lead;
  }

  const notified = await notifyNewLead(lead);
  if (!stored && !notified) {
    return NextResponse.json({ error: "Vi kunne desværre ikke modtage din forespørgsel lige nu. Prøv igen om lidt, eller kontakt os direkte." }, { status: 503 });
  }
  if (stored && notified) await prisma.lead.update({ where: { id: lead.id }, data: { notifiedAt: new Date() } }).catch(() => {});

  // Prisen returneres ikke til browseren – den formidles personligt af en rådgiver
  return NextResponse.json({ ok: true, id: lead.id });
}
