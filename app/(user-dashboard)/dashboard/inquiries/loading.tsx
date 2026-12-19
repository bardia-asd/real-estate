import {
    DashboardStatsSkeleton,
    InquiryListItemSkeleton,
} from "@/components/skeletons/user-dashboard/dashboard-skeletons";
import { Skeleton } from "@/components/ui/skeleton";

const Loading = () => {
    return (
        <>
            {/* SectionHeader placeholder: eyebrow, title, description */}
            <div className="space-y-3">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-9 w-64" />
                <Skeleton className="h-4 w-full max-w-lg" />
            </div>

            <div className="mt-8 space-y-10">
                <DashboardStatsSkeleton />
                <ul className="mt-4 divide-y rounded-2xl border bg-card shadow-card">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <InquiryListItemSkeleton key={i} />
                    ))}
                </ul>
            </div>
        </>
    );
};

export default Loading;
