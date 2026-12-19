import Link from "next/link";
import { CalendarX2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const AppointmentsEmptyState = () => (
    <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed px-6 py-12 text-center bg-card">
        <div
            aria-hidden="true"
            className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
            <CalendarX2 className="size-6" />
        </div>

        <div className="space-y-1">
            <h3 className="text-sm font-semibold text-primary">
                هنوز بازدیدی ثبت نشده
            </h3>
            <p className="max-w-xs text-xs leading-6 text-muted-foreground">
                وقتی برای یک ملک درخواست بازدید ثبت کنید، وضعیت آن را اینجا
                می‌بینید.
            </p>
        </div>

        <Button asChild size="lg" className="px-3.5 rounded-full">
            <Link href="/properties">مشاهده املاک</Link>
        </Button>
    </div>
);
