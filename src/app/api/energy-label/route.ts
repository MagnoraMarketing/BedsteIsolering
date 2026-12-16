import { NextResponse } from "next/server";
import { lookupEnergyLabel, energyLabelConfigured } from "@/lib/integrations/energy-label";
import { clientIp, rateLimit } from "@/lib/rate-limit";

/** GET ?q=<adresse> – energimærke og forbedringsforslag fra Energistyrelsen */
export async function GET(req: Request) {
  if (!energyLabelConfigured()) return NextResponse.json({ available: false, reason: "not_configured" });
  const q = new URL(req.url).searchParams.get("q") ?? "";
  if (!rateLimit(`emo:${clientIp(req)}`, 20, 10 * 60_000)) return NextResponse.json({ available: false, reason: "error" }, { status: 429 });
  return NextResponse.json(await lookupEnergyLabel(q));
}
