
"use client";

import { useEffect, useMemo, useState } from "react";
import { getAnnouncements } from "@/lib/fetchData";
import AnnouncementCard from "@/components/AnnouncementCard";

const AnnouncementsPage = () => {
    const [announcements, setAnnouncements] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [priority, setPriority] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const response = await getAnnouncements();

                const data =
                    response?.data?.announcements ||
                    response?.data ||
                    response?.announcements ||
                    response;

                setAnnouncements(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error(error);
                setError("Failed to load announcements.");
            } finally {
                setLoading(false);
            }
        };

        fetchAnnouncements();
    }, []);

    const activeAnnouncements = useMemo(() => {
        const now = new Date();

        return announcements
            .filter((announcement) => {
                return (
                    announcement.isPublished &&
                    new Date(announcement.startAt) <= now &&
                    new Date(announcement.endAt) > now
                );
            })
            .sort(
                (a, b) =>
                    new Date(b.createdAt) - new Date(a.createdAt)
            );
    }, [announcements]);

    const categories = [
        ...new Set(
            activeAnnouncements
                .map((announcement) => announcement.category)
                .filter(Boolean)
        ),
    ];

    const filteredAnnouncements = activeAnnouncements.filter(
        (announcement) => {
            const location = [
                announcement.area,
                announcement.upazila,
                announcement.district,
                announcement.division,
            ]
                .filter(Boolean)
                .join(" ");

            const searchText = [
                announcement.title,
                announcement.description,
                announcement.category,
                location,
            ]
                .join(" ")
                .toLowerCase();

            const matchesSearch = searchText.includes(
                search.toLowerCase().trim()
            );

            const matchesCategory =
                category === "all" ||
                announcement.category === category;

            const matchesPriority =
                priority === "all" ||
                announcement.priority === priority;

            return (
                matchesSearch &&
                matchesCategory &&
                matchesPriority
            );
        }
    );

    return (
        <main className="min-h-screen bg-[#F5F8F6]">
            <section className="bg-[#EBF7F0] py-12 sm:py-16">
                <div className="w-11/12 max-w-7xl mx-auto text-center">
                    <p className="text-sm font-semibold uppercase tracking-wider text-[#0F6848]">
                        Stay Informed
                    </p>

                    <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-[#11382B]">
                        Public Announcements
                    </h1>

                    <p className="mt-4 max-w-2xl mx-auto text-[#557065]">
                        Stay updated with the latest public announcements
                        and important notices in your community.
                    </p>
                </div>
            </section>

            <section className="w-11/12 max-w-7xl mx-auto py-10">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-[#11382B]">
                        Latest Announcements
                    </h2>

                    <p className="mt-2 text-sm text-[#557065]">
                        Find the latest updates and notices for your area.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <input
                        type="text"
                        placeholder="Search announcements..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-lg border border-[#DDF2E4] bg-white px-4 py-3 outline-none focus:border-[#0F6848]"
                    />

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full rounded-lg border border-[#DDF2E4] bg-white px-4 py-3 outline-none focus:border-[#0F6848]"
                    >
                        <option value="all">All Categories</option>

                        {categories.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        className="w-full rounded-lg border border-[#DDF2E4] bg-white px-4 py-3 outline-none focus:border-[#0F6848]"
                    >
                        <option value="all">All Priorities</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                    </select>
                </div>

                {loading ? (
                    <div className="py-16 text-center text-[#557065]">
                        Loading announcements...
                    </div>
                ) : error ? (
                    <div className="py-16 text-center text-red-600">
                        {error}
                    </div>
                ) : filteredAnnouncements.length === 0 ? (
                    <div className="rounded-xl border border-[#DDF2E4] bg-white py-16 text-center">
                        <h3 className="text-xl font-semibold text-[#11382B]">
                            No Announcements Found
                        </h3>
                        <p className="mt-2 text-[#557065]">
                            There are no active announcements matching your search.
                        </p>
                    </div>
                ) : (
                    <>
                        <p className="mb-5 text-sm text-[#557065]">
                            Showing {filteredAnnouncements.length} announcements
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredAnnouncements.map((announcement) => (
                                <AnnouncementCard
                                    key={announcement._id}
                                    announcement={announcement}
                                />
                            ))}
                        </div>
                    </>
                )}
            </section>
        </main>
    );
};

export default AnnouncementsPage;
