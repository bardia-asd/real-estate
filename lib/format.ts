import { PROPERTY_TYPES } from "@/constants/properties";

const numberFormatter = new Intl.NumberFormat("fa-IR");
const plainNumberFormatter = new Intl.NumberFormat("fa-IR", {
    useGrouping: false,
});
const decimalFormatter = new Intl.NumberFormat("fa-IR", {
    maximumFractionDigits: 1,
});
const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
    day: "numeric",
    month: "long",
    year: "numeric",
});

const dateTimeFormatter = new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Tehran",
});

export const FURNISHING_LABELS: Record<string, string> = {
    furnished: "مبله",
    semi_furnished: "نیمه‌مبله",
    unfurnished: "بدون مبلمان",
};

export const toPersianNumber = (value: number | string): string =>
    numberFormatter.format(Number(value));

export const formatPrice = (price: number, unit = "تومان"): string =>
    `${toPersianNumber(price)} ${unit}`;

export const formatArea = (sqm: number): string =>
    `${toPersianNumber(sqm)} متر`;

export const formatPropertyType = (type: string): string =>
    PROPERTY_TYPES.find((item) => item.value === type)?.label ?? type;

/** Year without a thousands separator, e.g. ۱۴۰۲ (not ۱٬۴۰۲) */
export const formatYear = (year: number): string =>
    plainNumberFormatter.format(year);

/** "08:30" -> "۰۸:۳۰" */
export const formatTime = (time: string): string => {
    const [hours = "0", minutes = "0"] = time.split(":");
    const pad = (part: string) =>
        plainNumberFormatter.format(Number(part)).padStart(2, "۰");

    return `${pad(hours)}:${pad(minutes)}`;
};

/** Weekday, day, month and year in the Persian calendar: "پنجشنبه ۱۹ آذر ۱۴۰۵" */
export const formatDate = (date: Date | string | number): string => {
    const value = date instanceof Date ? date : new Date(date);

    return Number.isNaN(value.getTime()) ? "-" : dateFormatter.format(value);
};

export const formatDateTime = (date: string): string =>
    dateTimeFormatter.format(new Date(date));

export const formatFurnishingStatus = (status: string | null): string =>
    (status && FURNISHING_LABELS[status]) || "ثبت نشده";

export const formatDistance = (distance: number | null): string => {
    if (distance == null) return "-";

    return distance < 1000
        ? `${toPersianNumber(distance)} متر`
        : `${decimalFormatter.format(distance / 1000)} کیلومتر`;
};
