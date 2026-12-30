import { toPersianNumber } from "@/lib/format";
import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight, Send } from "lucide-react";
import { SELL_STEPS } from "@/constants/sell";

type Props = {
    step: number;
    isFirst: boolean;
    isLast: boolean;
    onBack: () => void;
};

export const SellWizardFooter = ({ step, isFirst, isLast, onBack }: Props) => {
    const NextIcon = isLast ? Send : ChevronLeft;

    return (
        <div className="sticky bottom-4 z-10 flex items-center gap-3 rounded-xl border bg-card p-3 shadow-sm backdrop-blur sm:justify-between">
            <Button
                type="button"
                variant="outline"
                size="lg"
                className="flex-1 sm:flex-none"
                disabled={isFirst}
                onClick={onBack}>
                <ChevronRight className="size-4" />
                قبلی
            </Button>

            <p className="hidden text-sm text-muted-foreground sm:block">
                مرحله {toPersianNumber(step + 1)} از{" "}
                {toPersianNumber(SELL_STEPS.length)}
            </p>

            <Button type="submit" size="lg" className="flex-1 sm:flex-none">
                {isLast ? "انتشار آگهی" : "بعدی"}
                <NextIcon className="size-4" />
            </Button>
        </div>
    );
};

export default SellWizardFooter;
