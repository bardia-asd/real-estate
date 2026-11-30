"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { BATHROOM_OPTIONS, BEDROOM_OPTIONS } from "@/constants/properties";
import { useQueryParams } from "@/hooks/use-query-params";
import { sanitizeNumeric } from "@/lib/digits";
import { toPersianNumber } from "@/lib/format";
import { Amenity } from "@/types/properties";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type PropertyFiltersProps = {
    amenities: Amenity[];
    onApply?: () => void;
};

// Default values used when no corresponding URL filters exist
const DEFAULT_FILTERS = {
    minPrice: "19000000",
    maxPrice: "99190000000",
    beds: "",
    baths: "",
    minArea: "",
    maxArea: "",
    amenities: [],
};

const PropertyFilters = ({ amenities, onApply }: PropertyFiltersProps) => {
    const { setMany } = useQueryParams();
    const searchParams = useSearchParams();

    // Read the current filter values from the URL
    const readFilters = () => ({
        minPrice: searchParams.get("minPrice") ?? "19000000",
        maxPrice: searchParams.get("maxPrice") ?? "99190000000",
        beds: searchParams.get("beds") ?? "",
        baths: searchParams.get("baths") ?? "",
        minArea: searchParams.get("minArea") ?? "",
        maxArea: searchParams.get("maxArea") ?? "",
        amenities: searchParams.getAll("amenities"),
    });

    // Keep filter selections in local state until the user applies them
    const [filters, setFilters] = useState(readFilters);

    // Sync local filter state whenever the URL query parameters change
    useEffect(() => {
        setFilters({
            minPrice: searchParams.get("minPrice") ?? "19000000",
            maxPrice: searchParams.get("maxPrice") ?? "99190000000",
            beds: searchParams.get("beds") ?? "",
            baths: searchParams.get("baths") ?? "",
            minArea: searchParams.get("minArea") ?? "",
            maxArea: searchParams.get("maxArea") ?? "",
            amenities: searchParams.getAll("amenities"),
        });
    }, [searchParams]);

    // Apply selected filters to the URL and notify the parent component
    const handleApplyFilters = () => {
        setMany(filters);
        onApply?.();
    };

    // Restore default values and remove all query parameters
    const handleReset = () => {
        setFilters(DEFAULT_FILTERS);
        setMany({}, { path: "/properties", reset: true });
        onApply?.();
    };

    return (
        <div className="flex min-h-0 flex-1 flex-col lg:max-h-[calc(100dvh-12rem)]">
            <FieldGroup className="flex-1 overflow-y-auto divide-y divide-border *:py-4 *:px-5">
                {/* Price range filters */}
                <FieldSet>
                    <FieldLegend>محدوده قیمت</FieldLegend>

                    <FieldGroup className="grid grid-cols-2 gap-2">
                        <Field>
                            <FieldLabel
                                htmlFor="min-price"
                                className="text-xs text-muted-foreground">
                                حداقل قیمت
                            </FieldLabel>
                            <Input
                                id="min-price"
                                name="minPrice"
                                type="text"
                                inputMode="decimal"
                                className="h-9"
                                value={toPersianNumber(filters.minPrice)}
                                onChange={(e) =>
                                    setFilters((prev) => ({
                                        ...prev,
                                        minPrice: sanitizeNumeric(
                                            e.target.value,
                                        ),
                                    }))
                                }
                            />
                        </Field>

                        <Field>
                            <FieldLabel
                                htmlFor="max-price"
                                className="text-xs text-muted-foreground">
                                حداکثر قیمت
                            </FieldLabel>
                            <Input
                                id="max-price"
                                name="maxPrice"
                                type="text"
                                inputMode="decimal"
                                className="h-9"
                                value={toPersianNumber(filters.maxPrice)}
                                onChange={(e) =>
                                    setFilters((prev) => ({
                                        ...prev,
                                        maxPrice: sanitizeNumeric(
                                            e.target.value,
                                        ),
                                    }))
                                }
                            />
                        </Field>
                    </FieldGroup>

                    {/* Allow users to adjust minimum and maximum prices together */}
                    <Slider
                        min={19000000}
                        max={99190000000}
                        step={1000000}
                        value={[
                            Number(filters.minPrice) || 19000000,
                            Number(filters.maxPrice) || 99190000000,
                        ]}
                        onValueChange={([min, max]) =>
                            setFilters((prev) => ({
                                ...prev,
                                minPrice: min.toString(),
                                maxPrice: max.toString(),
                            }))
                        }
                    />
                </FieldSet>

                {/* Bedroom count filter */}
                <FieldSet>
                    <FieldLegend>تعداد اتاق خواب</FieldLegend>

                    <ToggleGroup
                        type="single"
                        value={filters.beds}
                        onValueChange={(value) =>
                            setFilters((prev) => ({ ...prev, beds: value }))
                        }>
                        {BEDROOM_OPTIONS.map((opt) => (
                            <ToggleGroupItem
                                key={opt.value}
                                value={opt.value}
                                variant="outline">
                                {opt.label}
                            </ToggleGroupItem>
                        ))}
                    </ToggleGroup>
                </FieldSet>

                {/* Bathroom count filter */}
                <FieldSet>
                    <FieldLegend>تعداد سرویس بهداشتی</FieldLegend>

                    <ToggleGroup
                        type="single"
                        value={filters.baths}
                        onValueChange={(value) =>
                            setFilters((prev) => ({ ...prev, baths: value }))
                        }>
                        {BATHROOM_OPTIONS.map((opt) => (
                            <ToggleGroupItem
                                key={opt.value}
                                value={opt.value}
                                variant="outline">
                                {opt.label}
                            </ToggleGroupItem>
                        ))}
                    </ToggleGroup>
                </FieldSet>

                {/* Property area filters */}
                <FieldSet>
                    <FieldLegend>متراژ ملک</FieldLegend>

                    <FieldGroup className="grid grid-cols-2 gap-3">
                        <Field>
                            <FieldLabel htmlFor="min-size">
                                حداقل متراژ
                            </FieldLabel>
                            <Input
                                id="min-size"
                                name="minSize"
                                placeholder="مثلاً ۸۰"
                                className="h-9"
                                type="text"
                                inputMode="decimal"
                                value={
                                    filters.minArea === ""
                                        ? ""
                                        : toPersianNumber(
                                              String(filters.minArea),
                                          )
                                }
                                onChange={(e) =>
                                    setFilters((prev) => ({
                                        ...prev,
                                        minArea: sanitizeNumeric(
                                            e.target.value,
                                        ),
                                    }))
                                }
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="max-size">
                                حداکثر متراژ
                            </FieldLabel>
                            <Input
                                id="max-size"
                                name="maxSize"
                                placeholder="مثلاً ۱۵۰"
                                className="h-9"
                                type="text"
                                inputMode="decimal"
                                value={
                                    filters.maxArea === ""
                                        ? ""
                                        : toPersianNumber(
                                              String(filters.maxArea),
                                          )
                                }
                                onChange={(e) =>
                                    setFilters((prev) => ({
                                        ...prev,
                                        maxArea: sanitizeNumeric(
                                            e.target.value,
                                        ),
                                    }))
                                }
                            />
                        </Field>
                    </FieldGroup>
                </FieldSet>

                {/* Additional property amenities */}
                <FieldSet>
                    <FieldLegend>امکانات بیشتر</FieldLegend>

                    <FieldGroup>
                        {amenities.map((amenity) => (
                            <Field key={amenity.id} orientation="horizontal">
                                <Checkbox
                                    id={`amenity-${amenity.slug}`}
                                    checked={filters.amenities.includes(
                                        amenity.slug,
                                    )}
                                    onCheckedChange={(checked) =>
                                        setFilters((prev) => ({
                                            ...prev,
                                            amenities: checked
                                                ? [
                                                      ...prev.amenities,
                                                      amenity.slug,
                                                  ]
                                                : prev.amenities.filter(
                                                      (item) =>
                                                          item !== amenity.slug,
                                                  ),
                                        }))
                                    }
                                />
                                <FieldLabel
                                    htmlFor={`amenity-${amenity.slug}`}
                                    className="text-sm text-muted-foreground hover:text-primary font-normal">
                                    {amenity.name_fa}
                                </FieldLabel>
                            </Field>
                        ))}
                    </FieldGroup>
                </FieldSet>
            </FieldGroup>

            {/* Keep filter actions visible while scrolling through the filters */}
            <div className="sticky bottom-0 flex gap-2 border-t bg-background pt-4 px-5">
                <Button
                    size="lg"
                    className="flex-1"
                    onClick={handleApplyFilters}>
                    اعمال فیلتر
                </Button>
                <Button size="lg" variant="outline" onClick={handleReset}>
                    حذف فیلترها
                </Button>
            </div>
        </div>
    );
};

export default PropertyFilters;
