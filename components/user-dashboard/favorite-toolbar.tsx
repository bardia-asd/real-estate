"use client";

import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";
import { LayoutGrid, List } from "lucide-react";
import { useQueryParams } from "@/hooks/use-query-params";
import { DEFAULT_VIEW } from "../property/property-toolbar";

const FavoriteToolbar = ({ count }: { count: number }) => {
    const { get, set } = useQueryParams();

    const view = get("view") === "list" ? "list" : DEFAULT_VIEW;

    const handleViewChange = (value: string) => {
        if (!value) return;

        set("view", value === DEFAULT_VIEW ? undefined : value, {
            history: "replace",
            resetPage: false,
        });
    };

    return (
        <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-baseline gap-2" dir="rtl">
                <h1 className="text-lg font-medium">علاقه‌مندی‌ها</h1>
                <span className="text-sm text-muted-foreground">
                    {count.toLocaleString("fa-IR")} ملک
                </span>
            </div>

            <div className="flex items-center gap-2">
                <ToggleGroup
                    type="single"
                    aria-label="نحوه نمایش"
                    value={view}
                    onValueChange={handleViewChange}
                    className="bg-white">
                    <ToggleGroupItem
                        value="grid"
                        size="lg"
                        aria-label="نمایش شبکه‌ای">
                        <LayoutGrid aria-hidden="true" />
                    </ToggleGroupItem>

                    <ToggleGroupItem
                        value="list"
                        size="lg"
                        aria-label="نمایش لیستی">
                        <List aria-hidden="true" />
                    </ToggleGroupItem>
                </ToggleGroup>
            </div>
        </div>
    );
};

export default FavoriteToolbar;
