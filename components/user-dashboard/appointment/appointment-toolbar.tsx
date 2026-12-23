"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useQueryParams } from "@/hooks/use-query-params";

const AppointmentToolbar = () => {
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
            onValueChange={handleChangeStatus} className="flex-wrap">
            <ToggleGroupItem
                value="all"
                size="lg"
                variant="outline"
                className="rounded-full bg-white">
                همه
            </ToggleGroupItem>

            <ToggleGroupItem
                value="pending"
                size="lg"
                variant="outline"
                className="rounded-full bg-white">
                در انتظار تایید
            </ToggleGroupItem>

            <ToggleGroupItem
                value="confirmed"
                size="lg"
                variant="outline"
                className="rounded-full bg-white">
                تایید شده
            </ToggleGroupItem>

            <ToggleGroupItem
                value="completed"
                size="lg"
                variant="outline"
                className="rounded-full bg-white">
                انجام شده
            </ToggleGroupItem>

            <ToggleGroupItem
                value="cancelled"
                size="lg"
                variant="outline"
                className="rounded-full bg-white">
                لغو شده
            </ToggleGroupItem>
        </ToggleGroup>
    );
};

export default AppointmentToolbar;
