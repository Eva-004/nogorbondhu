import { Card } from "@heroui/react";

const statusStyle = {
    pending: "bg-amber-50 text-amber-700",
    "under review": "bg-purple-50 text-purple-700",
    "in progress": "bg-blue-50 text-blue-700",
    resolved: "bg-green-50 text-green-700",
    rejected: "bg-red-50 text-red-700",
};

export default function RecentReports({ reports }) {
    const recentReports = [...reports]
        .sort(
            (a, b) =>
                new Date(b.createdAt) - new Date(a.createdAt)
        )
        .slice(0, 5);

    return (
        <Card className="border border-[#E1EBE5] bg-white shadow-none">
            <Card.Header>
                <Card.Title className="text-base font-semibold text-[#11382B]">
                    Recent Reports
                </Card.Title>
                <Card.Description>
                    Latest community reports
                </Card.Description>
            </Card.Header>

            <Card.Content>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px] text-left">
                        <thead>
                            <tr className="border-b border-[#E8EFEA] text-xs text-gray-500">
                                <th className="px-3 py-3 font-medium">
                                    Report Title
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Reported By
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Status
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Date
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {recentReports.map((report) => (
                                <tr
                                    key={report._id}
                                    className="border-b border-[#E8EFEA] last:border-0"
                                >
                                    <td className="px-3 py-4 text-sm font-medium text-[#11382B]">
                                        {report.title}
                                    </td>

                                    <td className="px-3 py-4 text-sm text-gray-500">
                                        {report.userName || "—"}
                                    </td>

                                    <td className="px-3 py-4">
                                        <span
                                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                                                statusStyle[report.status] ||
                                                "bg-gray-100 text-gray-600"
                                            }`}
                                        >
                                            {report.status}
                                        </span>
                                    </td>

                                    <td className="px-3 py-4 text-xs text-gray-500">
                                        {report.createdAt
                                            ? new Date(report.createdAt).toLocaleDateString()
                                            : "—"}
                                    </td>
                                </tr>
                            ))}

                            {recentReports.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="py-8 text-center text-sm text-gray-400"
                                    >
                                        No reports found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card.Content>
        </Card>
    );
}