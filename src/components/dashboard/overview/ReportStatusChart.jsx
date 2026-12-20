"use client";

import { Card } from "@heroui/react";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const COLORS = [
    "#E9A23B",
    "#8B5CF6",
    "#3B82F6",
    "#0F6848",
    "#DC5555",
];

export default function ReportStatusChart({ stats }) {
    const data = [
        { name: "Pending", value: stats.pending },
        { name: "Under Review", value: stats.underReview },
        { name: "In Progress", value: stats.inProgress },
        { name: "Resolved", value: stats.resolved },
        { name: "Rejected", value: stats.rejected },
    ];

    return (
        <Card className="border border-[#E1EBE5] bg-white shadow-none">
            <Card.Header>
                <Card.Title className="text-base font-semibold text-[#11382B]">
                    Report Status
                </Card.Title>
                <Card.Description>
                    Current report distribution
                </Card.Description>
            </Card.Header>

            <Card.Content>
                <div className="h-[220px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                dataKey="value"
                                nameKey="name"
                                innerRadius={55}
                                outerRadius={85}
                                paddingAngle={3}
                            >
                                {data.map((item, index) => (
                                    <Cell
                                        key={item.name}
                                        fill={COLORS[index]}
                                    />
                                ))}
                            </Pie>

                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    {data.map((item, index) => (
                        <div
                            key={item.name}
                            className="flex items-center gap-2"
                        >
                            <span
                                className="size-2.5 rounded-full"
                                style={{
                                    backgroundColor: COLORS[index],
                                }}
                            />

                            <span className="text-xs text-gray-500">
                                {item.name} ({item.value})
                            </span>
                        </div>
                    ))}
                </div>
            </Card.Content>
        </Card>
    );
}