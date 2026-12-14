import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { USER_MENU_LINKS } from "@/constants/navigation";

export const SidebarSkeleton = () => (
    <aside
        aria-hidden="true"
        className="bg-card border rounded-2xl p-2 space-y-1.5 lg:sticky lg:top-24 lg:self-start">
        {/* SidebarUser */}
        <div className="flex items-center gap-3 p-1.5">
            <Skeleton className="size-8 shrink-0 rounded-full" />
            <div className="min-w-0 flex-1 space-y-1.5">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-3 w-32" />
            </div>
        </div>

        <Separator />

        {/* SidebarNav */}
        <div className="space-y-0.5">
            {USER_MENU_LINKS.map(({ href }) => (
                <Skeleton key={href} className="h-10 w-full rounded-md" />
            ))}
        </div>

        <Separator />

        {/* LogoutDialog trigger */}
        <Skeleton className="h-10 w-full rounded-md" />
    </aside>
);
