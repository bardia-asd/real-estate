"use client";

import { useState } from "react";

export const useCopyToClipboard = (text: string, delay = 2000) => {
    const [copied, setCopied] = useState(false);

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, delay);
        } catch (error) {
            console.error("[PropertyReference] Copy failed:", error);
        }
    };

    return { copied, copyToClipboard };
};
