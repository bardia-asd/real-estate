"use client";

import { Button } from "@/components/ui/button";
import { useShare } from "@/hooks/use-share";
import { Share2 } from "lucide-react";
import { toast } from "sonner";

const SharePropertyButton = ({ title }: { title: string }) => {
    const { share, isSharing } = useShare();

    const handleShare = async () => {
        const result = await share({
            title,
            text: `مشاهده این ملک: ${title}`,
            url: location.href,
        });

        if (result === "copied") toast.success("لینک کپی شد");
        if (result === "error") toast.error("اشتراک‌گذاری انجام نشد");
    };

    return (
        <Button
            variant="outline"
            size="lg"
            className="rounded-full"
            onClick={handleShare}
            disabled={isSharing}>
            <Share2 className="size-4" />
            اشتراک گذاری
        </Button>
    );
};

export default SharePropertyButton;
