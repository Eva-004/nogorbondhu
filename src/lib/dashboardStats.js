export const getDashboardStats = (reports, users = []) => {
    return {
        totalReports: reports.length,
        pending: reports.filter(
            (report) => report.status === "pending"
        ).length,
        underReview: reports.filter(
            (report) => report.status === "under review"
        ).length,
        inProgress: reports.filter(
            (report) => report.status === "in progress"
        ).length,
        resolved: reports.filter(
            (report) => report.status === "resolved"
        ).length,
        rejected: reports.filter(
            (report) => report.status === "rejected"
        ).length,
        totalUsers: users.length,
    };
};