"use client";

import { CORE_FEATURES } from "@/components/property/detail/property-features";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLegend } from "@/components/ui/field";
import { useSellData } from "@/context/sell-data-context";
import { SellInput, SellValues } from "@/lib/validation/sell";
import { Controller, useFormContext } from "react-hook-form";

const FeaturesStep = () => {
    const { amenities } = useSellData();
    const { control } = useFormContext<SellInput, unknown, SellValues>();

    return (
        <FieldGroup>
            <Field>
                <FieldLegend>ویژگی‌های اصلی ملک</FieldLegend>

                <div className="grid gap-3 sm:grid-cols-3">
                    {CORE_FEATURES.map(({ key, label, icon: Icon }) => (
                        <Controller
                            key={key}
                            name={key}
                            control={control}
                            render={({ field }) => (
                                <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5">
                                    <Checkbox
                                        checked={field.value}
                                        onCheckedChange={(checked) =>
                                            field.onChange(checked === true)
                                        }
                                    />
                                    <Icon className="size-4 text-primary" />
                                    <span className="text-sm">{label}</span>
                                </label>
                            )}
                        />
                    ))}
                </div>
            </Field>

            <Field>
                <FieldLegend>سایر امکانات</FieldLegend>

                <Controller
                    name="featureIds"
                    control={control}
                    render={({ field }) => (
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                            {amenities.map((amenity) => (
                                <label
                                    key={amenity.id}
                                    className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5">
                                    <Checkbox
                                        checked={
                                            field.value?.includes(amenity.id) ??
                                            false
                                        }
                                        onCheckedChange={(checked) => {
                                            const current = field.value ?? [];
                                            field.onChange(
                                                checked === true
                                                    ? [...current, amenity.id]
                                                    : current.filter(
                                                          (id) =>
                                                              id !== amenity.id,
                                                      ),
                                            );
                                        }}
                                    />
                                    <span className="text-sm">
                                        {amenity.name_fa}
                                    </span>
                                </label>
                            ))}
                        </div>
                    )}
                />
            </Field>
        </FieldGroup>
    );
};

export default FeaturesStep;
