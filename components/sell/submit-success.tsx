"use client";

import { CircleCheck, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSellData } from "@/context/sell-data-context";
import { SellValues } from "@/lib/validation/sell";
import Link from "next/link";

const SubmitSuccess = ({ values }: { values: SellValues }) => {
    const { neighborhoods } = useSellData();
    const neighborhood = neighborhoods.find(
        (n) => String(n.id) === values.neighborhoodId,
    );

    return (
        <div
            dir="rtl"
            className="mx-auto max-w-2xl rounded-3xl border bg-white p-6 text-center sm:p-11">
            <div className="mx-auto grid size-16 place-items-center rounded-full bg-slate-100">
                <CircleCheck className="size-8 text-primary" />
            </div>

            <h1 className="mt-6 text-2xl font-bold text-primary">
                آگهی شما با موفقیت ثبت شد
            </h1>
            <p className="mt-3 text-sm text-slate-500">
                این نسخه نمایشی است و آگهی ذخیره نمی‌شود.
            </p>

            <div className="mt-6 rounded-2xl border bg-stone-50 p-4 text-right">
                <div className="flex items-start justify-between gap-3">
                    <h2 className="min-w-0 wrap-break-word font-semibold text-primary">
                        {values.title}
                    </h2>
                    <span className="shrink-0 rounded-full bg-orange-50 px-3 py-1 text-xs text-accent">
                        پیش‌نمایش
                    </span>
                </div>

                <p className="mt-3 flex items-center gap-1 text-sm text-slate-500">
                    <MapPin className="size-4 shrink-0 text-accent" />
                    {neighborhood?.name_fa}، تهران
                </p>
                <p className="mt-1 text-sm text-slate-500">{values.address}</p>

                <p className="mt-3 text-xl text-primary">
                    {values.price.toLocaleString("fa-IR")} تومان
                </p>
            </div>

            <Button asChild variant="outline" className="mt-7">
                <Link href="/">بازگشت به خانه</Link>
            </Button>
        </div>
    );
};

export default SubmitSuccess;
