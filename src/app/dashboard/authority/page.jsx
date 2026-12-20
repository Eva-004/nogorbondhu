
import DashboardOverview from "@/components/dashboard/overview/DashboardOverview";
import { auth } from "@/lib/auth";
import { getCategories, getReports } from "@/lib/fetchData";
import { headers } from "next/headers";

export default async function AuthorityDashboard() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;

  const [allCategories, allReports] = await Promise.all([
    getCategories(),
    getReports(),
  ]);

  const assignedReports = allReports.filter((report) => {
    const category = allCategories.find(
      (cat) => cat._id === report.category.id
    );

    return category?.authorityId === user?.authority;
  });

  return (
    <DashboardOverview
      role="authority"
      reports={assignedReports}
    />
  );
}
