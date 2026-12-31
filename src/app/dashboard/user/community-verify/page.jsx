import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import crypto from "crypto";
import Link from "next/link";
import {
    FaCommentAlt,
    FaThumbsUp,
    FaThumbsDown,
    FaArrowRight,
    FaRegClock,
    FaUsers,
} from "react-icons/fa";

const getCommunityActivity = async (user) => {
    try {
        const payload = Buffer.from(
            JSON.stringify({
                userId: user.id,
                name: user.name,
                exp: Math.floor(Date.now() / 1000) + 300,
            })
        ).toString("base64url");

        const signature = crypto
            .createHmac("sha256", process.env.INTERNAL_API_SECRET)
            .update(payload)
            .digest("base64url");

        const token = `${payload}.${signature}`;

        const response = await fetch(
            `${process.env.NEXT_PUBLIC_SERVER_URL}/comments/my-activity`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                cache: "no-store",
            }
        );

        if (!response.ok) return [];

        return await response.json();
    } catch (error) {
        console.error("Community activity error:", error);
        return [];
    }
};

const CommunityVerifyPage = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        return (
            <div className="p-8 text-center text-[#52665A]">
                Please login to view your community activity.
            </div>
        );
    }

    const activities = await getCommunityActivity(session.user);

    const activityStyle = {
        comment: {
            icon: FaCommentAlt,
            color: "bg-[#E5F2EA] text-[#0F6848]",
            label: "You commented on a report",
        },
        support: {
            icon: FaThumbsUp,
            color: "bg-[#E5F2EA] text-[#0F6848]",
            label: "You supported a report",
        },
        fake: {
            icon: FaThumbsDown,
            color: "bg-[#FCE8E8] text-[#D64545]",
            label: "You marked a report as fake",
        },
    };

    return (
        <main className="min-h-screen bg-[#F5F8F6] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">

                {/* Header */}
                <div className="mb-8">
                    <div className="mb-3 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DDF2E4] text-xl text-[#0F6848]">
                            <FaUsers />
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold text-[#11382B] sm:text-3xl">
                                Community Verify
                            </h1>

                            <p className="mt-1 text-sm text-[#63766B]">
                                Your activities in the community
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 rounded-2xl border border-[#DCE9E0] bg-white p-5">
                        <h2 className="font-semibold text-[#11382B]">
                            Your Community Activity
                        </h2>

                        <p className="mt-1 text-sm leading-6 text-[#63766B]">
                            Keep track of the reports you commented on,
                            supported, or marked as fake.
                        </p>

                        <p className="mt-3 text-sm font-medium text-[#0F6848]">
                            {activities.length} Total Activities
                        </p>
                    </div>
                </div>

                {/* Activity Feed */}
                <div className="space-y-4">
                    {activities.length === 0 ? (
                        <div className="rounded-2xl border border-[#E3EDE7] bg-white px-5 py-14 text-center">
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F3EB] text-xl text-[#0F6848]">
                                <FaUsers />
                            </div>

                            <h3 className="mt-4 font-semibold text-[#11382B]">
                                No activities yet
                            </h3>

                            <p className="mt-2 text-sm text-[#63766B]">
                                Your comments and reactions will appear here.
                            </p>
                        </div>
                    ) : (
                        activities.map((activity) => {
                            const style =
                                activityStyle[activity.type];

                            const Icon = style.icon;
                            const report = activity.report;

                            return (
                                <article
                                    key={`${activity.type}-${activity._id}`}
                                    className="rounded-2xl border border-[#E3EDE7] bg-white p-5 transition hover:border-[#B9DDC8] sm:p-6"
                                >
                                    {/* Activity Header */}
                                    <div className="flex items-start gap-3">
                                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${style.color}`}>
                                            <Icon />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-semibold text-[#11382B]">
                                                {style.label}
                                            </p>

                                            <p className="mt-1 flex items-center gap-2 text-xs text-[#849188]">
                                                <FaRegClock />
                                                {new Date(
                                                    activity.createdAt
                                                ).toLocaleString("en-US", {
                                                    dateStyle: "medium",
                                                    timeStyle: "short",
                                                })}
                                            </p>
                                        </div>

                                        <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                                            report.status === "resolved"
                                                ? "bg-[#DDF2E4] text-[#0F6848]"
                                                : "bg-[#EDF3F0] text-[#52665A]"
                                        }`}>
                                            {report.status}
                                        </span>
                                    </div>

                                    {/* Report Information */}
                                    <div className="mt-5 rounded-xl bg-[#F5F8F6] p-4">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="rounded-full bg-[#DDF2E4] px-3 py-1 text-xs font-medium text-[#0F6848]">
                                                {report.category?.name || "General"}
                                            </span>
                                        </div>

                                        <h3 className="mt-3 font-bold text-[#11382B]">
                                            {report.title}
                                        </h3>

                                        {/* User Comment */}
                                        {activity.type === "comment" && (
                                            <div className="mt-3 rounded-lg border-l-4 border-[#0F6848] bg-white p-3">
                                                <p className="text-xs font-semibold text-[#0F6848]">
                                                    Your comment
                                                </p>

                                                <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-[#52665A]">
                                                    {activity.comment}
                                                </p>
                                            </div>
                                        )}

                                        {/* View Report */}
                                        <Link
                                            href={`/dashboard/user/community-verify/${report._id}`}
                                            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0F6848] transition hover:gap-3"
                                        >
                                            View Report
                                            <FaArrowRight className="text-xs" />
                                        </Link>
                                    </div>
                                </article>
                            );
                        })
                    )}
                </div>
            </div>
        </main>
    );
};

export default CommunityVerifyPage;