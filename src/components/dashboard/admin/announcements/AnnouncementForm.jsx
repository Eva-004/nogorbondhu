
"use client";

import { useEffect, useState } from "react";
import LocationSelector from "./LocationSelector";

const initialForm = {
    title: "",
    description: "",
    category: "",
    priority: "normal",
    targetLevel: "upazila",
    area: "",
    upazila: "",
    district: "",
    division: "",
    startAt: "",
    endAt: "",
    isPublished: false,
};

const formatDateTime = (date) => {
    if (!date) return "";

    const value = new Date(date);
    const offset = value.getTimezoneOffset() * 60000;

    return new Date(value.getTime() - offset)
        .toISOString()
        .slice(0, 16);
};

const AnnouncementForm = ({
    announcement,
    categories = [],
    onSubmit,
    onCancel,
    isSubmitting = false,
}) => {
    const [formData, setFormData] = useState(initialForm);

    useEffect(() => {
        if (announcement) {
            setFormData({
                ...initialForm,
                ...announcement,
                startAt: formatDateTime(announcement.startAt),
                endAt: formatDateTime(announcement.endAt),
            });
        } else {
            setFormData(initialForm);
        }
    }, [announcement]);

    const handleChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Announcement Form Data:", formData);

        onSubmit({
            ...formData,
            isPublished: Boolean(formData.isPublished),
        });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-[#9BD3B6] bg-white p-5 shadow-sm md:p-6"
        >
            <div>
                <h2 className="text-xl font-semibold text-[#11382B]">
                    {announcement ? "Edit Announcement" : "Create Announcement"}
                </h2>
                <p className="mt-1 text-sm text-[#557065]">
                    Provide the announcement details and select its target location.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                    <label className="mb-1.5 block text-sm font-medium text-[#11382B]">
                        Announcement Title
                    </label>
                    <input
                        required
                        value={formData.title}
                        onChange={(e) => handleChange("title", e.target.value)}
                        placeholder="Enter announcement title"
                        className="w-full rounded-lg border border-[#9BD3B6] px-3 py-2.5 outline-none focus:border-[#0F6848]"
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="mb-1.5 block text-sm font-medium text-[#11382B]">
                        Description
                    </label>
                    <textarea
                        required
                        rows={4}
                        value={formData.description}
                        onChange={(e) => handleChange("description", e.target.value)}
                        placeholder="Write announcement details..."
                        className="w-full resize-y rounded-lg border border-[#9BD3B6] px-3 py-2.5 outline-none focus:border-[#0F6848]"
                    />
                </div>

                <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#11382B]">
                        Category
                    </label>
                    <select
                        required
                        value={formData.category}
                        onChange={(e) => handleChange("category", e.target.value)}
                        className="w-full rounded-lg border border-[#9BD3B6] bg-white px-3 py-2.5 outline-none focus:border-[#0F6848]"
                    >
                        <option value="">Select category</option>
                        {categories.map((item) => (
                            <option key={item._id} value={item._id}>
                                {item.categoryName}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#11382B]">
                        Priority
                    </label>
                    <select
                        value={formData.priority}
                        onChange={(e) => handleChange("priority", e.target.value)}
                        className="w-full rounded-lg border border-[#9BD3B6] bg-white px-3 py-2.5 outline-none focus:border-[#0F6848]"
                    >
                        <option value="low">Low</option>
                        <option value="normal">Normal</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                    </select>
                </div>
            </div>

            <div className="border-t border-[#DDF2E4] pt-5">
                <LocationSelector
                    location={formData}
                    onChange={(location) =>
                        setFormData((prev) => ({ ...prev, ...location }))
                    }
                    targetLevel={formData.targetLevel}
                    onTargetLevelChange={(value) =>
                        handleChange("targetLevel", value)
                    }
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#11382B]">
                        Start Date & Time
                    </label>
                    <input
                        required
                        type="datetime-local"
                        value={formData.startAt}
                        onChange={(e) => handleChange("startAt", e.target.value)}
                        className="w-full rounded-lg border border-[#9BD3B6] px-3 py-2.5 outline-none focus:border-[#0F6848]"
                    />
                </div>

                <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#11382B]">
                        End Date & Time
                    </label>
                    <input
                        required
                        type="datetime-local"
                        min={formData.startAt}
                        value={formData.endAt}
                        onChange={(e) => handleChange("endAt", e.target.value)}
                        className="w-full rounded-lg border border-[#9BD3B6] px-3 py-2.5 outline-none focus:border-[#0F6848]"
                    />
                </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-[#11382B]">
                <input
                    type="checkbox"
                    checked={formData.isPublished}
                    onChange={(e) => handleChange("isPublished", e.target.checked)}
                    className="h-4 w-4 accent-[#0F6848]"
                />
                Publish this announcement
            </label>

            <div className="flex justify-end gap-3 border-t border-[#DDF2E4] pt-5">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg border border-[#9BD3B6] px-5 py-2.5 text-sm font-medium text-[#11382B] hover:bg-[#EBF7F0]"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-lg bg-[#0F6848] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B543A] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isSubmitting
                        ? "Saving..."
                        : announcement
                            ? "Update Announcement"
                            : "Create Announcement"}
                </button>
            </div>
        </form>
    );
};

export default AnnouncementForm;
