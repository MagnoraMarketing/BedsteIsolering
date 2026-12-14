import type { FaqItem } from "@/components/ui/Faq";

export type IllustrationKey = "hulmur" | "pris" | "loft" | "efter" | "aeldre" | "energi" | "fradrag" | "besparelse";

export interface ServicePage {
  path: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  illustration: IllustrationKey;
  serviceType?: string;
  highlights: { title: string; text: string }[];
  sections: { h2: string; body: string }[];
  faq: FaqItem[];
  related: string[];
  cta: { title: string; text: string; button?: string };
  showCalculator?: boolean;
  showSavings?: boolean;
  /** Vis præsentationsvideoen øverst i indholdet */
  showVideo?: boolean;
}
