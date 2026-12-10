import { InquiryStatus } from "@/types/inquiries";

export const INQUIRY_STATUS_BADGE: Record<
    InquiryStatus,
    { label: string; className: string }
> = {
    new: {
        label: "جدید",
        className: "border-info/20 bg-info/10 text-info",
    },
    contacted: {
        label: "تماس گرفته شد",
        className: "border-warning/30 bg-warning/15 text-warning-foreground",
    },
    closed: {
        label: "بسته شده",
        className: "border-border bg-muted text-muted-foreground",
    },
};

export const INQUIRY_STATUS_OPTIONS = (
    Object.entries(INQUIRY_STATUS_BADGE) as [
        InquiryStatus,
        (typeof INQUIRY_STATUS_BADGE)[InquiryStatus],
    ][]
).map(([value, { label }]) => ({ value, label }));
