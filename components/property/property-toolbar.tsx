"use client";

import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";
import { LayoutGrid, List } from "lucide-react";
import { Field, FieldLabel } from "../ui/field";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";
import { PROPERTY_SORT_OPTIONS } from "@/constants/properties";
import { Amenity } from "@/types/properties";
import PropertyFiltersDrawer from "./property-filters/property-filters-drawer";
import { useQueryParams } from "@/hooks/use-query-params";

const DEFAULT_SORT = "newest";
const DEFAULT_VIEW = "grid";

const PropertyToolbar = ({ amenities }: { amenities: Amenity[] }) => {
    const { get, set } = useQueryParams();

    // Read the sort parameter and fall back to the default if it's invalid
    const sortParam = get("sort");
    const sort = PROPERTY_SORT_OPTIONS.some((opt) => opt.value === sortParam)
        ? sortParam!
        : DEFAULT_SORT;

    // Read the view parameter and fall back to the default view
    const view = get("view") === "list" ? "list" : DEFAULT_VIEW;

    // Update sorting without adding a new browser history entry
    const handleSortChange = (value: string) => {
        set("sort", value === DEFAULT_SORT ? undefined : value, {
            history: "replace",
        });
    };

    // Update the view mode without resetting pagination
    const handleViewChange = (value: string) => {
        if (!value) return;

        set("view", value === DEFAULT_VIEW ? undefined : value, {
            history: "replace",
            resetPage: false,
        });
    };

    return (
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b">
            {/* Property filters */}
            <div className="flex items-center gap-3">
                <PropertyFiltersDrawer amenities={amenities} />
            </div>

            {/* Sorting and view controls */}
            <div className="flex items-center gap-3">
                <Field orientation="horizontal" className="w-fit">
                    <FieldLabel
                        htmlFor="property-sort"
                        className="sr-only sm:not-sr-only text-muted-foreground font-normal text-xs">
                        مرتب‌سازی بر اساس
                    </FieldLabel>

                    <Select
                        dir="rtl"
                        value={sort}
                        onValueChange={handleSortChange}>
                        <SelectTrigger
                            id="property-sort"
                            className="data-[size=default]:h-9 rounded-full px-3.5 bg-white">
                            <SelectValue />
                        </SelectTrigger>

                        <SelectContent>
                            {PROPERTY_SORT_OPTIONS.map((opt) => (
                                <SelectItem key={opt.value} value={opt.value}>
                                    {opt.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </Field>

                {/* Switch between grid and list layouts */}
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

export default PropertyToolbar;
