import type { LucideIcon } from "lucide-react";

import { toPersianNumber } from "@/lib/format";

type StatCardProps = {
    label: string;
    value: number;
    icon: LucideIcon;
};

export const StatCard = ({ label, value, icon: Icon }: StatCardProps) => (
    <div className="flex items-center gap-4 rounded-xl border bg-card p-4">
        <div
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
            <Icon className="size-5" />
        </div>

        <div>
            <p className="text-2xl font-bold text-primary">
                {toPersianNumber(value)}
            </p>
            <p className="text-xs text-muted-foreground">{label}</p>
        </div>
    </div>
);
