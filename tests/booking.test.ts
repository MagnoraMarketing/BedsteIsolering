import { describe, expect, it } from "vitest";
import { createHmac } from "node:crypto";
import { parseCalWebhook, verifyCalSignature } from "@/lib/booking/webhook";
import { buildBookingUrl, isCalUrl } from "@/lib/booking/url";

const body = JSON.stringify({
  triggerEvent: "BOOKING_CREATED",
  payload: {
    uid: "abc123",
    startTime: "2027-01-12T09:00:00Z",
    metadata: { leadId: "clx1" },
    attendees: [{ name: "Mette Hansen", email: "Mette@Example.dk", phoneNumber: "+4512345678" }],
    additionalNotes: "Adresse: Birkevej 5",
  },
});

describe("Cal.com webhook", () => {
  it("accepterer korrekt signatur og afviser forkert", () => {
    const sig = createHmac("sha256", "hemmelig").update(body).digest("hex");
    expect(verifyCalSignature(body, sig, "hemmelig")).toBe(true);
    expect(verifyCalSignature(body, sig, "forkert")).toBe(false);
    expect(verifyCalSignature(body + " ", sig, "hemmelig")).toBe(false);
    expect(verifyCalSignature(body, null, "hemmelig")).toBe(false);
  });

  it("læser booking-felter", () => {
    const ev = parseCalWebhook(JSON.parse(body))!;
    expect(ev.trigger).toBe("BOOKING_CREATED");
    expect(ev.uid).toBe("abc123");
    expect(ev.leadId).toBe("clx1");
    expect(ev.attendee.email).toBe("mette@example.dk");
    expect(ev.start?.toISOString()).toBe("2027-01-12T09:00:00.000Z");
  });

  it("ignorerer andre events", () => {
    expect(parseCalWebhook({ triggerEvent: "MEETING_ENDED", payload: { uid: "x" } })).toBeNull();
    expect(parseCalWebhook(null)).toBeNull();
  });
});

describe("bookinglink", () => {
  it("forudfylder Cal.com og lader andre links være", () => {
    const u = new URL(buildBookingUrl("https://cal.com/fair/besigtigelse", { leadId: "clx1", email: "a@b.dk", phone: "+45 12", address: "Birkevej 5", name: "Ikke oplyst" }, true));
    expect(u.searchParams.get("embed")).toBe("true");
    expect(u.searchParams.get("metadata[leadId]")).toBe("clx1");
    expect(u.searchParams.get("name")).toBeNull();
    expect(u.searchParams.get("notes")).toBe("Adresse: Birkevej 5");
    expect(isCalUrl("https://calendly.com/x")).toBe(false);
    expect(buildBookingUrl("https://calendly.com/x", { email: "a@b.dk" }, true)).toBe("https://calendly.com/x");
  });
});
