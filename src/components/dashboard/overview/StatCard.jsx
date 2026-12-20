
import { Card } from "@heroui/react";

export default function StatCard({
    title,
    value,
    icon: Icon,
    description,
}) {
    return (
        <Card className="border border-[#E1EBE5] bg-white shadow-none">
            <Card.Content className="flex flex-row items-center justify-between gap-2 p-3.5">
                <div className="min-w-0">
                    <p className="text-xs text-gray-500">{title}</p>

                    <h2 className="mt-1.5 text-xl font-bold text-[#11382B]">
                        {value}
                    </h2>

                    <p className="mt-1 text-[11px] text-gray-400">
                        {description}
                    </p>
                </div>

                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#EBF7F0]">
                    <Icon className="text-lg text-[#0F6848]" />
                </div>
            </Card.Content>
        </Card>
    );
}
