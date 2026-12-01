"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type GlobalErrorProps = {
    error: Error & { digest?: string };
    reset: () => void;
};

const GlobalError = ({ error, reset }: GlobalErrorProps) => {
    useEffect(() => {
        console.error("[GlobalError]", error);
    }, [error]);

    return (
        <html lang="fa" dir="rtl">
            <body>
                <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
                    <h1 className="text-2xl font-bold">
                        خطای غیرمنتظره‌ای رخ داده است
                    </h1>

                    <p className="mt-4 max-w-md text-muted-foreground">
                        مشکلی در برنامه به وجود آمده است. لطفاً دوباره تلاش کنید
                        یا به صفحه اصلی بازگردید.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <Button onClick={reset}>تلاش مجدد</Button>

                        <Button variant="outline" asChild>
                            <Link href="/">بازگشت به صفحه اصلی</Link>
                        </Button>
                    </div>
                </main>
            </body>
        </html>
    );
};

export default GlobalError;
