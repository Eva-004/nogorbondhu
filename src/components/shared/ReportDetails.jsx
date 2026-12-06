
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import socket from "@/lib/socket";
import {
  FaCalendarAlt,
  FaCar,
  FaExclamationTriangle,
  FaThumbsDown,
  FaThumbsUp,
  FaUser,
} from "react-icons/fa";
import ReportSidebar from "../homePage/reports/ReportSidebar";
import ReportComments from "./ReportComments";

const ReportDetails = ({ report }) => {
  const priorityColors = {
    critical: "bg-[#FFD8DF] text-[#D4111E]",
    high: "bg-[#FFF0D2] text-[#C96B00]",
    medium: "bg-[#FFF7CC] text-[#B88600]",
    low: "bg-[#DDF2E4] text-[#0F6848]",
  };

  const [supportCount, setSupportCount] = useState(
    report?.supportCount || 0
  );
  const [fakeCount, setFakeCount] = useState(report?.fakeCount || 0);
  const [isSupported, setIsSupported] = useState(false);
  const [isFake, setIsFake] = useState(false);



  useEffect(() => {
    if (!report?._id) return;

    let active = true;

    const connectSocket = async () => {
      try {
        const response = await fetch("/api/socket-auth", {
          credentials: "include",
        });

        if (!response.ok) throw new Error("Authentication failed");

        const { token } = await response.json();

        if (!active) return;

        socket.auth = { token };

        const joinRoom = () => {
          socket.emit("join-report", report._id);
          socket.emit("get-reaction", report._id);
        };

        socket.on("connect", joinRoom);

        socket.on("reaction-state", (data) => {
          setSupportCount(data.supportCount);
          setFakeCount(data.fakeCount);
          setIsSupported(data.userReaction === "support");
          setIsFake(data.userReaction === "fake");
        });

        socket.on("reaction-updated", (data) => {
          if (data.reportId !== report._id) return;

          setSupportCount(data.supportCount);
          setFakeCount(data.fakeCount);
        });

        socket.on("my-reaction-updated", (data) => {
          setIsSupported(data.userReaction === "support");
          setIsFake(data.userReaction === "fake");
        });

        socket.connect();
      } catch (error) {
        console.error("Socket connection error:", error);
      }
    };

    connectSocket();

    return () => {
      active = false;
      socket.removeAllListeners("connect");
      socket.removeAllListeners("reaction-state");
      socket.removeAllListeners("reaction-updated");
      socket.removeAllListeners("my-reaction-updated");
      socket.disconnect();
    };
  }, [report?._id]);



  if (!report) {
    return <div>Report not found</div>;
  }

  const formattedDate = new Date(report.createdAt).toLocaleDateString(
    "en-US",
    {
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

  const evidence = report.evidence || [];

  return (
    <section className="min-h-screen bg-[#F5F8F6] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-3xl border border-[#E3EDE7] bg-white shadow-sm">

          <div className="border-b border-[#E8F0EB] p-5 sm:p-8 lg:p-10">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#E6F3EB] px-4 py-2 text-sm font-semibold capitalize text-[#0F6848]">
                {report.status}
              </span>

              <span className="flex items-center gap-2 rounded-full bg-[#EDF3F0] px-4 py-2 text-sm font-semibold text-[#245B46]">
                <FaCar />
                {report.category?.name}
              </span>

              <span
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${priorityColors[report.priority?.toLowerCase()] ||
                  "bg-gray-100 text-gray-600"
                  }`}
              >
                <FaExclamationTriangle />
                {report.priority} Priority
              </span>
            </div>

            <h1 className="text-3xl font-bold capitalize leading-tight text-[#11382B] sm:text-4xl">
              {report.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#63766B]">
              <div className="flex items-center gap-2">
                <FaUser className="text-[#0F6848]" />
                <span>
                  Reported by{" "}
                  <span className="font-semibold text-[#11382B]">
                    {report.userName}
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <FaCalendarAlt className="text-[#0F6848]" />
                <span>{formattedDate}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">

            <div className="lg:col-span-7">

              {evidence.length > 0 && (
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#11382B]">
                      Report Evidence
                    </h2>

                    <span className="rounded-full bg-[#E6F3EB] px-3 py-1 text-xs font-semibold text-[#0F6848]">
                      {evidence.length} {evidence.length === 1 ? "Photo" : "Photos"}
                    </span>
                  </div>

                  {evidence.length === 1 ? (
                    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#EDF3F0]">
                      <Image
                        src={evidence[0]}
                        alt={report.title}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl bg-[#EDF3F0]">
                        <Image
                          src={evidence[0]}
                          alt={report.title}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>

                      {evidence.slice(1).map((image, index) => (
                        <div
                          key={index}
                          className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#EDF3F0]"
                        >
                          <Image
                            src={image}
                            alt={`${report.title} evidence ${index + 2}`}
                            fill
                            unoptimized
                            className="object-cover transition duration-300 hover:scale-105"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="mt-8">
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-7 w-1 rounded-full bg-[#0F6848]" />
                  <h2 className="text-xl font-bold text-[#11382B]">
                    Problem Description
                  </h2>
                </div>

                <p className="rounded-2xl bg-[#F5F8F6] p-5 text-base leading-8 text-[#52665A]">
                  {report.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => socket.emit("send-reaction", {
                  reportId: report._id,
                  type: "support",
                })}
                  className={`flex items-center gap-3 rounded-xl border px-5 py-3 font-semibold transition ${isSupported
                      ? "border-[#0F6848] bg-[#0F6848] text-white"
                      : "border-[#B9DDC8] bg-[#EAF6EE] text-[#0F6848] hover:bg-[#DDF2E4]"
                    }`}>
                  <FaThumbsUp className="text-lg" />
                  Support
                  <span className="rounded-full  px-3 py-1 text-sm">
                    {supportCount}
                  </span>
                </button>

                <button onClick={() => socket.emit("send-reaction", {
                  reportId: report._id,
                  type: "fake",
                })}
                  className={`flex items-center gap-3 rounded-xl border px-5 py-3 font-semibold transition ${isFake
                      ? "border-red-500 bg-red-500 text-white"
                      : "border-gray-200 bg-gray-50 text-[#52606D] hover:bg-gray-100"
                    }`}>
                  <FaThumbsDown className="text-lg" />
                  Fake
                  <span className="rounded-full  px-3 py-1 text-sm">
                    {fakeCount}
                  </span>
                </button>
              </div>
              <ReportComments reportId={report._id} />
            </div>
            
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-6">
                <ReportSidebar report={report} />
              </div>
            </div>

            

          </div>
        </div>
      </div>
    </section>
  );
};

export default ReportDetails;
