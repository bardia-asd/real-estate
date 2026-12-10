// components/dashboard/inquiry-list-item.tsx
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { INQUIRY_STATUS_BADGE } from "@/constants/inquiries";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/format";
import { Inquiry } from "@/types/inquiries";
import { getPropertyImageUrl } from "@/lib/storage";

export const InquiryListItem = ({ inquiry }: { inquiry: Inquiry }) => {
    const { property, status, name, message, updated_at } = inquiry;
    const { label, className } = INQUIRY_STATUS_BADGE[status];

    const cover =
        property.property_images.find((img) => img.is_cover) ??
        property.property_images[0];

    const titleId = `inquiry-${inquiry.id}-title`;

    return (
        <li
            aria-labelledby={titleId}
            className="relative flex items-start gap-3 p-4">
            <div className="flex min-w-0 flex-1 items-start gap-3">
                {cover ? (
                    <Image
                        src={getPropertyImageUrl(cover.storage_path)}
                        alt={cover.alt_text ?? property.title}
                        width={64}
                        height={56}
                        className="h-14 w-16 shrink-0 rounded-md object-cover"
                    />
                ) : (
                    <div
                        aria-hidden="true"
                        className="h-14 w-16 shrink-0 rounded-md bg-muted"
                    />
                )}

                <div className="min-w-0">
                    <h3 className="line-clamp-1 text-sm font-semibold text-primary">
                        <Link
                            id={titleId}
                            href={`/properties/${property.slug}`}
                            className="transition-colors hover:text-accent after:absolute after:inset-0 focus-visible:outline-none">
                            {property.title}
                        </Link>
                    </h3>

                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {name} · {formatDate(updated_at)}
                    </p>

                    <p className="mt-1.5 line-clamp-1 text-xs text-foreground/70">
                        {message}
                    </p>
                </div>
            </div>

            <Badge variant="outline" className={cn("h-6 shrink-0", className)}>
                {label}
            </Badge>
        </li>
    );
};
