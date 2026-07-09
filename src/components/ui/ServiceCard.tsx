import { Service } from "@/types/service";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({
  service,
}: ServiceCardProps) {
  return (
    <article className="rounded-lg border p-6 shadow-sm">
      <h3 className="text-xl font-semibold">
        {service.name}
      </h3>

      <p className="text-sm text-gray-500">
        {service.category}
      </p>

      <p className="mt-3">
        {service.description}
      </p>

      <div className="mt-4 flex justify-between text-sm font-medium">
        <span>{service.duration}</span>
        <span>{service.price}</span>
      </div>
    </article>
  );
}