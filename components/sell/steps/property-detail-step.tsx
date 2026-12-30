import RequiredIndicatore from "@/components/shared/required-indicatore";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldLegend,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { sanitizeNumeric, toPersianDigits } from "@/lib/digits";
import { FURNISHING_LABELS } from "@/lib/format";
import { SellInput, SellValues } from "@/lib/validation/sell";
import {
    Controller,
    useFormContext,
    useFormState,
    useWatch,
} from "react-hook-form";

const fields = [
    { name: "area", label: "متراژ (متر مربع)", placeholder: "۱۲۰" },
    { name: "yearBuilt", label: "سال ساخت", placeholder: "۱۴۰۰" },
    { name: "bedrooms", label: "تعداد اتاق خواب", placeholder: "۱" },
    { name: "bathrooms", label: "تعداد حمام", placeholder: "۱" },
    { name: "floor", label: "طبقه", placeholder: "۳" },
    { name: "totalFloors", label: "تعداد کل طبقات", placeholder: "۵" },
] as const;

export const FURNISHING = [
    "furnished",
    "semi_furnished",
    "unfurnished",
] as const;

export const HEATING = [
    "پکیج",
    "گرمایش از کف",
    "بخاری گازی",
    "اسپلیت",
    "چیلر مرکزی",
    "فن‌کوئل",
    "رادیاتور",
    "شوفاژ",
    "گرمایش مرکزی",
    "ندارد",
] as const;

export const ENERGY_RATINGS = ["A", "B", "C", "D", "E", "F", "G"] as const;

const selects = [
    {
        name: "furnishing",
        label: "وضعیت مبلمان",
        values: FURNISHING,
        labels: FURNISHING_LABELS,
    },
    {
        name: "heatingType",
        label: "سیستم گرمایش",
        values: HEATING,
        labels: undefined,
    },
] as const;

const PropertyDetailStep = () => {
    const { control } = useFormContext<SellInput, unknown, SellValues>();
    const { errors } = useFormState({ control });
    const propertyType = useWatch({ control, name: "propertyType" });

    const isLand = propertyType === "land";
    const hasRooms = !isLand && propertyType !== "commercial";

    const required: Partial<Record<keyof SellInput, boolean>> = {
        area: true,
        yearBuilt: !isLand,
        bedrooms: hasRooms,
        bathrooms: hasRooms,
    };

    return (
        <FieldGroup>
            <FieldGroup className="grid sm:grid-cols-2">
                {fields.map(({ name, label, placeholder }) => (
                    <Controller
                        key={name}
                        name={name}
                        control={control}
                        render={({ field }) => (
                            <Field data-invalid={!!errors[name]}>
                                <FieldLabel htmlFor={name}>
                                    {label}
                                    {required[name] && <RequiredIndicatore />}
                                </FieldLabel>
                                <Input
                                    {...field}
                                    id={name}
                                    type="text"
                                    inputMode="decimal"
                                    autoComplete="off"
                                    className="h-12"
                                    placeholder={placeholder}
                                    aria-required={required[name]}
                                    aria-invalid={!!errors[name]}
                                    value={toPersianDigits(
                                        String(field.value ?? ""),
                                    )}
                                    onChange={(e) =>
                                        field.onChange(
                                            sanitizeNumeric(e.target.value),
                                        )
                                    }
                                />
                                <FieldError errors={[errors[name]]} />
                            </Field>
                        )}
                    />
                ))}
                {selects.map(({ name, label, values, labels }) => (
                    <Controller
                        key={name}
                        name={name}
                        control={control}
                        render={({ field }) => (
                            <Field data-invalid={!!errors[name]}>
                                <FieldLabel htmlFor={name}>{label}</FieldLabel>
                                <Select
                                    value={field.value ?? ""}
                                    onValueChange={field.onChange}>
                                    <SelectTrigger
                                        id={name}
                                        ref={field.ref}
                                        onBlur={field.onBlur}
                                        aria-invalid={!!errors[name]}
                                        className="w-full data-[size=default]:h-12">
                                        <SelectValue placeholder="انتخاب کنید" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {values.map((value) => (
                                            <SelectItem
                                                key={value}
                                                value={value}>
                                                {labels?.[value] ?? value}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FieldError errors={[errors[name]]} />
                            </Field>
                        )}
                    />
                ))}
            </FieldGroup>
            <Controller
                name="energyRating"
                control={control}
                render={({ field }) => (
                    <Field data-invalid={!!errors.energyRating}>
                        <FieldLegend>رده انرژی</FieldLegend>
                        <ToggleGroup
                            type="single"
                            variant="outline"
                            value={field.value ?? ""}
                            onValueChange={(value) =>
                                field.onChange(value || null)
                            }>
                            {ENERGY_RATINGS.map((rating) => (
                                <ToggleGroupItem
                                    key={rating}
                                    value={rating}
                                    className="h-12 flex-1">
                                    {rating}
                                </ToggleGroupItem>
                            ))}
                        </ToggleGroup>
                        <FieldError errors={[errors.energyRating]} />
                    </Field>
                )}
            />
        </FieldGroup>
    );
};

export default PropertyDetailStep;
