
import { Plus } from "lucide-react";

const AnnouncementHeader = ({ onCreate }) => {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 className="text-2xl font-bold text-[#11382B] sm:text-3xl">
                    Public Announcements & Notices
                </h1>

                <p className="mt-2 text-sm text-[#557065]">
                    Create, manage and publish announcements for your community.
                </p>
            </div>

            <button
                onClick={onCreate}
                className="flex w-fit items-center justify-center gap-2 rounded-lg bg-[#0F6848] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#0B543A]"
            >
                <Plus size={18} />
                Create Announcement
            </button>
        </div>
    );
};

export default AnnouncementHeader;
