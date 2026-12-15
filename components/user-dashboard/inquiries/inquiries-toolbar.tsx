"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useQueryParams } from "@/hooks/use-query-params";

const InquiriesToolbar = () => {
    const { get, set } = useQueryParams();

    const status = get("status") ?? "all";

    const handleChangeStatus = (value: string) => {
        if (!value) return;

        set("status", value === "all" ? undefined : value);
    };

    return (
        <ToggleGroup
            type="single"
            value={status}
            onValueChange={handleChangeStatus}>
            <ToggleGroupItem
                value="all"
                size="lg"
                variant="outline"
                className="rounded-full bg-white">
                همه
            </ToggleGroupItem>

            <ToggleGroupItem
                value="new"
                size="lg"
                variant="outline"
                className="rounded-full bg-white">
                جدید
            </ToggleGroupItem>

            <ToggleGroupItem
                value="contacted"
                size="lg"
                variant="outline"
                className="rounded-full bg-white">
                تماس گرفته شد
            </ToggleGroupItem>

            <ToggleGroupItem
                value="closed"
                size="lg"
                variant="outline"
                className="rounded-full bg-white">
                بسته شده
            </ToggleGroupItem>
        </ToggleGroup>
    );
};

export default InquiriesToolbar;
