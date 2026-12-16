import { ServicePageView, serviceMetadata } from "@/components/ServicePageView";
import { BookingPanel } from "@/components/booking/BookingPanel";
import { besigtigelse } from "@/content/pages-c";

export const metadata = serviceMetadata(besigtigelse);

export default function Page() {
  return (
    <>
      <ServicePageView page={besigtigelse} />
      {process.env.NEXT_PUBLIC_BOOKING_URL && (
        <section className="bg-cream">
          <div className="container-x max-w-3xl pb-16">
            <BookingPanel title="Book besigtigelsen direkte" />
          </div>
        </section>
      )}
    </>
  );
}
