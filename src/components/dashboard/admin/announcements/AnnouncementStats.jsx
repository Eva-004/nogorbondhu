
import { Megaphone, CheckCircle, FileEdit, CalendarClock } from "lucide-react";

const AnnouncementStats = ({ announcements = [] }) => {
    const stats = [
        {
            title: "Total Announcements",
            value: announcements.length,
            icon: Megaphone,
        },
        {
            title: "Published",
            value: announcements.filter(item => item.isPublished).length,
            icon: CheckCircle,
        },
        {
            title: "Drafts",
            value: announcements.filter(item => !item.isPublished).length,
            icon: FileEdit,
        },
        {
            title: "Scheduled",
            value: announcements.filter(
                item => item.isPublished && new Date(item.startAt) > new Date()
            ).length,
            icon: CalendarClock,
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.title}
                        className="rounded-xl border border-[#9BD3B6] bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-[#557065]">
                                {stat.title}
                            </p>

                            <div className="rounded-lg bg-[#DDF2E4] p-2">
                                <Icon size={20} className="text-[#0F6848]" />
                            </div>
                        </div>

                        <p className="mt-4 text-3xl font-bold text-[#11382B]">
                            {stat.value}
                        </p>
                    </div>
                );
            })}
        </div>
    );
};

export default AnnouncementStats;
