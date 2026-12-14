import { ServicePageView, serviceMetadata } from "@/components/ServicePageView";
import { efterPris } from "@/content/pages-c";

export const metadata = serviceMetadata(efterPris);

export default function Page() {
  return <ServicePageView page={efterPris} />;
}
