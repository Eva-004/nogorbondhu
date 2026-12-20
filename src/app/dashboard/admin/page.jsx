import DashboardOverview from "@/components/dashboard/overview/DashboardOverview";
import { getDashboardData } from "@/lib/fetchData";

export default async function AdminDashboard() {
    const data = await getDashboardData();

    return (
        <DashboardOverview
            role="admin"
            reports={data.reports}
            users={data.users}
            authorities={data.authorities}
            departments={data.departments}
        />
    );
}