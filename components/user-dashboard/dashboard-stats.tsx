import { Heart, MessageSquareText, Clock } from "lucide-react";

import { getFavoriteProperties } from "@/services/favorites";
import { getMyInquiries } from "@/services/inquiries";
import { StatCard } from "./stat-card";

export const DashboardStats = async () => {
    const [favorites, inquiries] = await Promise.all([
        getFavoriteProperties(),
        getMyInquiries(),
    ]);

    const openInquiries = inquiries.filter((i) => i.status !== "closed").length;

    return (
        <div className="grid gap-4 sm:grid-cols-3">
            <StatCard
                label="علاقه‌مندی‌ها"
                value={favorites.length}
                icon={Heart}
            />
            <StatCard
                label="کل درخواست‌ها"
                value={inquiries.length}
                icon={MessageSquareText}
            />
            <StatCard
                label="درخواست‌های باز"
                value={openInquiries}
                icon={Clock}
            />
        </div>
    );
};
