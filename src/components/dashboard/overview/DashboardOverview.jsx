import {
    FaFileAlt,
    FaClock,
    FaCheckCircle,
    FaUsers,
    FaBuilding,
    FaLayerGroup,
} from "react-icons/fa";

import StatCard from "./StatCard";
import ReportChart from "./ReportChart";
import ReportStatusChart from "./ReportStatusChart";
import RecentReports from "./RecentReports";

import { getDashboardStats } from "@/lib/dashboardStats";

const getMonthlyData = (reports) => {
    const months = [
        "Jan", "Feb", "Mar", "Apr",
        "May", "Jun", "Jul", "Aug",
        "Sep", "Oct", "Nov", "Dec",
    ];

    const data = months.map((month) => ({
        month,
        reports: 0,
    }));

    reports.forEach((report) => {
        if (!report.createdAt) return;

        const month = new Date(report.createdAt).getMonth();

        if (!Number.isNaN(month)) {
            data[month].reports++;
        }
    });

    return data;
};

export default function DashboardOverview({
    role,
    reports = [],
    users = [],
    authorities = [],
    departments = [],
}) {
    const stats = getDashboardStats(reports, users);

    const monthlyData = getMonthlyData(reports);


    const roleCards = {
        admin: [
            {
                title: "Total Reports",
                value: stats.totalReports,
                icon: FaFileAlt,
                description: "Total submitted reports",
            },
            {
                title: "Total Users",
                value: users.length,
                icon: FaUsers,
                description: "Registered users",
            },
            {
                title: "Authorities",
                value: authorities.length,
                icon: FaBuilding,
                description: "Registered authorities",
            },
            {
                title: "Departments",
                value: departments.length,
                icon: FaLayerGroup,
                description: "Total departments",
            },
        ],

        authority: [
            {
                title: "Total Reports",
                value: stats.totalReports,
                icon: FaFileAlt,
                description: "Assigned reports",
            },
            {
                title: "Pending Reports",
                value: stats.pending,
                icon: FaClock,
                description: "Waiting for review",
            },
            {
                title: "Under Review",
                value: stats.underReview,
                icon: FaClock,
                description: "Reports under review",
            },
            {
                title: "In Progress",
                value: stats.inProgress,
                icon: FaFileAlt,
                description: "Reports being handled",
            },
            {
                title: "Resolved Reports",
                value: stats.resolved,
                icon: FaCheckCircle,
                description: "Successfully resolved",
            },
        ],

        user: [
            {
                title: "Total Reports",
                value: stats.totalReports,
                icon: FaFileAlt,
                description: "Your submitted reports",
            },
            {
                title: "Pending Reports",
                value: stats.pending,
                icon: FaClock,
                description: "Waiting for review",
            },
            {
                title: "In Progress",
                value: stats.inProgress,
                icon: FaFileAlt,
                description: "Your ongoing reports",
            },
            {
                title: "Resolved Reports",
                value: stats.resolved,
                icon: FaCheckCircle,
                description: "Successfully resolved",
            },
        ],
    };

    const cards = roleCards[role] || [];


    const titles = {
        admin: "Admin Overview",
        authority: "Authority Overview",
        user: "My Overview",
    };

    return (
        <div className="space-y-6 bg-[#F5F8F6] p-4 sm:p-6 lg:p-7">
            {/* Heading */}

            {/* Heading */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-[#11382B]">
                        {titles[role]}
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Here is what`s happening in your dashboard.
                    </p>
                </div>

                {role === "user" && (
                    <p className="rounded-lg border border-[#D5E9DC] bg-[#EBF7F0] px-4 py-2.5 text-xs font-medium text-[#0F6848]">
                        Please update your profile to receive all updates and services.
                    </p>
                )}
            </div>


            {/* Summary Cards */}
            <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${role === "authority" ? "md:grid-cols-5" : "md:grid-cols-4"}`}>
                {cards.map((card) => (
                    <StatCard
                        key={card.title}
                        {...card}
                    />
                ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-5">
                <div className="md:col-span-3">
                    <ReportChart data={monthlyData} />
                </div>

                <div className="md:col-span-2">
                    <ReportStatusChart stats={stats} />
                </div>
            </div>

            {/* Recent Reports */}
            <RecentReports reports={reports} />
        </div>
    );
}