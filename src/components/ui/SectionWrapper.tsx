import { ReactNode } from "react";

interface SectionWrapperProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export default function SectionWrapper({
  title,
  description,
  children,
}: SectionWrapperProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <h2 className="text-3xl font-bold">
        {title}
      </h2>

      {description && (
        <p className="mt-2 text-gray-600">
          {description}
        </p>
      )}

      <div className="mt-8">
        {children}
      </div>
    </section>
  );
}