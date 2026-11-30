"use client";

import { useRouter } from "next/navigation";
import { House, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

function PropertiesEmptyState() {
    const router = useRouter();

    return (
        <div className="flex flex-col items-center justify-center rounded-xl border bg-card px-6 py-16 text-center">
            <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-muted">
                <House className="size-10 text-muted-foreground" />
            </div>

            <h2 className="text-xl font-semibold">ملکی پیدا نشد</h2>

            <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
                متأسفانه ملکی با مشخصات موردنظر شما پیدا نکردیم. فیلترها یا
                محدوده جستجوی خود را تغییر دهید.
            </p>

            <Button
                variant="outline"
                size="lg"
                className="mt-6 px-3.5 rounded-full"
                onClick={() => router.push("/properties")}>
                <RotateCcw className="size-4" />
                حذف فیلترها
            </Button>
        </div>
    );
}

export default PropertiesEmptyState;
