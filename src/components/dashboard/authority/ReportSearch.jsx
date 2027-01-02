"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { searchReports } from "@/lib/fetchData";

const ReportSearch = ({ onSelectReport }) => {
    const [search, setSearch] = useState("");
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async (value) => {
        setSearch(value);

        if (!value.trim()) {
            setReports([]);
            return;
        }

        setLoading(true);

        try {
            const data = await searchReports(value);
            setReports(data);
        } catch (error) {
            console.error("Report search error:", error);
            setReports([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full">
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />

                <input
                    type="text"
                    value={search}
                    onChange={(e) => handleSearch(e.target.value)}
                    placeholder="Search report by title, category, reporter or ward..."
                    className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 outline-none focus:border-green-600"
                />
            </div>

            {search.trim() && (
                <div className="mt-3 rounded-xl border border-gray-200 bg-white">
                    {loading ? (
                        <p className="p-4 text-sm text-gray-500">Searching...</p>
                    ) : reports.length > 0 ? (
                        reports.map((report) => (
                            <button
                                key={report._id}
                                onClick={() => onSelectReport(report)}
                                className="w-full border-b border-gray-100 p-4 text-left last:border-0 hover:bg-gray-50"
                            >
                                <p className="font-semibold text-gray-800">
                                    {report.title}
                                </p>

                                <p className="mt-1 text-sm text-gray-500">
                                    {report.category?.name} • {report.areaWard}
                                </p>

                                <p className="mt-1 text-xs text-gray-400">
                                    Reported by: {report.userName}
                                </p>
                            </button>
                        ))
                    ) : (
                        <p className="p-4 text-sm text-gray-500">
                            No reports found.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

export default ReportSearch;