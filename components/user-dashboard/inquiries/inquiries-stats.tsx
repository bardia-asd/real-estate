import type { InquiriesStats } from "@/types/inquiries";
import { StatCard } from "../stat-card";
import {
    MessageSquareCheck,
    MessageSquarePlus,
    MessagesSquare,
    PhoneCall,
} from "lucide-react";

const InquiriesStats = ({
    total,
    newCount,
    contactedCount,
    closedCount,
}: InquiriesStats) => {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
                label="کل درخواست‌ها"
                value={total}
                icon={MessagesSquare}
            />

            <StatCard label="جدید" value={newCount} icon={MessageSquarePlus} />

            <StatCard
                label="تماس گرفته شد"
                value={contactedCount}
                icon={PhoneCall}
            />

            <StatCard
                label="بسته شده"
                value={closedCount}
                icon={MessageSquareCheck}
            />
        </div>
    );
};

export default InquiriesStats;
