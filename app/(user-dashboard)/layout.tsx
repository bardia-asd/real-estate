import Header from "@/components/layout/header/header";
import { SidebarSkeleton } from "@/components/skeletons/user-dashboard/sidebar-skeleton";
import Shell from "@/components/ui/shell";
import Sidebar from "@/components/user-dashboard/sidebar/sidebar";
import { Suspense } from "react";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <Header />

            <main>
                <Shell className="grid grid-cols-1 lg:grid-cols-[16rem_1fr] gap-8 py-6 lg:py-12">
                    <Suspense fallback={<SidebarSkeleton />}>
                        <Sidebar />
                    </Suspense>

                    <div className="min-w-0">{children}</div>
                </Shell>
            </main>
        </>
    );
}
