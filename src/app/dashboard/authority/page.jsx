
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

  const departmentCategories = allCategories.filter(
    (category) => category.departmentId === user?.department
  );

  const assignedReports = allReports.filter((report) =>
    departmentCategories.some(
      (category) => category._id === report.category.id
    )
  );

  return (
    <DashboardOverview
      role="authority"
      reports={assignedReports}
    />
  );
}
