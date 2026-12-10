import Link from "next/link";
import { MessageSquareText } from "lucide-react";

import { Button } from "@/components/ui/button";

export const InquiriesEmptyState = () => (
    <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed px-6 py-12 text-center bg-card">
        <div
            aria-hidden="true"
            className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
            <MessageSquareText className="size-6" />
        </div>

        <div className="space-y-1">
            <h3 className="text-sm font-semibold text-primary">
                هنوز درخواستی ثبت نشده
            </h3>
            <p className="max-w-xs text-xs leading-6 text-muted-foreground">
                وقتی برای یک ملک درخواست مشاوره ثبت کنید، وضعیت آن را اینجا
                می‌بینید.
            </p>
        </div>

        <Button asChild size="lg" className="px-3.5 rounded-full">
            <Link href="/properties">مشاهده املاک</Link>
        </Button>
    </div>
);
