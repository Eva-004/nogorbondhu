
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Marquee from "react-fast-marquee";
import { FaBullhorn } from "react-icons/fa";
import { getAnnouncements } from "@/lib/fetchData";

const AnnouncementMarquee = () => {
    const [announcements, setAnnouncements] = useState([]);

    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const response = await getAnnouncements();

                const data =
                    response?.data?.announcements ||
                    response?.data ||
                    response?.announcements ||
                    response;

                if (!Array.isArray(data)) return;

                const activeAnnouncements = data
                    .filter(
                        (announcement) =>
                            announcement.isPublished &&
                            new Date(announcement.endAt) > new Date()
                    )
                    .sort(
                        (a, b) =>
                            new Date(b.createdAt) -
                            new Date(a.createdAt)
                    );

                setAnnouncements(activeAnnouncements);
            } catch (error) {
                console.error("Failed to load announcements:", error);
            }
        };

        fetchAnnouncements();
    }, []);

    if (!announcements.length) return null;

    return (
        <div className="flex w-full items-center overflow-hidden bg-[#0F6848] text-white">
            <div className="z-10 flex shrink-0 items-center gap-2 bg-[#0B5037] px-4 py-3 text-sm font-semibold shadow-md">
                <FaBullhorn />
                <span>Announcements</span>
            </div>

            <Marquee
                speed={45}
                pauseOnHover
                gradient={false}
                className="flex-1"
            >
                {announcements.map((announcement) => (
                    <Link
                        key={announcement._id}
                        href="/announcements"
                        className="mx-8 flex items-center gap-3 text-sm font-medium hover:text-[#A7F3D0]"
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#A7F3D0]" />
                        {announcement.title}
                    </Link>
                ))}
            </Marquee>
        </div>
    );
};

export default AnnouncementMarquee;
