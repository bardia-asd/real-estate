// app/(main)/dashboard/loading.tsx
import { Skeleton } from "@/components/ui/skeleton";
import {
    DashboardStatsSkeleton,
    LatestInquiriesSkeleton,
    RecentFavoritesSkeleton,
} from "@/components/skeletons/user-dashboard/dashboard-skeletons";

const DashboardLoading = () => (
    <>
        {/* SectionHeader placeholder: eyebrow, title, description */}
        <div className="space-y-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-9 w-64" />
            <Skeleton className="h-4 w-full max-w-lg" />
        </div>

        <div className="mt-8 space-y-10">
            <DashboardStatsSkeleton />
            <RecentFavoritesSkeleton />
            <LatestInquiriesSkeleton />
        </div>
    </>
);

export default DashboardLoading;
