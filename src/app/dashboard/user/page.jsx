import DashboardOverview from "@/components/dashboard/overview/DashboardOverview";
import { getDashboardReportData } from "@/lib/fetchData";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export default async function UserDashboard() {
    const [session, data] = await Promise.all([
        auth.api.getSession({
            headers: await headers(),
        }),
        getDashboardReportData(),
    ]);

    const userId = session?.user?.id;

    const reports = data.reports.filter(
        (report) => String(report.userId) === String(userId)
    );

    return (
        <DashboardOverview
            role="user"
            reports={reports}
        />
    );
}