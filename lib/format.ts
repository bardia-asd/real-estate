import { PROPERTY_TYPES } from "@/constants/properties";

const faNumber = new Intl.NumberFormat("fa-IR");

export const toPersianNumber = (value: number | string): string =>
    faNumber.format(Number(value));

export const formatPrice = (price: number, unit = "تومان"): string =>
    `${toPersianNumber(price)} ${unit}`;

export const formatArea = (sqm: number): string =>
    `${toPersianNumber(sqm)} متر`;

export function formatPropertyType(type: string) {
    return PROPERTY_TYPES.find((item) => item.value === type)?.label ?? type;
}

export const formatYear = (year: number): string =>
    new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
    }).format(new Date(year, 0, 1));

export const formatTime = (time: string) => {
    const [h, m] = time.split(":");

    return `${toPersianNumber(h).padStart(2, "۰")}:${toPersianNumber(m).padStart(2, "۰")}`;
};

export const formatFurnishingStatus = (status: string | null): string => {
    switch (status) {
        case "furnished":
            return "مبله";
        case "semi_furnished":
            return "نیمه‌مبله";
        case "unfurnished":
            return "بدون مبلمان";
        default:
            return "ثبت نشده";
    }
};

export const formatDistance = (distance: number | null) => {
    if (distance == null) return "-";

    if (distance < 1000) return `${toPersianNumber(distance)} متر`;

    const km = distance / 1000;

    return `${toPersianNumber(km)} کیلومتر`;
};
