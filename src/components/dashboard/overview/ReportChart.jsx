"use client";

import { Card } from "@heroui/react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

export default function ReportChart({ data }) {
    return (
        <Card className="border border-[#E1EBE5] bg-white shadow-none">
            <Card.Header>
                <Card.Title className="text-base font-semibold text-[#11382B]">
                    Monthly Reports
                </Card.Title>
                <Card.Description>
                    Report submission overview
                </Card.Description>
            </Card.Header>

            <Card.Content>
                <div className="h-[280px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid
                                stroke="#E8EFEA"
                                strokeDasharray="3 3"
                                vertical={false}
                            />

                            <XAxis
                                dataKey="month"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 12 }}
                            />

                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 12 }}
                            />

                            <Tooltip />

                            <Bar
                                dataKey="reports"
                                fill="#0F6848"
                                radius={[5, 5, 0, 0]}
                                maxBarSize={40}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </Card.Content>
        </Card>
    );
}