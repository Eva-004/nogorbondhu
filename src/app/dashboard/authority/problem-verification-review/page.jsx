
import ProblemVerifyTable from "@/components/dashboard/authority/ProblemVerifyTable";
import { auth } from "@/lib/auth";
import { getCategories, getReports } from "@/lib/fetchData";
import { headers } from "next/headers";

const ProblemVerifyAndReviewPage = async () => {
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

    const reports = allReports.filter((report) => {
        const isDepartmentReport = departmentCategories.some(
            (category) => category._id === report.category.id
        );

        return (
            isDepartmentReport &&
            ["under-review", "in-progress"].includes(report.status)
        );
    });

    return (
        <div className="space-y-6 p-4 md:p-6">
            <div>
                <h1 className="text-2xl font-bold text-[#11382B]">
                    Problem Verification & Review
                </h1>
                <p className="mt-1 text-sm text-[#71847B]">
                    Review submitted reports and take appropriate actions.
                </p>
            </div>

            <ProblemVerifyTable reports={reports} />
        </div>
    );
};

export default ProblemVerifyAndReviewPage;
