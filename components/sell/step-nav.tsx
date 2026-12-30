import { toPersianNumber } from "@/lib/format";
import { Card, CardContent } from "../ui/card";
import { Progress } from "../ui/progress";
import { SELL_STEPS } from "@/constants/sell";
import { cn } from "cn";
import { Check } from "lucide-react";

type Props = {
    current: number;
    onSelect: (index: number) => void;
};

const StepNav = ({ current, onSelect }: Props) => {
    const progressPercentage = Math.round((current / SELL_STEPS.length) * 100);

    return (
        <Card>
            <CardContent>
                <nav aria-label="مراحل ثبت آگهی">
                    <ol className="flex">
                        {SELL_STEPS.map(({ label }, index) => {
                            const isCompleted = index < current;
                            const isCurrent = index === current;

                            return (
                                <li key={label} className="flex-1">
                                    <button
                                        type="button"
                                        disabled={index > current}
                                        aria-current={
                                            isCurrent ? "step" : undefined
                                        }
                                        className="flex w-full flex-col items-center gap-2 disabled:pointer-events-none"
                                        onClick={() => onSelect(index)}>
                                        <span className="flex w-full items-center">
                                            <span
                                                aria-hidden
                                                className={cn(
                                                    "h-1 flex-1 bg-muted",
                                                    index <= current &&
                                                        "bg-primary",
                                                )}
                                            />
                                            <span
                                                className={cn(
                                                    "flex size-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold",
                                                    isCompleted &&
                                                        "bg-primary text-primary-foreground border-primary",
                                                    isCurrent &&
                                                        "text-primary border-primary",
                                                )}>
                                                {isCompleted ? (
                                                    <Check
                                                        className="size-4"
                                                        aria-hidden
                                                    />
                                                ) : (
                                                    toPersianNumber(index + 1)
                                                )}
                                            </span>
                                            <span
                                                aria-hidden
                                                className={cn(
                                                    "h-1 flex-1 bg-muted",
                                                    isCompleted && "bg-primary",
                                                )}
                                            />
                                        </span>

                                        <span
                                            className={cn(
                                                "sr-only text-xs text-muted-foreground md:not-sr-only",
                                                (isCurrent || isCompleted) &&
                                                    "font-bold text-primary",
                                            )}>
                                            {label}
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    </ol>
                </nav>

                <div className="space-y-2 border-t pt-3 mt-4">
                    <div className="flex items-center justify-between flex-wrap gap-1">
                        <span className="text-sm text-muted-foreground">
                            پیشرفت تکمیل آگهی
                            <span className="sm:hidden">
                                {" "}
                                (مرحله {toPersianNumber(current + 1)} از{" "}
                                {toPersianNumber(SELL_STEPS.length)})
                            </span>
                        </span>

                        <span className="text-sm font-semibold tabular-nums">
                            {toPersianNumber(progressPercentage)}٪
                        </span>
                    </div>

                    <Progress value={progressPercentage} className="h-2" />
                </div>
            </CardContent>
        </Card>
    );
};

export default StepNav;
