import type { IllustrationKey } from "@/content/types";

/**
 * Billeder. Læg kundens EGNE fotos i /public/images og angiv stien her.
 * Indtil da vises tegnede illustrationer (HouseScene). Brug gerne fotos af egne opgaver:
 * boring i fuger, indblæsning, færdige huse, holdet – ægte billeder konverterer bedst.
 */
export const photos: Partial<Record<IllustrationKey | "hero" | "about", { src: string; alt: string }>> = {
  // hero: { src: "/images/hero-hus.jpg", alt: "Murstensvilla efter hulmursisolering" },
};
