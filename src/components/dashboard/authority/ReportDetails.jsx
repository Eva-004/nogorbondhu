import { MapPin, User, Calendar, Flag } from "lucide-react";
import Image from "next/image";

const ReportDetails = ({ report }) => {
    if (!report) return null;

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-800">
                    Report Details
                </h2>

                <span className="rounded-full bg-yellow-50 px-3 py-1 text-xs font-medium capitalize text-yellow-700">
                    {report.status}
                </span>
            </div>

            <h3 className="text-xl font-semibold text-gray-800">
                {report.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
                {report.description}
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-2">
                    <Flag size={18} className="text-gray-500" />
                    <div>
                        <p className="text-xs text-gray-400">Category</p>
                        <p className="text-sm font-medium">{report.category?.name}</p>
                    </div>
                </div>

                <div className="flex items-start gap-2">
                    <User size={18} className="text-gray-500" />
                    <div>
                        <p className="text-xs text-gray-400">Reported By</p>
                        <p className="text-sm font-medium">{report.userName}</p>
                    </div>
                </div>

                <div className="flex items-start gap-2">
                    <MapPin size={18} className="text-gray-500" />
                    <div>
                        <p className="text-xs text-gray-400">Location</p>
                        <p className="text-sm font-medium">
                            {report.areaWard}, {report.upazila?.name}, {report.district?.name}
                        </p>
                    </div>
                </div>

                <div className="flex items-start gap-2">
                    <Calendar size={18} className="text-gray-500" />
                    <div>
                        <p className="text-xs text-gray-400">Priority</p>
                        <p className="text-sm font-medium capitalize">
                            {report.priority}
                        </p>
                    </div>
                </div>
            </div>

            {report.evidence?.length > 0 && (
                <div className="mt-5">
                    <p className="mb-3 text-sm font-semibold text-gray-700">
                        Report Evidence
                    </p>

                    <div className="flex flex-wrap gap-3">
                        {report.evidence.map((image, index) => (
                            <Image
                                key={index}
                                src={image}
                                alt="Report evidence"
                                width={96}
                                height={96}
                                className="h-24 w-24 rounded-lg object-cover"
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ReportDetails;