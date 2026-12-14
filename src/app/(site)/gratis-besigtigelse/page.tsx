import { ServicePageView, serviceMetadata } from "@/components/ServicePageView";
import { besigtigelse } from "@/content/pages-c";

export const metadata = serviceMetadata(besigtigelse);

export default function Page() {
  return <ServicePageView page={besigtigelse} />;
}
