import { Skeleton } from "@/components/ui/skeleton";

const HeaderUserSkeleton = () => (
    <>
        {/* desktop: matches the user menu trigger / signin button */}
        <Skeleton className="hidden h-10 w-36 rounded-full md:block" />

        {/* mobile: matches the menu toggle */}
        <Skeleton className="size-10 rounded-full md:hidden" />
    </>
);

export default HeaderUserSkeleton;
