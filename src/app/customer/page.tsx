import DashboardCard from "@/components/dashboard/DashboardCard";
import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function CustomerDashboard() {
  return (
    <DashboardLayout title="Customer Dashboard">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <DashboardCard
          title="Favorites"
          description="Your saved service providers."
        />

        <DashboardCard
          title="Bookings"
          description="Manage your upcoming bookings."
        />

        <DashboardCard
          title="Account Activity"
          description="View your recent account activity."
        />
      </div>
    </DashboardLayout>
  );
}