
import EmergencyProblemsTable from "@/components/dashboard/authority/EmergencyProblemsTable";
import { getDashboardReportData } from "@/lib/fetchData";

const EmergencyProblemMonitoringPage = async () => {

    const { reports } = await getDashboardReportData();

    return (
        <div className="space-y-6 p-4 md:p-6">

            <div>
                <h1 className="text-2xl font-bold text-[#11382B]">
                    Emergency Monitoring
                </h1>

                <p className="mt-2 text-sm text-[#81958A]">
                    Monitor and handle critical community problems with priority.
                </p>
            </div>

            <EmergencyProblemsTable reports={reports} />

        </div>
    );
};

export default EmergencyProblemMonitoringPage;
