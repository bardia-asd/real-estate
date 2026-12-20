import { Badge } from "@/components/ui/badge";
import { APPOINTMENT_STATUS_BADGE } from "@/constants/appointment";
import { formatDateTime, toPersianNumber } from "@/lib/format";
import { getPropertyImageUrl } from "@/lib/storage";
import { Appointment } from "@/types/appointment";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import AppointmentAgentDialog from "./appointment-agent-dialog";
import AppointmentRescheduleDialog from "./appointment-reschedule-dialog";
import AppointmentCancelDialog from "./appointment-cancel-dialog";
import { CalendarClock, MapPin } from "lucide-react";

const AppointmentItem = ({ appointment }: { appointment: Appointment }) => {
    const { property, scheduled_at, status, agent, id } = appointment;
    const cover =
        property?.property_images.find((img) => img.is_cover) ??
        property?.property_images[0];
    const { label, className } = APPOINTMENT_STATUS_BADGE[status];
    const canModify = status !== "cancelled" && status !== "completed";

    return (
        <li className="p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row">
                {/* image */}
                <Link
                    href={`/properties/${property.slug}`}
                    className="relative block aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-muted sm:aspect-auto sm:h-28 sm:w-36">
                    <Image
                        src={getPropertyImageUrl(cover?.storage_path)}
                        alt={cover?.alt_text ?? property.title}
                        fill
                        sizes="(min-width: 640px) 144px, 100vw"
                        className="object-cover transition-transform duration-300 hover:scale-105"
                    />
                </Link>

                {/* content */}
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                            <h3 className="line-clamp-2 text-sm font-semibold leading-6 text-primary sm:line-clamp-1">
                                <Link
                                    href={`/properties/${property.slug}`}
                                    className="transition-colors hover:text-accent">
                                    {property.title}
                                </Link>
                            </h3>

                            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <MapPin className="size-3.5 shrink-0" />
                                <span className="line-clamp-1">
                                    {property.address}
                                </span>
                            </p>
                        </div>

                        <Badge
                            variant="outline"
                            className={cn("h-6 shrink-0", className)}>
                            {label}
                        </Badge>
                    </div>

                    <div className="mt-auto flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <p className="inline-flex w-fit items-center gap-1.5 rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-foreground/80">
                            <CalendarClock className="size-3.5 text-muted-foreground" />
                            {formatDateTime(scheduled_at)}
                        </p>

                        <p className="text-base font-semibold text-primary sm:text-lg">
                            {toPersianNumber(property.price)}
                            <span className="mr-1 text-xs font-normal text-muted-foreground">
                                تومان
                                {property.listing_type === "rent" &&
                                    " / ماهانه"}
                            </span>
                        </p>
                    </div>
                </div>
            </div>

            {/* actions */}
            <div className="mt-4 flex flex-wrap gap-2 border-t pt-4 sm:justify-end [&>button]:min-w-30 [&>button]:flex-1 sm:[&>button]:flex-none">
                <AppointmentAgentDialog agent={agent} />
                {canModify && (
                    <>
                        <AppointmentRescheduleDialog
                            appointmentId={id}
                            scheduledAt={scheduled_at}
                        />
                        <AppointmentCancelDialog appointmentId={id} />
                    </>
                )}
            </div>
        </li>
    );
};

export default AppointmentItem;
