import Link from "next/link";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const FavoritesEmptyState = () => {
    return (
        <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed px-6 py-12 text-center bg-card">
            <div className="flex size-14 items-center justify-center rounded-full bg-muted">
                <Heart className="size-7 text-muted-foreground" />
            </div>

            <div className="space-y-1">
                <h3 className="text-lg font-semibold">
                    هنوز ملکی ذخیره نکرده‌اید
                </h3>
                <p className="max-w-sm text-sm text-muted-foreground">
                    روی آیکون قلب در کارت هر ملک بزنید تا به لیست
                    علاقه‌مندی‌هایتان اضافه شود و بعداً سریع‌تر به آن دسترسی
                    داشته باشید.
                </p>
            </div>

            <Button asChild size="lg" className="px-3.5 rounded-full">
                <Link href="/properties">مشاهده املاک</Link>
            </Button>
        </div>
    );
};

export default FavoritesEmptyState;
