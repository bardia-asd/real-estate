import SectionHeader from "@/components/section-header";
import { DashboardStats } from "@/components/user-dashboard/dashboard-stats";
import LatestInquiries from "@/components/user-dashboard/inquiries/latest-inquiries";
import RecentFavoriteProperties from "@/components/user-dashboard/recent-favorite-properties";
import { getProfile } from "@/services/auth";
import { redirect } from "next/navigation";

const DashboardPage = async () => {
    const profile = await getProfile();

    if (!profile) redirect("/signin");

    return (
        <>
            <SectionHeader
                eyebrowLine={false}
                as="h1"
                eyebrow="داشبورد شما"
                title={`خوش آمدید، ${profile?.name}`}
                description="علاقه‌مندی‌ها، پیام‌های ارسالی به مشاوران و بازدیدهای پیش‌رو را دنبال کنید."
            />

            <div className="space-y-10 mt-8">
                <DashboardStats />
                <RecentFavoriteProperties />
                <LatestInquiries />
            </div>
        </>
    );
};

export default DashboardPage;
