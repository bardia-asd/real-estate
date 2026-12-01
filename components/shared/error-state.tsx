import { Button } from "@/components/ui/button";
import { AlertCircle, RefreshCw } from "lucide-react";

type ErrorStateProps = {
    title?: string;
    description?: string;
    onRetry?: () => void;
};

export const ErrorState = ({
    title = "مشکلی پیش آمده است",
    description = "متأسفانه نتوانستیم این محتوا را بارگذاری کنیم. لطفاً دوباره تلاش کنید.",
    onRetry,
}: ErrorStateProps) => {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <AlertCircle className="mb-4 size-10 text-muted-foreground" />

            <h2 className="text-lg font-semibold">{title}</h2>

            <p className="mt-2 max-w-md text-sm text-muted-foreground">
                {description}
            </p>

            {onRetry && (
                <Button
                    onClick={onRetry}
                    variant="outline"
                    size="lg"
                    className="mt-6 px-3.5 rounded-full">
                    <RefreshCw />
                    تلاش مجدد
                </Button>
            )}
        </div>
    );
};
