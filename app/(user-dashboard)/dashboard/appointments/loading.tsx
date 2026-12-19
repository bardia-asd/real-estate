import SectionHeader from "@/components/section-header";
import { AppointmentsSkeleton } from "@/components/skeletons/user-dashboard/appointment-item-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

const AppointmentsLoading = () => (
    <>
        <SectionHeader
            eyebrowLine={false}
            as="h1"
            eyebrow="بازدیدها"
            title="قرارهای بازدید من"
            description="زمان بازدیدها را ببینید، تغییر دهید یا لغو کنید و با مشاور در تماس باشید."
        />

        <div className="space-y-10 mt-8">
            {/* Toolbar (filter pills) */}
            <div className="flex flex-wrap gap-2">
                {Array.from({ length: 5 }, (_, i) => (
                    <Skeleton key={i} className="h-11 w-24 rounded-full" />
                ))}
            </div>

            <AppointmentsSkeleton />
        </div>
    </>
);

export default AppointmentsLoading;
