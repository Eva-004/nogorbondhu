
"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { getCategories } from "@/lib/fetchData";

const AnnouncementFilters = ({
    search,
    setSearch,
    category,
    setCategory,
    status,
    setStatus,
}) => {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const loadCategories = async () => {
            const data = await getCategories();
            setCategories(data);
        };

        loadCategories();
    }, []);

    return (
        <div className="flex flex-col gap-3 rounded-xl border border-[#9BD3B6] bg-white p-4 sm:flex-row">
            <div className="relative flex-1">
                <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#557065]"
                />

                <input
                    type="text"
                    placeholder="Search announcements..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full rounded-lg border border-[#9BD3B6] py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#0F6848]"
                />
            </div>

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-lg border border-[#9BD3B6] bg-white px-3 py-2.5 text-sm text-[#11382B] outline-none focus:border-[#0F6848]"
            >
                <option value="all">All Categories</option>

                {categories.map((item) => (
                    <option key={item._id} value={item._id}>
                        {item.categoryName}
                    </option>
                ))}
            </select>

            <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="rounded-lg border border-[#9BD3B6] bg-white px-3 py-2.5 text-sm text-[#11382B] outline-none focus:border-[#0F6848]"
            >
                <option value="all">All Status</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
            </select>
        </div>
    );
};

export default AnnouncementFilters;
