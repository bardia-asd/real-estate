import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

export const useAuthRedirect = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();

    const redirectToSignin = () => {
        const query = searchParams.toString();
        const current = query ? `${pathname}?${query}` : pathname;

        toast.info("برای انجام این عملیات، ابتدا وارد حساب کاربری خود شوید.");

        router.push(`/signin?next=${encodeURIComponent(current)}`);
    };

    const getSafeNext = () => {
        const next = searchParams.get("next");

        if (next && next.startsWith("/")) return next;

        return "/";
    };

    const redirectAfterSignin = () => {
        router.replace(getSafeNext());
    };

    return { redirectToSignin, redirectAfterSignin };
};
