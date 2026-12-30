import RequiredIndicatore from "@/components/shared/required-indicatore";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldLegend,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { PROPERTY_TYPES } from "@/constants/properties";
import { LISTING_OPTIONS } from "@/constants/sell";
import { sanitizeNumeric, toPersianDigits } from "@/lib/digits";
import { toPersianNumber } from "@/lib/format";
import { SellInput, SellValues } from "@/lib/validation/sell";
import {
    Building2,
    House,
    LandPlot,
    Store,
    TreePalm,
    Warehouse,
} from "lucide-react";
import {
    Controller,
    useFormContext,
    useFormState,
    useWatch,
} from "react-hook-form";

const icons = {
    apartment: Building2,
    house: House,
    villa: TreePalm,
    townhouse: Warehouse,
    commercial: Store,
    land: LandPlot,
};

const BasicInfoStep = () => {
    const { register, control } = useFormContext<
        SellInput,
        unknown,
        SellValues
    >();
    const { errors } = useFormState({ control });
    const title = useWatch({ control, name: "title" }) ?? "";
    const description = useWatch({ control, name: "description" }) ?? "";

    return (
        <FieldGroup>
            <Controller
                control={control}
                name="listingType"
                render={({ field }) => (
                    <Field>
                        <FieldLegend>
                            نوع معامله <RequiredIndicatore />
                        </FieldLegend>
                        <ToggleGroup
                            type="single"
                            aria-label="نوع معامله"
                            value={field.value}
                            onValueChange={(value) =>
                                value && field.onChange(value)
                            }
                            className="grid w-full gap-3 sm:grid-cols-2">
                            {LISTING_OPTIONS.map(
                                ({ value, label, hint, Icon }) => (
                                    <ToggleGroupItem
                                        key={value}
                                        value={value}
                                        variant="outline"
                                        className="group h-auto justify-start gap-3 whitespace-normal rounded-lg border p-3 text-start data-[state=on]:border-primary data-[state=on]:bg-primary/5">
                                        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-data-[state=on]:bg-primary group-data-[state=on]:text-primary-foreground">
                                            <Icon
                                                className="size-5"
                                                aria-hidden
                                            />
                                        </span>
                                        <span className="min-w-0">
                                            <span className="block text-sm font-semibold text-foreground group-data-[state=on]:text-primary">
                                                {label}
                                            </span>
                                            <span className="mt-0.5 block text-xs font-normal leading-relaxed text-muted-foreground">
                                                {hint}
                                            </span>
                                        </span>
                                    </ToggleGroupItem>
                                ),
                            )}
                        </ToggleGroup>

                        <FieldError errors={[errors.listingType]} />
                    </Field>
                )}
            />

            <Controller
                control={control}
                name="price"
                render={({ field }) => (
                    <Field data-invalid={!!errors.price}>
                        <FieldLabel htmlFor="price">
                            قیمت (تومان) <RequiredIndicatore />
                        </FieldLabel>
                        <Input
                            {...field}
                            id="price"
                            type="text"
                            inputMode="numeric"
                            autoComplete="off"
                            className="h-12 text-lg md:text-lg"
                            aria-invalid={!!errors.price}
                            value={toPersianDigits(
                                String(field.value ?? "").replace(
                                    /\B(?=(\d{3})+(?!\d))/g,
                                    "٬",
                                ),
                            )}
                            onChange={(e) =>
                                field.onChange(sanitizeNumeric(e.target.value))
                            }
                        />
                        <FieldError errors={[errors.price]} />
                    </Field>
                )}
            />

            <Controller
                control={control}
                name="propertyType"
                render={({ field }) => (
                    <Field>
                        <FieldLegend>
                            نوع ملک <RequiredIndicatore />
                        </FieldLegend>
                        <ToggleGroup
                            type="single"
                            aria-label="نوع ملک"
                            value={field.value}
                            onValueChange={(value) =>
                                value && field.onChange(value)
                            }
                            className="grid w-full gap-3 sm:grid-cols-3">
                            {PROPERTY_TYPES.map(({ label, value }) => {
                                if (value === "any") return null;
                                const Icon = icons[value];
                                return (
                                    <ToggleGroupItem
                                        key={value}
                                        value={value}
                                        variant="outline"
                                        className="h-auto justify-start gap-2 rounded-lg border p-3 data-[state=on]:border-primary data-[state=on]:bg-primary/5 data-[state=on]:text-primary">
                                        <Icon className="size-5" aria-hidden />
                                        {label}
                                    </ToggleGroupItem>
                                );
                            })}
                        </ToggleGroup>

                        <FieldError errors={[errors.propertyType]} />
                    </Field>
                )}
            />

            <Field>
                <div className="flex items-center justify-between gap-2">
                    <FieldLabel htmlFor="title">
                        عنوان آگهی <RequiredIndicatore />
                    </FieldLabel>
                    <span className="text-xs text-muted-foreground tabular-nums">
                        {toPersianNumber(title.length)} از {toPersianNumber(80)}
                    </span>
                </div>
                <Input
                    id="title"
                    className="h-12"
                    maxLength={80}
                    aria-invalid={!!errors.title}
                    placeholder="مثلاً آپارتمان ۱۲۰ متری، ۲ خوابه در سعادت‌آباد"
                    {...register("title")}
                />
                <FieldError errors={[errors.title]} />
            </Field>

            <Field>
                <div className="flex items-center justify-between gap-2">
                    <FieldLabel htmlFor="description">
                        توضیحات ملک <RequiredIndicatore />
                    </FieldLabel>
                    <span className="text-xs text-muted-foreground tabular-nums">
                        {toPersianNumber(description.length)} از{" "}
                        {toPersianNumber(2000)}
                    </span>
                </div>
                <Textarea
                    id="description"
                    className="min-h-40 resize-none"
                    maxLength={2000}
                    aria-invalid={!!errors.description}
                    placeholder="درباره ملک، موقعیت، نورگیری، بازسازی و امکانات آن بنویسید…"
                    {...register("description")}
                />
                <FieldError errors={[errors.description]} />
            </Field>
        </FieldGroup>
    );
};

export default BasicInfoStep;
