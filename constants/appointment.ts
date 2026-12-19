import { AppointmentStatus } from "@/types/appointment";

export const APPOINTMENT_STATUS_BADGE: Record<
    AppointmentStatus,
    { label: string; className: string }
> = {
    pending: {
        label: "در انتظار تایید",
        className: "border-warning/30 bg-warning/15 text-warning-foreground",
    },
    confirmed: {
        label: "تایید شده",
        className: "border-info/20 bg-info/10 text-info",
    },
    completed: {
        label: "انجام شده",
        className: "border-success/20 bg-success/10 text-success",
    },
    cancelled: {
        label: "لغو شده",
        className: "border-border bg-muted text-muted-foreground",
    },
};
