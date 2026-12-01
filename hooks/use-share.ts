"use client";

import { useState } from "react";

type ShareOptions = {
    title?: string;
    text?: string;
    url: string;
};

export const useShare = () => {
    const [isSharing, setIsSharing] = useState(false);

    const share = async ({ title, text, url }: ShareOptions) => {
        setIsSharing(true);

        try {
            if (navigator.share) {
                try {
                    await navigator.share({ title, text, url });
                    return "shared" as const;
                } catch (error) {
                    if (error instanceof Error && error.name === "AbortError") {
                        return "cancelled" as const;
                    }
                }
            }

            await navigator.clipboard.writeText(url);
            return "copied" as const;
        } catch (error) {
            console.error("[useShare]", error);
            return "error" as const;
        } finally {
            setIsSharing(false);
        }
    };

    return { share, isSharing };
};
