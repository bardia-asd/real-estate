"use client";

import RequiredIndicatore from "@/components/shared/required-indicatore";
import { Button } from "@/components/ui/button";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useSellData } from "@/context/sell-data-context";
import { SellInput, SellValues } from "@/lib/validation/sell";
import dynamic from "next/dynamic";
import { Controller, useFormContext, useFormState } from "react-hook-form";

const LocationPicker = dynamic(() => import("./location-picker"), {
    ssr: false,
    loading: () => (
        <div className="mt-4 h-80 animate-pulse rounded-2xl bg-muted" />
    ),
});

const LocationStep = () => {
    const { neighborhoods } = useSellData();
    const { register, control } = useFormContext<
        SellInput,
        unknown,
        SellValues
    >();
    const { errors } = useFormState({ control });

    return (
        <FieldGroup>
            <Controller
                name="neighborhoodId"
                control={control}
                render={({ field }) => (
                    <Field data-invalid={!!errors.neighborhoodId}>
                        <FieldLabel htmlFor="neighborhoodId">
                            محله
                            <RequiredIndicatore />
                        </FieldLabel>

                        <Select
                            value={field.value ?? ""}
                            onValueChange={field.onChange}>
                            <SelectTrigger
                                id="neighborhoodId"
                                ref={field.ref}
                                onBlur={field.onBlur}
                                aria-required
                                aria-invalid={!!errors.neighborhoodId}
                                className="w-full data-[size=default]:h-12">
                                <SelectValue placeholder="محله را انتخاب کنید" />
                            </SelectTrigger>

                            <SelectContent>
                                {neighborhoods.map((neighborhood) => (
                                    <SelectItem
                                        key={neighborhood.id}
                                        value={String(neighborhood.id)}>
                                        {neighborhood.name_fa}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <FieldError errors={[errors.neighborhoodId]} />
                    </Field>
                )}
            />

            <Field data-invalid={!!errors.address}>
                <FieldLabel htmlFor="address">
                    آدرس کامل
                    <RequiredIndicatore />
                </FieldLabel>

                <Textarea
                    id="address"
                    placeholder="آدرس دقیق ملک، خیابان، کوچه و پلاک را وارد کنید..."
                    className="min-h-24 resize-none"
                    {...register("address")}
                    aria-required
                    aria-invalid={!!errors.address}
                />
                <FieldError errors={[errors.address]} />
            </Field>

            <Controller
                name="location"
                control={control}
                render={({ field }) => (
                    <Field>
                        <FieldLabel>موقعیت روی نقشه</FieldLabel>
                        <LocationPicker
                            value={field.value}
                            onChange={field.onChange}
                        />

                        {field.value && (
                            <div className="flex justify-start">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className="h-7 gap-1 px-2 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                                    onClick={() => field.onChange(undefined)}>
                                    حذف موقعیت
                                </Button>
                            </div>
                        )}
                    </Field>
                )}
            />
        </FieldGroup>
    );
};

export default LocationStep;
