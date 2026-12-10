"use client";
import { cn } from "cn";
import { Button } from "../ui/button";
import { Heart } from "lucide-react";
import { useOptimistic, useTransition } from "react";
import { setFavorite } from "@/lib/actions/favorites";
import { useAuthRedirect } from "@/hooks/use-auth-redirect";
import { toast } from "sonner";

type Props = {
    title: string;
    propertyId: string;
    isFavorite: boolean;
    size?: "icon" | "icon-lg";
    variant?: "secondary" | "outline";
    className?: string;
};

const FavoriteButton = ({
    title,
    propertyId,
    isFavorite,
    size = "icon",
    variant = "secondary",
    className,
}: Props) => {
    const [isPending, startTransition] = useTransition();
    const [optimisticFavorite, setOptimisticFavorite] =
        useOptimistic(isFavorite);
    const { redirectToSignin } = useAuthRedirect();

    const handleFavorite = () => {
        if (isPending) return;

        const next = !optimisticFavorite;

        startTransition(async () => {
            setOptimisticFavorite(next);

            const res = await setFavorite(propertyId, next);

            if (res.error === "unauthenticated") {
                redirectToSignin();
                return;
            }

            if (res.error) {
                toast.error(res.error);
                return;
            }
        });
    };

    return (
        <Button
            size={size}
            variant={variant}
            aria-pressed={optimisticFavorite}
            aria-label={
                optimisticFavorite
                    ? `حذف ${title} از علاقه‌مندی‌ها`
                    : `افزودن ${title} به علاقه‌مندی‌ها`
            }
            onClick={handleFavorite}
            className={className}>
            <Heart
                aria-hidden="true"
                className={cn(
                    "size-4",
                    isFavorite && "fill-current text-destructive",
                )}
            />
        </Button>
    );
};

export default FavoriteButton;
