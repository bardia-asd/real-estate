import { AppointmentsEmptyState } from "@/components/empty-states/user-dashboard/appointments-empty-state";
import SectionHeader from "@/components/section-header";
import AppointmentItem from "@/components/user-dashboard/appointment/appointment-item";
import AppointmentToolbar from "@/components/user-dashboard/appointment/appointment-toolbar";
import { getMyAppointments } from "@/services/appointment";
import { AppointmentStatus } from "@/types/appointment";

type Props = {
    searchParams: Promise<{ status?: AppointmentStatus }>;
};

const AppointmentsPage = async ({ searchParams }: Props) => {
    const { status } = await searchParams;

    const appointments = await getMyAppointments(status);

    return (
        <>
            <SectionHeader
                eyebrowLine={false}
                as="h1"
                eyebrow="بازدیدها"
                title="قرارهای بازدید من"
                description="زمان بازدیدها را ببینید، تغییر دهید یا لغو کنید و با مشاور در تماس باشید."
            />

            <div className="space-y-10 mt-8">
                <AppointmentToolbar />

                {appointments.length === 0 ? (
                    <AppointmentsEmptyState />
                ) : (
                    <ul className="bg-card shadow-card rounded-2xl border divide-y">
                        {appointments.map((appointment) => (
                            <AppointmentItem
                                key={appointment.id}
                                appointment={appointment}
                            />
                        ))}
                    </ul>
                )}
            </div>
        </>
    );
};

export default AppointmentsPage;
