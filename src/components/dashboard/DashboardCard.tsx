interface DashboardCardProps {
  title: string;
  description: string;
}

export default function DashboardCard({
  title,
  description,
}: DashboardCardProps) {
  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">
        {title}
      </h2>

      <p className="mt-2 text-slate-600">
        {description}
      </p>
    </div>
  );
}