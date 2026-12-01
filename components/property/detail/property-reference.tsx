"use client";

import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { Check, Copy, Hash } from "lucide-react";

const PropertyReference = ({ refrenceCode }: { refrenceCode: string }) => {
    const { copied, copyToClipboard } = useCopyToClipboard(refrenceCode);

    return (
        <Button
            variant="ghost"
            type="button"
            onClick={copyToClipboard}
            aria-label={`کپی کد آگهی ${refrenceCode}`}
            title="کپی کد آگهی"
            className="">
            <Hash className="size-4 shrink-0" />
            <span>کد آگهی:</span>
            <span dir="ltr" className="font-medium text-foreground">
                {refrenceCode}
            </span>
            {copied ? (
                <Check className="size-3.5 text-green-600" />
            ) : (
                <Copy className="size-3.5" />
            )}
        </Button>
    );
};

export default PropertyReference;
