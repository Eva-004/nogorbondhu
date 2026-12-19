
"use client";

import { useEffect, useMemo, useState } from "react";
import {
    getAnnouncements,
    getCategories,
    createAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
} from "@/lib/fetchData";

import AnnouncementHeader from "@/components/dashboard/admin/announcements/AnnouncementHeader";
import AnnouncementStats from "@/components/dashboard/admin/announcements/AnnouncementStats";
import AnnouncementTable from "@/components/dashboard/admin/announcements/AnnouncementTable";
import AnnouncementForm from "@/components/dashboard/admin/announcements/AnnouncementForm";
import AnnouncementFilters from "@/components/dashboard/admin/announcements/AnnouncementFilters";

const PublicAnnouncementsNoticesPage = () => {
    const [announcements, setAnnouncements] = useState([]);
    const [categories, setCategories] = useState([]);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [status, setStatus] = useState("all");

    const [showForm, setShowForm] = useState(false);
    const [editingAnnouncement, setEditingAnnouncement] = useState(null);

    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const loadData = async () => {
        try {
            setIsLoading(true);

            const [announcementData, categoryData] = await Promise.all([
                getAnnouncements(),
                getCategories(),
            ]);

            setAnnouncements(announcementData);
            setCategories(categoryData);
        } catch (error) {
            console.error("Failed to load announcements:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const filteredAnnouncements = useMemo(() => {
        return announcements.filter((item) => {
            const matchesSearch =
                item.title?.toLowerCase().includes(search.toLowerCase()) ||
                item.description?.toLowerCase().includes(search.toLowerCase());

            const matchesCategory =
                category === "all" || item.category === category;

            const matchesStatus =
                status === "all" ||
                (status === "published" && item.isPublished) ||
                (status === "draft" && !item.isPublished);

            return matchesSearch && matchesCategory && matchesStatus;
        });
    }, [announcements, search, category, status]);

    const handleCreate = () => {
        setEditingAnnouncement(null);
        setShowForm(true);
    };

    const handleEdit = (announcement) => {
        setEditingAnnouncement(announcement);
        setShowForm(true);
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingAnnouncement(null);
    };

    const handleSubmit = async (formData) => {
        try {
            setIsSubmitting(true);

            if (editingAnnouncement) {
                await updateAnnouncement(editingAnnouncement._id, formData);
            } else {
                await createAnnouncement(formData);
            }

            await loadData();
            handleCancel();
        } catch (error) {
            console.error("Failed to save announcement:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteAnnouncement(id);
            await loadData();
        } catch (error) {
            console.error("Failed to delete announcement:", error);
        }
    };

    return (
        <div className="min-h-screen space-y-6 bg-[#EBF7F0] p-4 md:p-6 lg:p-8">
            <AnnouncementHeader onCreate={handleCreate} />

            {showForm ? (
                <AnnouncementForm
                    announcement={editingAnnouncement}
                    categories={categories}
                    onSubmit={handleSubmit}
                    onCancel={handleCancel}
                    isSubmitting={isSubmitting}
                />
            ) : (
                <>
                    <AnnouncementStats announcements={announcements} />

                    <AnnouncementFilters
                        search={search}
                        setSearch={setSearch}
                        category={category}
                        setCategory={setCategory}
                        status={status}
                        setStatus={setStatus}
                    />

                    {isLoading ? (
                        <div className="rounded-xl bg-white p-10 text-center text-[#557065]">
                            Loading announcements...
                        </div>
                    ) : (
                        <AnnouncementTable
                            announcements={filteredAnnouncements}
                            categories={categories}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    )}
                </>
            )}
        </div>
    );
};

export default PublicAnnouncementsNoticesPage;
