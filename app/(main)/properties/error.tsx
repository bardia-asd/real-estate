"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/shared/error-state";
import Shell from "@/components/ui/shell";

type ErrorProps = {
    error: Error & { digest?: string };
    reset: () => void;
};

const PropertiesError = ({ error, reset }: ErrorProps) => {
    useEffect(() => {
        console.error("Properties page error:", error);
    }, [error]);

    return (
        <Shell>
            <ErrorState
                title="بارگذاری آگهی‌ها با مشکل مواجه شد"
                description="در حال حاضر امکان دریافت آگهی‌های ملک وجود ندارد. لطفاً دوباره تلاش کنید."
                onRetry={reset}
            />
        </Shell>
    );
};

export default PropertiesError;
