import { Skeleton } from "@/components/ui/skeleton";
import { PropertyGridSkeleton } from "../property-card-skeleton";

export const DashboardStatsSkeleton = () => (
    <div className="grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
            <div
                key={i}
                className="flex items-center gap-4 rounded-xl border bg-card p-4">
                <Skeleton className="size-11 shrink-0 rounded-full" />
                <div className="space-y-2">
                    <Skeleton className="h-7 w-10" />
                    <Skeleton className="h-3 w-20" />
                </div>
            </div>
        ))}
    </div>
);

export const SectionTitleSkeleton = () => (
    <div className="flex items-center justify-between">
        <Skeleton className="h-6 w-44" />
        <Skeleton className="h-4 w-16" />
    </div>
);

export const InquiryListItemSkeleton = () => (
    <li className="flex items-start gap-3 p-4">
        <div className="flex min-w-0 flex-1 items-start gap-3">
            <Skeleton className="h-14 w-16 shrink-0 rounded-md" />
            <div className="w-full space-y-2">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3 w-1/3" />
                <Skeleton className="h-3 w-4/5" />
            </div>
        </div>
        <Skeleton className="h-6 w-16 shrink-0 rounded-full" />
    </li>
);

export const LatestInquiriesSkeleton = () => (
    <section>
        <SectionTitleSkeleton />
        <ul className="mt-4 divide-y rounded-2xl border bg-card shadow-card">
            {Array.from({ length: 3 }).map((_, i) => (
                <InquiryListItemSkeleton key={i} />
            ))}
        </ul>
    </section>
);

export const RecentFavoritesSkeleton = () => (
    <section>
        <SectionTitleSkeleton />
        <div className="mt-4">
            <PropertyGridSkeleton />
        </div>
    </section>
);
