// app/properties/[slug]/loading.tsx
import { PropertyGridSkeleton } from "@/components/skeletons/property-card-skeleton";
import { Card } from "@/components/ui/card";
import Shell from "@/components/ui/shell";
import { Skeleton } from "@/components/ui/skeleton";

const Loading = () => {
    return (
        <Shell className="pb-24 pt-6 lg:pb-16 lg:pt-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-12" />
                <Skeleton className="h-4 w-12" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-40" />
            </div>

            {/* Header */}
            <div className="mt-5 flex flex-col gap-6 border-b pb-7 lg:flex-row lg:items-end lg:justify-between">
                <div className="space-y-3">
                    <div className="flex items-center gap-2.5">
                        <Skeleton className="h-6 w-14 rounded-md" />
                        <Skeleton className="h-6 w-20 rounded-md" />
                        <Skeleton className="h-6 w-24 rounded-md" />
                    </div>
                    <Skeleton className="h-9 w-72 sm:w-96" />
                    <Skeleton className="h-4 w-56" />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-5 lg:flex-col lg:items-end lg:gap-4">
                    <Skeleton className="h-8 w-44" />
                    <div className="flex items-center gap-2">
                        <Skeleton className="size-10 rounded-full" />
                        <Skeleton className="size-10 rounded-full" />
                    </div>
                </div>
            </div>

            {/* Gallery (replace with real aspect ratio / heights) */}
            <div className="mt-6 grid gap-2 lg:h-115 lg:grid-cols-[1.85fr_1fr]">
                <Skeleton className="aspect-16/10 rounded-2xl lg:aspect-auto" />

                <div className="grid grid-cols-4 gap-2 lg:grid-cols-2 lg:grid-rows-2">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <Skeleton
                            key={i}
                            className="aspect-square rounded-xl lg:aspect-auto"
                        />
                    ))}
                </div>
            </div>

            {/* Body */}
            <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
                <div className="min-w-0">
                    {/* Overview */}
                    <Card className="grid gap-0 grid-cols-2 divide-y divide-x divide-border sm:grid-cols-4 sm:divide-y-0 p-0">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div key={i} className="p-4">
                                <Skeleton className="size-4 rounded-sm" />
                                <Skeleton className="mt-2.5 h-4 w-14" />
                                <Skeleton className="mt-1 h-6 w-20" />
                            </div>
                        ))}
                    </Card>

                    {/* Description */}
                    <section className="mt-9 border-t pt-8">
                        <h2 className="text-xl font-bold text-primary">
                            توضیحات ملک
                        </h2>

                        {/* 4 lines x leading-7 (28px), same as line-clamp-4 */}
                        <div className="mt-3.5">
                            {[100, 100, 100, 70].map((w, i) => (
                                <div key={i} className="flex h-7 items-center">
                                    <Skeleton
                                        className="h-4"
                                        style={{ width: `${w}%` }}
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 flex h-9 items-center">
                            <Skeleton className="h-4 w-24" />
                        </div>
                    </section>

                    {/* Features */}
                    <section className="mt-9 border-t pt-8">
                        <h2 className="text-xl font-bold text-primary">
                            ویژگی‌ها و امکانات ملک
                        </h2>

                        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <li key={i}>
                                    <Skeleton className="h-11.5 rounded-xl" />
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Neighborhood / map */}
                    <section className="mt-9 border-t pt-8">
                        <h2 className="text-xl font-bold text-primary">
                            محله را بشناسید
                        </h2>

                        <Skeleton className="mt-2.5 h-5 w-64" />

                        {/* match PropertyMap's real height */}
                        <Skeleton className="mt-4 h-72 w-full rounded-xl" />

                        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                            {Array.from({ length: 4 }).map((_, i) => (
                                // two text lines (20 + 16) + py-3 + border = 62px
                                <li key={i}>
                                    <Skeleton className="h-15.5 rounded-xl" />
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Details table */}
                    <section className="mt-9 border-t pt-8">
                        <h2 className="text-xl font-bold text-primary">
                            مشخصات ملک
                        </h2>

                        <Card className="mt-4 grid gap-0 sm:grid-cols-2 divide-y divide-x divide-border lg:grid-cols-3 p-0 bg-muted">
                            {Array.from({ length: 9 }).map((_, i) => (
                                <div key={i} className="px-4 py-3.5 bg-card">
                                    <Skeleton className="mt-2.5 h-4 w-16" />
                                    <Skeleton className="mt-1 h-6 w-24" />
                                </div>
                            ))}
                        </Card>
                    </section>
                </div>

                {/* Sidebar */}
                <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
                    <Skeleton className="h-140 rounded-xl" /> {/* AgentList */}
                    <Skeleton className="h-140 rounded-xl" />{" "}
                    {/* Viewing form */}
                </aside>
            </div>

            <section className="mt-14 border-t pt-10">
                <div>
                    <span className="text-sm font-semibold text-muted-foreground">
                        گزینه‌های بیشتری برای پیدا کردن خانه ایده‌آل خود بررسی
                        کنید.
                    </span>
                    <h2 className="mt-2 text-xl font-bold text-primary">
                        املاک مشابه
                    </h2>
                </div>
                <PropertyGridSkeleton columns={4} className="mt-6" />
            </section>
        </Shell>
    );
};

export default Loading;
