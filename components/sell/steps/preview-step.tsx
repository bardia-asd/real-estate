"use client";

import { Button } from "@/components/ui/button";
import { useSellData } from "@/context/sell-data-context";
import { SellInput, SellValues } from "@/lib/validation/sell";
import {
    Pencil,
    Ruler,
    Calendar,
    BedDouble,
    Bath,
    Layers,
    Building2,
    Sofa,
    Flame,
    Zap,
    MapPin,
} from "lucide-react";
import { useFormContext, useWatch } from "react-hook-form";
import { Preview } from "./images-step";
import { PROPERTY_TYPES } from "@/constants/properties";
import { Badge } from "@/components/ui/badge";
import { formatArea, FURNISHING_LABELS, toPersianNumber } from "@/lib/format";
import { CORE_FEATURES } from "@/components/property/detail/property-features";
import dynamic from "next/dynamic";
import type { DeepPartialSkipArrayKey } from "react-hook-form";

type PreviewSectionProps = {
    title: string;
    step: number;
    children: React.ReactNode;
};

const LocationPicker = dynamic(() => import("./location-picker"), {
    ssr: false,
    loading: () => <div className="h-80 animate-pulse rounded-lg bg-muted" />,
});

const has = (v: unknown) => v !== "" && v !== undefined && v !== null;

const fa = (v: unknown) =>
    has(v)
        ? Number(v).toLocaleString("fa-IR", { useGrouping: false })
        : undefined;

const getSpecs = (values: DeepPartialSkipArrayKey<SellInput>) => [
    {
        label: "متراژ",
        icon: Ruler,
        value: has(values.area) ? formatArea(Number(values.area)) : undefined,
    },
    { label: "سال ساخت", icon: Calendar, value: fa(values.yearBuilt) },
    { label: "اتاق خواب", icon: BedDouble, value: fa(values.bedrooms) },
    { label: "حمام", icon: Bath, value: fa(values.bathrooms) },
    { label: "طبقه", icon: Layers, value: fa(values.floor) },
    { label: "کل طبقات", icon: Building2, value: fa(values.totalFloors) },
    {
        label: "مبلمان",
        icon: Sofa,
        value: values.furnishing
            ? FURNISHING_LABELS[values.furnishing]
            : undefined,
    },
    { label: "گرمایش", icon: Flame, value: values.heatingType },
    { label: "رده انرژی", icon: Zap, value: values.energyRating },
];

const PreviewSection = ({ title, step, children }: PreviewSectionProps) => {
    const { goToStep } = useSellData();

    return (
        <section className="p-4">
            <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold">{title}</h3>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => goToStep(step)}>
                    <Pencil />
                    ویرایش
                </Button>
            </div>
            {children}
        </section>
    );
};

const PreviewStep = () => {
    const { control } = useFormContext<SellInput, unknown, SellValues>();
    const values = useWatch({ control });
    const { amenities, neighborhoods } = useSellData();

    const [cover, ...rest] = values.images ?? [];
    const listingLabel =
        values.listingType &&
        (values.listingType === "sale" ? "فروش" : "اجاره");
    const typeLabel = PROPERTY_TYPES.find(
        (item) => item.value === values.propertyType,
    )?.label;
    const price = Number(values.price);
    const specs = getSpecs(values);
    const coreFeatures = CORE_FEATURES.filter(({ key }) => values[key]);
    const selectedAmenities = amenities.filter((a) =>
        values.featureIds?.includes(a.id),
    );
    const neighborhood = neighborhoods.find(
        (n) => String(n.id) === values.neighborhoodId,
    );
    const addressText = [neighborhood?.name_fa, values.address?.trim()]
        .filter(Boolean)
        .join("، ");
    const { lat, lng } = values.location ?? {};
    const point =
        lat !== undefined && lng !== undefined ? { lat, lng } : undefined;

    return (
        <div className="overflow-hidden rounded-2xl border border-border/70 divide-y divide-border/70 bg-card">
            <PreviewSection title="تصاویر آگهی" step={4}>
                {cover ? (
                    <div className="space-y-2">
                        <div className="relative aspect-video overflow-hidden rounded-xl border">
                            <Preview file={cover as File} />
                        </div>

                        {rest.length > 0 && (
                            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                                {(rest as File[]).map((file, i) => (
                                    <div
                                        key={i}
                                        className="aspect-square overflow-hidden rounded-lg border">
                                        <Preview file={file} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground">
                        تصویری اضافه نشده است.
                    </p>
                )}
            </PreviewSection>

            <PreviewSection title="اطلاعات اصلی" step={0}>
                <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                        {listingLabel && (
                            <Badge variant="secondary">{listingLabel}</Badge>
                        )}
                        {typeLabel && (
                            <Badge variant="outline">{typeLabel}</Badge>
                        )}
                    </div>

                    <h3 className="text-lg font-extrabold text-primary">
                        {values.title || "بدون عنوان"}
                    </h3>

                    {price > 0 && (
                        <p className="text-base font-bold">
                            {toPersianNumber(price)} تومان
                            {values.listingType === "rent" && (
                                <span className="text-sm font-normal text-muted-foreground">
                                    {" "}
                                    / ماهانه
                                </span>
                            )}
                        </p>
                    )}

                    {values.description && (
                        <p className="whitespace-pre-line text-sm leading-7 text-muted-foreground">
                            {values.description}
                        </p>
                    )}
                </div>
            </PreviewSection>

            <PreviewSection title="مشخصات ملک" step={1}>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {specs.map(({ label, icon: Icon, value }) => (
                        <div
                            key={label}
                            className="rounded-xl border border-border/70 bg-background px-3 py-2.5">
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <Icon
                                    aria-hidden
                                    className="size-3.5 text-accent"
                                />
                                {label}
                            </div>

                            <p className="mt-1 text-sm font-bold">
                                {value || "-"}
                            </p>
                        </div>
                    ))}
                </div>
            </PreviewSection>

            <PreviewSection title="امکانات و ویژگی‌ها" step={3}>
                {coreFeatures.length + selectedAmenities.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {coreFeatures.map(({ key, label, icon: Icon }) => (
                            <Badge
                                key={key}
                                variant="secondary"
                                className="gap-1.5 px-3 h-7">
                                <Icon aria-hidden className="size-3.5" />
                                {label}
                            </Badge>
                        ))}

                        {selectedAmenities.map((amenity) => (
                            <Badge
                                key={amenity.id}
                                variant="outline"
                                className="px-3 h-7">
                                {amenity.name_fa}
                            </Badge>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground">
                        امکاناتی انتخاب نشده است.
                    </p>
                )}
            </PreviewSection>

            <PreviewSection title="موقعیت مکانی" step={2}>
                <div className="space-y-3">
                    <p className="flex items-start gap-2 text-sm">
                        <MapPin
                            aria-hidden
                            className="mt-0.5 size-4 shrink-0 text-accent"
                        />
                        {addressText || "آدرسی وارد نشده است."}
                    </p>

                    {point && <LocationPicker value={point} />}
                </div>
            </PreviewSection>
        </div>
    );
};

export default PreviewStep;
