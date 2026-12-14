import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCta } from "@/components/layout/MobileCta";
import { MagnoraLabel } from "@/components/layout/MagnoraLabel";
import { CookieConsent } from "@/components/consent/CookieConsent";
import { JsonLd } from "@/components/ui/JsonLd";
import { organizationSchema } from "@/lib/schema";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#indhold" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest-900 focus:px-4 focus:py-2 focus:text-white">
        Spring til indhold
      </a>
      <MagnoraLabel />
      <Header />
      <main id="indhold">{children}</main>
      <Footer />
      <MobileCta />
      <CookieConsent />
      <JsonLd data={organizationSchema()} />
    </>
  );
}
