
import { FaMapMarkerAlt, FaRegClock } from "react-icons/fa";

const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString("en-BD", {
        timeZone: "Asia/Dhaka",
        dateStyle: "medium",
        timeStyle: "short",
    });
};

const AnnouncementCard = ({ announcement }) => {
    const {
        title,
        description,
        category,
        priority,
        targetLevel,
        area,
        upazila,
        district,
        division,
        startAt,
        endAt,
    } = announcement;

    const location =
        targetLevel === "nationwide"
            ? "Nationwide"
            : [area, upazila, district, division]
                  .filter(Boolean)
                  .join(", ");

    const priorityStyles = {
        low: "bg-blue-50 text-blue-700",
        medium: "bg-yellow-50 text-yellow-700",
        high: "bg-orange-50 text-orange-700",
        urgent: "bg-red-50 text-red-700",
    };

    return (
        <article className="flex flex-col rounded-xl border border-[#DDF2E4] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#EBF7F0] px-3 py-1 text-xs font-semibold text-[#0F6848]">
                    {category}
                </span>

                <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        priorityStyles[priority?.toLowerCase()] ||
                        "bg-gray-100 text-gray-700"
                    }`}
                >
                    {priority}
                </span>
            </div>

            <h3 className="mt-5 text-lg font-bold text-[#11382B]">
                {title}
            </h3>

            <p className="mt-3 flex-1 text-sm leading-6 text-gray-600 line-clamp-3">
                {description}
            </p>

            <div className="mt-5 border-t border-gray-100 pt-4">
                <div className="flex items-start gap-2 text-sm text-gray-600">
                    <FaMapMarkerAlt className="mt-1 shrink-0 text-[#0F6848]" />
                    <span>{location || "Location not specified"}</span>
                </div>

                <div className="mt-4 space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                        <FaRegClock className="shrink-0 text-[#0F6848]" />
                        <span>
                            <span className="font-medium text-[#11382B]">
                                Starts:
                            </span>{" "}
                            {formatDate(startAt)}
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaRegClock className="shrink-0 text-[#0F6848]" />
                        <span>
                            <span className="font-medium text-[#11382B]">
                                Ends:
                            </span>{" "}
                            {formatDate(endAt)}
                        </span>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default AnnouncementCard;
