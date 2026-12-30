import { CORE_FEATURES } from "@/components/property/detail/property-features";
import { House, Key } from "lucide-react";

export const SELL_STEPS = [
    {
        title: "اطلاعات پایه ملک",
        label: "اطلاعات پایه",
        description: "عنوان، نوع معامله و قیمت ملک را وارد کنید.",
        fields: [
            "listingType",
            "price",
            "propertyType",
            "title",
            "description",
        ],
    },
    {
        title: "مشخصات ملک",
        label: "مشخصات",
        description:
            "اطلاعات دقیق ملک شامل متراژ، تعداد اتاق‌خواب‌ها، سرویس‌های بهداشتی و سایر ویژگی‌های ملک را وارد کنید.",
        fields: [
            "area",
            "yearBuilt",
            "bedrooms",
            "bathrooms",
            "floor",
            "totalFloors",
            "furnishing",
            "heatingType",
            "energyRating",
        ],
    },
    {
        title: "موقعیت مکانی ملک",
        label: "موقعیت",
        description:
            "استان، شهر، محله و آدرس دقیق ملک را مشخص کنید تا متقاضیان بتوانند موقعیت آن را بهتر بشناسند.",
        fields: ["neighborhoodId", "address", "location"],
    },
    {
        title: "امکانات ملک",
        label: "امکانات",
        description: "امکانات و ویژگی‌های رفاهی ملک را انتخاب کنید.",
        fields: [...CORE_FEATURES.map(({ key }) => key), "featureIds"],
    },
    {
        title: "تصاویر ملک",
        label: "تصاویر",
        description:
            "تصاویر واضح و باکیفیت از بخش‌های مختلف ملک بارگذاری کنید.",
        fields: ["images"],
    },
    {
        title: "پیش‌نمایش آگهی",
        label: "پیش‌نمایش",
        description: "اطلاعات آگهی را بررسی کنید و سپس آن را منتشر کنید.",
        fields: [],
    },
] as const;

export const LISTING_OPTIONS = [
    {
        value: "sale",
        label: "فروش",
        hint: "ملک را برای فروش ثبت کنید",
        Icon: House,
    },
    {
        value: "rent",
        label: "اجاره",
        hint: "ملک را برای اجاره ثبت کنید",
        Icon: Key,
    },
] as const;
