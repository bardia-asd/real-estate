import { Skeleton } from "@/components/ui/skeleton";

const SettingsLoading = () => {
    return (
        <>
            {/* Section Header */}
            <div className="space-y-3">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-8 w-32" />
                <Skeleton className="h-4 w-72 max-w-full" />
            </div>

            <div className="mt-8 space-y-10">
                {/* Profile Information Card */}
                <div className="rounded-xl border">
                    <div className="space-y-2 border-b p-6">
                        <Skeleton className="h-6 w-36" />
                        <Skeleton className="h-4 w-64 max-w-full" />
                    </div>

                    <div className="space-y-5 p-6">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-12" />
                                <Skeleton className="h-12 w-full" />
                            </div>

                            <div className="space-y-2">
                                <Skeleton className="h-4 w-20" />
                                <Skeleton className="h-10 w-full" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Skeleton className="h-4 w-12" />
                            <Skeleton className="h-12 w-full" />
                        </div>

                        <div className="flex justify-end pt-2">
                            <Skeleton className="h-12 w-36" />
                        </div>
                    </div>
                </div>

                {/* Change Password Card */}
                <div className="rounded-xl border">
                    <div className="space-y-2 border-b p-6">
                        <Skeleton className="h-6 w-36" />
                        <Skeleton className="h-4 w-64 max-w-full" />
                    </div>

                    <div className="space-y-5 p-6">
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-28" />
                            <Skeleton className="h-12 w-full" />
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-28" />
                                <Skeleton className="h-12 w-full" />
                            </div>

                            <div className="space-y-2">
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="h-12 w-full" />
                            </div>
                        </div>

                        <div className="flex justify-end pt-2">
                            <Skeleton className="h-12 w-36" />
                        </div>
                    </div>
                </div>

                {/* Delete Account Card */}
                <div className="overflow-hidden rounded-xl border border-destructive/60">
                    <div className="space-y-3 p-6">
                        <div className="flex items-center gap-2">
                            <Skeleton className="size-9 rounded-lg" />
                            <Skeleton className="h-6 w-28" />
                        </div>

                        <Skeleton className="h-4 w-full max-w-lg" />
                        <Skeleton className="h-4 w-3/4 max-w-md" />
                    </div>

                    <div className="flex justify-start border-t border-destructive/20 p-6 pt-4">
                        <Skeleton className="h-12 w-32" />
                    </div>
                </div>
            </div>
        </>
    );
};

export default SettingsLoading;
