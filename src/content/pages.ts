import { hulmursisolering, hulmurPris, loftisolering, efterisolering } from "./pages-a";
import { aeldreHuse, energioptimering, tilskud, fradrag, besparelse } from "./pages-b";
import { loftPris, efterPris, besigtigelse } from "./pages-c";
import type { ServicePage } from "./types";

export const servicePages: ServicePage[] = [hulmursisolering, hulmurPris, loftisolering, efterisolering, aeldreHuse, energioptimering, tilskud, fradrag, besparelse, loftPris, efterPris, besigtigelse];

export const getServicePage = (path: string) => servicePages.find((p) => p.path === path);

export const pageTitles: Record<string, string> = Object.fromEntries(servicePages.map((p) => [p.path, p.eyebrow]));
