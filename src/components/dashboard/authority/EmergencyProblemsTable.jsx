
import { Table } from "@heroui/react";
import Link from "next/link";

const EmergencyProblemsTable = ({ reports = [] }) => {

    const criticalReports = reports.filter(
        (report) => report.priority?.toLowerCase() === "critical"
    );

    const statusColors = {
        pending: "badge-warning",
        "under-review": "badge-info",
        "in-progress": "bg-purple-50 text-purple-700 border-purple-200",
        resolved: "badge-success",
    };

    return (
        <div className="rounded-xl border border-[#DCEBE2] bg-white p-4 md:p-5">

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-lg font-semibold text-[#11382B]">
                        Emergency Problems
                    </h2>
                    <p className="mt-1 text-sm text-[#81958A]">
                        Critical priority reports that need immediate attention.
                    </p>
                </div>

                <span className="rounded-full bg-red-50 px-3 py-1.5 text-sm font-semibold text-red-600">
                    {criticalReports.length} Emergencies
                </span>
            </div>

            <Table>
                <Table.ScrollContainer>
                    <Table.Content
                        className="min-w-[800px]"
                        aria-label="Emergency reports data"
                    >
                        <Table.Header className="bg-[#0F6848]">
                            <Table.Column isRowHeader className="text-white">
                                Report ID
                            </Table.Column>
                            <Table.Column className="text-white">
                                Problem
                            </Table.Column>
                            <Table.Column className="text-white">
                                Category
                            </Table.Column>
                            <Table.Column className="text-white">
                                Report Date
                            </Table.Column>
                            <Table.Column className="text-white">
                                Priority
                            </Table.Column>
                            <Table.Column className="text-white">
                                Status
                            </Table.Column>
                            <Table.Column className="text-white">
                                Action
                            </Table.Column>
                        </Table.Header>

                        <Table.Body>
                            {criticalReports.length > 0 ? (
                                criticalReports.map((report) => (
                                    <Table.Row key={report._id}>
                                        <Table.Cell>
                                            {report._id}
                                        </Table.Cell>

                                        <Table.Cell>
                                            <span className="font-medium text-[#11382B]">
                                                {report.title}
                                            </span>
                                        </Table.Cell>

                                        <Table.Cell>
                                            {report.category?.name || "—"}
                                        </Table.Cell>

                                        <Table.Cell>
                                            {report.createdAt
                                                ? new Date(report.createdAt).toLocaleDateString()
                                                : "—"}
                                        </Table.Cell>

                                        <Table.Cell>
                                            <span className="badge badge-soft badge-error font-semibold">
                                                CRITICAL
                                            </span>
                                        </Table.Cell>

                                        <Table.Cell>
                                            <span
                                                className={`badge badge-soft ${
                                                    statusColors[report.status?.toLowerCase()] ||
                                                    "badge-ghost"
                                                }`}
                                            >
                                                {report.status || "—"}
                                            </span>
                                        </Table.Cell>

                                        <Table.Cell>
                                            <Link
                                                href={`/dashboard/authority/assigned-problems/${report._id}`}
                                                className="font-medium text-[#0F6848] hover:underline"
                                            >
                                                View
                                            </Link>
                                        </Table.Cell>
                                    </Table.Row>
                                ))
                            ) : (
                                <Table.Row>
                                    <Table.Cell colSpan={7}>
                                        <div className="py-12 text-center">
                                            <p className="font-medium text-[#11382B]">
                                                No Emergency Reports
                                            </p>
                                            <p className="mt-1 text-sm text-[#81958A]">
                                                There are no critical priority reports right now.
                                            </p>
                                        </div>
                                    </Table.Cell>
                                </Table.Row>
                            )}
                        </Table.Body>
                    </Table.Content>
                </Table.ScrollContainer>
            </Table>
        </div>
    );
};

export default EmergencyProblemsTable;
