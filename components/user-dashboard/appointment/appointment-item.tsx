import { Badge } from "@/components/ui/badge";
import { APPOINTMENT_STATUS_BADGE } from "@/constants/appointment";
import { formatDateTime, toPersianNumber } from "@/lib/format";
import { getPropertyImageUrl } from "@/lib/storage";
import { Appointment } from "@/types/appointment";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";

const AppointmentItem = ({ appointment }: { appointment: Appointment }) => {
    const { property, scheduled_at, status } = appointment;
    const cover =
        property?.property_images.find((img) => img.is_cover) ??
        property?.property_images[0];
    const { label, className } = APPOINTMENT_STATUS_BADGE[status];

    return (
        <li className="p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <Link href={`/properties/${property.slug}`}>
                    <Image
                        src={getPropertyImageUrl(cover?.storage_path)}
                        alt={cover.alt_text ?? property.title}
                        width={104}
                        height={92}
                        className="size-auto shrink-0 object-cover rounded-md"
                    />
                </Link>

                <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                        <h3 className="line-clamp-1 text-sm font-semibold text-primary">
                            <Link
                                href={`/properties/${property.slug}`}
                                className="transition-colors hover:text-accent">
                                {property.title}
                            </Link>
                        </h3>

                        <Badge
                            variant="outline"
                            className={cn("h-6 shrink-0", className)}>
                            {label}
                        </Badge>
                    </div>

                    <p className="line-clamp-1 text-xs text-muted-foreground">
                        {property.address}
                    </p>

                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <p className="text-sm font-semibold text-muted-foreground">
                            {formatDateTime(scheduled_at)}
                        </p>

                        <p className="text-lg font-medium text-primary">
                            {toPersianNumber(property.price)} تومان
                            {property.listing_type === "rent" && (
                                <span className="text-xs text-muted-foreground">
                                    {" "}
                                    / ماهانه
                                </span>
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </li>
    );
};

export default AppointmentItem;
