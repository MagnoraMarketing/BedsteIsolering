/**
 * Tillidsoplysninger fra /kunde.json. Vises KUN når de er udfyldt – angiv kun det, virksomheden kan dokumentere.
 * (Ingen opdigtede garantier, certificeringer eller anmeldelser.)
 */
import { kunde } from "./kunde";

export const trust = {
  /** Fx 10 – vises som "X års garanti" når udfyldt */
  guaranteeYears: kunde.tillid.garantiAar ?? null,
  /** Fx ["Autoriseret ROCKWOOL-partner"] */
  certifications: kunde.tillid.certificeringer,
  /** Fx "Byg Garantiordning" eller forsikringsselskab */
  insurance: kunde.tillid.forsikring ?? null,
  /** Links til profiler med verificerede anmeldelser */
  trustpilotUrl: kunde.tillid.trustpilotUrl || process.env.NEXT_PUBLIC_TRUSTPILOT_URL || null,
  googleReviewsUrl: kunde.google.mapsUrl || process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL || null,
  /** Samlet Google-bedømmelse (vises kun med antal og link til profilen) */
  googleRating: kunde.google.bedoemmelse ?? null,
  googleReviewCount: kunde.google.antalAnmeldelser ?? null,
};
