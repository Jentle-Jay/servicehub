import DashboardCard from "@/components/dashboard/DashboardCard";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function ProviderDashboard() {
  return (
    <DashboardLayout title="Provider Dashboard">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <DashboardCard
          title="Services"
          description="Manage the services you offer."
        />

        <DashboardCard
          title="Availability"
          description="Update your working schedule."
        />

        <DashboardCard
          title="Bookings"
          description="Review customer bookings."
        />
      </div>
    </DashboardLayout>
  );
}