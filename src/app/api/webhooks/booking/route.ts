import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { notifyNewLead } from "@/lib/notify";
import { bookingStatusFor, parseCalWebhook, verifyCalSignature } from "@/lib/booking/webhook";

export const runtime = "nodejs";

/**
 * Cal.com-webhook: kobler en booking af besigtigelse til leadet (via metadata.leadId eller e-mail).
 * Findes intet lead (kunden bookede direkte), oprettes et nyt med kilde "booking".
 */
export async function POST(req: Request) {
  const secret = process.env.CAL_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook er ikke sat op" }, { status: 503 });

  const raw = await req.text();
  if (raw.length > 200_000) return NextResponse.json({ error: "For stor" }, { status: 413 });
  if (!verifyCalSignature(raw, req.headers.get("x-cal-signature-256"), secret)) {
    return NextResponse.json({ error: "Ugyldig signatur" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Ugyldig JSON" }, { status: 400 });
  }
  const ev = parseCalWebhook(body);
  if (!ev) return NextResponse.json({ ok: true, ignored: true });

  const status = bookingStatusFor(ev.trigger);
  const when = ev.start ? ev.start.toLocaleString("da-DK", { timeZone: "Europe/Copenhagen", dateStyle: "medium", timeStyle: "short" }) : "ukendt tid";
  const note = `[${new Date().toISOString().slice(0, 16).replace("T", " ")}] Besigtigelse ${status}: ${when} (Cal.com ${ev.uid})`;

  const lead =
    (ev.leadId && (await prisma.lead.findUnique({ where: { id: ev.leadId } }))) ||
    (await prisma.lead.findFirst({ where: { bookingUid: ev.uid } })) ||
    (ev.attendee.email && (await prisma.lead.findFirst({ where: { email: ev.attendee.email }, orderBy: { createdAt: "desc" } }))) ||
    null;

  if (lead) {
    await prisma.lead.update({
      where: { id: lead.id },
      data: {
        bookingUid: ev.uid,
        bookingStart: ev.start ?? lead.bookingStart,
        bookingStatus: status,
        internalNotes: [lead.internalNotes, note].filter(Boolean).join("\n"),
      },
    });
    return NextResponse.json({ ok: true, leadId: lead.id });
  }

  if (ev.trigger !== "BOOKING_CREATED" || !ev.attendee.email) return NextResponse.json({ ok: true, matched: false });

  const created = await prisma.lead.create({
    data: {
      name: ev.attendee.name || "Ikke oplyst",
      email: ev.attendee.email,
      phone: ev.attendee.phone || "Ikke oplyst",
      message: ev.notes,
      source: "booking",
      pagePath: "/cal.com",
      bookingUid: ev.uid,
      bookingStart: ev.start,
      bookingStatus: status,
      internalNotes: note,
    },
  });
  if (await notifyNewLead(created)) await prisma.lead.update({ where: { id: created.id }, data: { notifiedAt: new Date() } }).catch(() => {});
  return NextResponse.json({ ok: true, leadId: created.id, created: true });
}
