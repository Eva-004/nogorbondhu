
"use client";

import { useEffect, useState } from "react";
import socket from "@/lib/socket";
import { FaPaperPlane, FaUser } from "react-icons/fa";

const ReportComments = ({ reportId }) => {
    const [comments, setComments] = useState([]);
    const [comment, setComment] = useState("");
    const [loading, setLoading] = useState(true);
    const [isConnected, setIsConnected] = useState(socket.connected);

    useEffect(() => {
        if (!reportId) return;

        const loadComments = async () => {
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_SERVER_URL}/comments/${reportId}`
                );

                if (!response.ok) {
                    const error = await response.text();
                    console.log("Comments API:", response.status, error);
                    throw new Error("Failed to load comments");
                }

                const data = await response.json();

                setComments((current) => {
                    const existingIds = new Set(current.map((item) => item._id));
                    return [
                        ...data.filter((item) => !existingIds.has(item._id)),
                        ...current,
                    ];
                });
            } catch (error) {
                console.error("Comments loading error:", error);
            } finally {
                setLoading(false);
            }
        };

        const handleNewComment = (newComment) => {
            if (newComment.reportId !== reportId) return;

            setComments((previous) => {
                if (previous.some((item) => item._id === newComment._id)) {
                    return previous;
                }

                return [newComment, ...previous];
            });
        };

        const handleConnect = () => setIsConnected(true);
        const handleDisconnect = () => setIsConnected(false);

        socket.on("new-comment", handleNewComment);
        socket.on("connect", handleConnect);
        socket.on("disconnect", handleDisconnect);

        setIsConnected(socket.connected);
        loadComments();

        return () => {
            socket.off("new-comment", handleNewComment);
            socket.off("connect", handleConnect);
            socket.off("disconnect", handleDisconnect);
        };
    }, [reportId]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!comment.trim() || !isConnected) return;

        socket.emit("send-comment", {
            reportId,
            comment: comment.trim(),
        });

        setComment("");
    };

    return (
        <div className="mt-10 rounded-2xl border border-[#E3EDE7] bg-white p-5 sm:p-6">
            <h2 className="mb-5 text-xl font-bold text-[#11382B]">
                Comments ({comments.length})
            </h2>

            <form onSubmit={handleSubmit} className="mb-6 flex gap-3">
                <input
                    type="text"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Write a comment..."
                    maxLength={1000}
                    className="min-w-0 flex-1 rounded-xl border border-[#DCE8E0] px-4 py-3 text-sm outline-none focus:border-[#0F6848]"
                />

                <button
                    type="submit"
                    disabled={!comment.trim() || !isConnected}
                    className="flex items-center gap-2 rounded-xl bg-[#0F6848] px-4 py-3 font-semibold text-white transition hover:bg-[#0B5239] disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <FaPaperPlane />
                    <span className="hidden sm:inline">Send</span>
                </button>
            </form>

            {!isConnected && (
                <p className="mb-4 text-sm text-red-500">
                    Connecting to server...
                </p>
            )}

            {loading ? (
                <p className="py-5 text-center text-sm text-gray-500">
                    Loading comments...
                </p>
            ) : comments.length === 0 ? (
                <p className="py-5 text-center text-sm text-gray-500">
                    No comments yet. Be the first to comment!
                </p>
            ) : (
                <div className="space-y-4">
                    {comments.map((item) => (
                        <div
                            key={item._id}
                            className="flex gap-3 rounded-xl bg-[#F5F8F6] p-4"
                        >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DDF2E4] text-[#0F6848]">
                                <FaUser />
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h3 className="font-semibold text-[#11382B]">
                                        {item.userName}
                                    </h3>

                                    <span className="text-xs text-gray-500">
                                        {new Date(item.createdAt).toLocaleString()}
                                    </span>
                                </div>

                                <p className="mt-2 break-words text-sm leading-6 text-[#52665A]">
                                    {item.comment}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ReportComments;
