import ServiceCard from "@/components/ui/ServiceCard";
import SectionWrapper from "@/components/ui/SectionWrapper";
import EmptyState from "@/components/ui/EmptyState";

import { services } from "@/data/services";

export default function Home() {
  return (
    <>
      <SectionWrapper
        title="Popular Services"
        description="Browse some of our featured services."
      >
        {services.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No Services"
            description="There are currently no services available."
          />
        )}
      </SectionWrapper>
    </>
  );
}