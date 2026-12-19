
"use client";

import { Table } from "@heroui/react";
import { Pencil, Trash2 } from "lucide-react";

const AnnouncementTable = ({
    announcements = [],
    categories = [],
    onEdit,
    onDelete,
}) => {
    const getCategoryName = (category) => {
        const matchedCategory = categories.find(
            (item) =>
                item._id === category ||
                item.categoryName === category
        );

        return matchedCategory?.categoryName || category || "—";
    };

    const getStatus = (announcement) => {
        const now = new Date();

        if (!announcement.isPublished) {
            return {
                label: "Draft",
                style: "bg-gray-100 text-gray-600",
            };
        }

        if (new Date(announcement.startAt) > now) {
            return {
                label: "Scheduled",
                style: "bg-blue-100 text-blue-700",
            };
        }

        if (new Date(announcement.endAt) < now) {
            return {
                label: "Expired",
                style: "bg-red-100 text-red-600",
            };
        }

        return {
            label: "Published",
            style: "bg-[#DDF2E4] text-[#0F6848]",
        };
    };

    const getLocation = (item) => {
        if (item.targetLevel === "nationwide") {
            return "Nationwide";
        }

        return [
            item.area,
            item.locality,
            item.upazila,
            item.district,
            item.division,
        ]
            .filter(Boolean)
            .join(", ");
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <div className="overflow-hidden rounded-xl border border-[#9BD3B6] bg-white shadow-sm">
            <div className="border-b border-[#9BD3B6] px-5 py-4">
                <h2 className="text-lg font-semibold text-[#11382B]">
                    All Announcements
                </h2>
                <p className="mt-1 text-sm text-[#557065]">
                    Manage your community announcements and notices.
                </p>
            </div>

            <Table>
                <Table.ScrollContainer>
                    <Table.Content
                        aria-label="Announcement list"
                        className="min-w-[950px]"
                    >
                        <Table.Header>
                            <Table.Column isRowHeader>
                                Announcement
                            </Table.Column>
                            <Table.Column>Category</Table.Column>
                            <Table.Column>Target Location</Table.Column>
                            <Table.Column>Schedule</Table.Column>
                            <Table.Column>Status</Table.Column>
                            <Table.Column>Actions</Table.Column>
                        </Table.Header>

                        <Table.Body>
                            {announcements.map((item) => {
                                const status = getStatus(item);

                                return (
                                    <Table.Row key={item._id}>
                                        <Table.Cell>
                                            <div className="max-w-[220px]">
                                                <p className="font-semibold text-[#11382B]">
                                                    {item.title}
                                                </p>
                                                <p className="mt-1 line-clamp-2 text-xs text-[#557065]">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </Table.Cell>

                                        <Table.Cell>
                                            <span className="capitalize text-[#557065]">
                                                {getCategoryName(item.category)}
                                            </span>
                                        </Table.Cell>

                                        <Table.Cell>
                                            <div className="max-w-[200px]">
                                                <p className="text-sm text-[#11382B]">
                                                    {getLocation(item)}
                                                </p>
                                                <p className="mt-1 text-xs capitalize text-[#557065]">
                                                    {item.targetLevel}
                                                </p>
                                            </div>
                                        </Table.Cell>

                                        <Table.Cell>
                                            <div className="text-xs text-[#557065]">
                                                <p>
                                                    Start: {formatDate(item.startAt)}
                                                </p>
                                                <p className="mt-1">
                                                    End: {formatDate(item.endAt)}
                                                </p>
                                            </div>
                                        </Table.Cell>

                                        <Table.Cell>
                                            <span
                                                className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${status.style}`}
                                            >
                                                {status.label}
                                            </span>
                                        </Table.Cell>

                                        <Table.Cell>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => onEdit(item)}
                                                    aria-label="Edit announcement"
                                                    className="rounded-lg bg-[#DDF2E4] p-2 text-[#0F6848] transition hover:bg-[#C5E8D1]"
                                                >
                                                    <Pencil size={16} />
                                                </button>

                                                <button
                                                    onClick={() => onDelete(item)}
                                                    aria-label="Delete announcement"
                                                    className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </Table.Cell>
                                    </Table.Row>
                                );
                            })}
                        </Table.Body>
                    </Table.Content>
                </Table.ScrollContainer>
            </Table>
        </div>
    );
};

export default AnnouncementTable;
