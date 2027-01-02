"use client";

import { useEffect, useState } from "react";

import ReportSearch from "@/components/dashboard/authority/ReportSearch";
import ReportDetails from "@/components/dashboard/authority/ReportDetails";
import ResolutionForm from "@/components/dashboard/authority/ResolutionForm";

import {
    resolveReport,
    uploadImage,
    getReports,
} from "@/lib/fetchData";

import { CheckCircle, MapPin, Calendar } from "lucide-react";

const ProblemResolutionPage = () => {
    const [selectedReport, setSelectedReport] = useState(null);
    const [resolvedReports, setResolvedReports] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const fetchResolvedReports = async () => {
        const data = await getReports();

        const resolved = data
            .filter((report) => report.status === "resolved")
            .sort(
                (a, b) =>
                    new Date(b.resolution?.resolvedAt || b.updatedAt || b.createdAt) -
                    new Date(a.resolution?.resolvedAt || a.updatedAt || a.createdAt)
            );

        setResolvedReports(resolved);
    };

    useEffect(() => {
        fetchResolvedReports();
    }, []);

    const handleResolve = async ({ description, proofFiles }) => {
        setLoading(true);
        setMessage("");

        try {
            const uploadedImages = await Promise.all(
                proofFiles.map((file) => uploadImage(file))
            );

            const proof = uploadedImages.map((image) => image.url);

            await resolveReport(selectedReport._id, {
                description,
                proof,
            });

            setSelectedReport(null);
            setMessage("Report resolved successfully!");

            await fetchResolvedReports();
        } catch (error) {
            setMessage(error.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mx-auto max-w-5xl space-y-8 p-4 md:p-6">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Problem Resolution
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Search reports and manage completed resolutions.
                </p>
            </div>

            {/* Message */}
            {message && (
                <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                    {message}
                </p>
            )}

            {/* Search */}
            <div>
                <h2 className="mb-3 text-lg font-semibold text-gray-800">
                    Search Report
                </h2>

                <ReportSearch onSelectReport={setSelectedReport} />
            </div>

            {/* Selected Report */}
            {selectedReport && (
                <div className="space-y-6">
                    <ReportDetails report={selectedReport} />

                    <ResolutionForm
                        onSubmit={handleResolve}
                        loading={loading}
                    />
                </div>
            )}

            {/* Resolved Reports */}
            <div>
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-800">
                            Resolved Reports
                        </h2>
                        <p className="text-sm text-gray-500">
                            Recently completed problems
                        </p>
                    </div>

                    <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                        {resolvedReports.length} Resolved
                    </span>
                </div>

                {resolvedReports.length > 0 ? (
                    <div className="grid gap-3 md:grid-cols-2">
                        {resolvedReports.map((report) => (
                            <div
                                key={report._id}
                                className="rounded-xl border border-gray-200 bg-white p-4"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="font-semibold text-gray-800">
                                        {report.title}
                                    </h3>

                                    <span className="flex shrink-0 items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700">
                                        <CheckCircle size={13} />
                                        Resolved
                                    </span>
                                </div>

                                <p className="mt-2 text-sm text-gray-500">
                                    {report.category?.name}
                                </p>

                                <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                                    <MapPin size={14} />
                                    {report.areaWard}, {report.district?.name}
                                </div>

                                <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                                    <Calendar size={14} />
                                    {new Date(
                                        report.resolution?.resolvedAt ||
                                        report.updatedAt ||
                                        report.createdAt
                                    ).toLocaleDateString()}
                                </div>

                                {report.resolution?.description && (
                                    <p className="mt-3 border-t border-gray-100 pt-3 text-sm text-gray-600">
                                        {report.resolution.description}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
                        <CheckCircle className="mx-auto mb-2 text-gray-400" size={30} />
                        <p className="text-sm text-gray-500">
                            No resolved reports yet.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProblemResolutionPage;