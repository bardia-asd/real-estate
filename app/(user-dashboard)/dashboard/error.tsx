"use client";

import { startTransition, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ErrorState } from "@/components/shared/error-state";

type Props = {
    error: Error & { digest?: string };
    reset: () => void;
};

export default function DashboardError({ error, reset }: Props) {
    const router = useRouter();

    useEffect(() => {
        console.error(error);
    }, [error]);

    const handleRetry = () => {
        startTransition(() => {
            router.refresh(); // fetch server data again
            reset(); // clear the error and re-render
        });
    };

    return <ErrorState onRetry={handleRetry} />;
}
