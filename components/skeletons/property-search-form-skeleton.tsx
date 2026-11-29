import { Skeleton } from "@/components/ui/skeleton";

const PropertySearchFormSkeleton = () => {
    return (
        <div className="rounded-2xl border bg-background/95 p-3 shadow-card">
            {/* Listing type toggle */}
            <Skeleton className="h-9 w-36" />

            {/* Search filters */}
            <div className="mt-2 flex flex-wrap gap-3">
                <Skeleton className="h-17 w-full rounded-xl lg:flex-1" />

                <Skeleton className="h-17 w-full rounded-xl sm:w-[calc(50%-0.375rem)] lg:flex-1" />

                <Skeleton className="h-17 w-full rounded-xl sm:w-[calc(50%-0.375rem)] lg:flex-1" />

                {/* Submit button */}
                <Skeleton className="h-12 w-full rounded-md lg:h-14 lg:w-28" />
            </div>
        </div>
    );
};

export default PropertySearchFormSkeleton;
