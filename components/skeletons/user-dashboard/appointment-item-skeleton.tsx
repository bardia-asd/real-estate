import { Skeleton } from "@/components/ui/skeleton";

export const AppointmentItemSkeleton = () => (
    <li className="p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            {/* Image */}
            <Skeleton className="h-44 w-full shrink-0 rounded-md sm:h-24 sm:w-28" />

            <div className="min-w-0 flex-1 space-y-2">
                {/* Title + badge */}
                <div className="flex items-start justify-between gap-3">
                    <Skeleton className="h-5 w-2/3" />
                    <Skeleton className="h-6 w-20 shrink-0 rounded-full" />
                </div>

                {/* Address */}
                <Skeleton className="h-4 w-1/2" />

                {/* Date + price */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <Skeleton className="h-5 w-48" />
                    <Skeleton className="h-6 w-36" />
                </div>
            </div>
        </div>
    </li>
);

export const AppointmentsSkeleton = ({ count = 3 }: { count?: number }) => (
    <ul className="divide-y rounded-xl border bg-card">
        {Array.from({ length: count }, (_, i) => (
            <AppointmentItemSkeleton key={i} />
        ))}
    </ul>
);
