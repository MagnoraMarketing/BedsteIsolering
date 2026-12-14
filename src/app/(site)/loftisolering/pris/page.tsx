import { ServicePageView, serviceMetadata } from "@/components/ServicePageView";
import { loftPris } from "@/content/pages-c";

export const metadata = serviceMetadata(loftPris);

export default function Page() {
  return <ServicePageView page={loftPris} />;
}
