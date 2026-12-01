"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/shared/error-state";
import Shell from "@/components/ui/shell";

type ErrorProps = {
    error: Error & { digest?: string };
    reset: () => void;
};

const HomeError = ({ error, reset }: ErrorProps) => {
    useEffect(() => {
        console.error("Home page error:", error);
    }, [error]);

    return (
        <Shell>
            <ErrorState
                title="بارگذاری صفحه با مشکل مواجه شد"
                description="متأسفانه بارگذاری صفحه اصلی با مشکل مواجه شد. لطفاً دوباره تلاش کنید."
                onRetry={reset}
            />
        </Shell>
    );
};

export default HomeError;
