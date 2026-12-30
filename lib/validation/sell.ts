import {
    ENERGY_RATINGS,
    FURNISHING,
    HEATING,
} from "@/components/sell/steps/property-detail-step";
import z from "zod";

const optionalNumber = (schema: z.ZodNumber) =>
    z.preprocess((value) => {
        if (value === "" || value === null || value === undefined)
            return undefined;
        return typeof value === "string" ? Number(value) : value;
    }, schema.optional());

const requiredNumber = (
    requiredMessage: string,
    rules: (n: z.ZodNumber) => z.ZodNumber,
) =>
    z.preprocess(
        (value) =>
            value === "" || value === null || value === undefined
                ? undefined
                : Number(value),
        rules(
            z.number({
                error: (issue) =>
                    issue.input === undefined ? requiredMessage : invalidNumber,
            }),
        ),
    );

const invalidNumber = "فقط عدد وارد کنید";

export const sellSchema = z
    .object({
        listingType: z.enum(["rent", "sale"], {
            message: "نوع معامله را انتخاب کنید",
        }),
        title: z
            .string()
            .trim()
            .min(1, "وارد کردن عنوان الزامی است.")
            .min(10, "عنوان باید حداقل ۱۰ کاراکتر باشد."),
        propertyType: z.enum(
            ["apartment", "house", "villa", "townhouse", "commercial", "land"],
            { message: "نوع ملک را انتخاب کنید" },
        ),
        price: requiredNumber("قیمت را وارد کنید", (n) =>
            n
                .int("قیمت باید عدد صحیح باشد")
                .positive("قیمت باید بیشتر از صفر باشد"),
        ),
        description: z
            .string({ error: "توضیحات را وارد کنید" })
            .trim()
            .min(20, "توضیحات باید حداقل ۲۰ حرف باشد"),
        area: requiredNumber("متراژ را وارد کنید", (n) =>
            n.positive("متراژ باید بیشتر از صفر باشد"),
        ),
        yearBuilt: optionalNumber(
            z
                .number(invalidNumber)
                .int("سال ساخت باید عدد صحیح باشد")
                .min(1300, "سال ساخت معتبر نیست")
                .max(1405, "سال ساخت نمی‌تواند در آینده باشد"),
        ),
        bedrooms: optionalNumber(
            z
                .number(invalidNumber)
                .int("تعداد اتاق خواب باید عدد صحیح باشد")
                .nonnegative("تعداد اتاق خواب نمی‌تواند منفی باشد"),
        ),
        bathrooms: optionalNumber(
            z
                .number(invalidNumber)
                .int("تعداد حمام باید عدد صحیح باشد")
                .nonnegative("تعداد حمام نمی‌تواند منفی باشد"),
        ),
        floor: optionalNumber(
            z
                .number(invalidNumber)
                .int("شماره طبقه باید عدد صحیح باشد")
                .min(0, "شماره طبقه نمی‌تواند منفی باشد")
                .max(100, "شماره طبقه معتبر نیست"),
        ),
        totalFloors: optionalNumber(
            z
                .number(invalidNumber)
                .int("تعداد طبقات باید عدد صحیح باشد")
                .positive("تعداد طبقات باید بیشتر از صفر باشد")
                .max(100, "تعداد طبقات معتبر نیست"),
        ),
        furnishing: z.enum(FURNISHING).optional(),
        heatingType: z.enum(HEATING).optional(),
        energyRating: z.enum(ENERGY_RATINGS).nullable().optional(),
        neighborhoodId: z
            .string({ error: "محله را انتخاب کنید" })
            .min(1, "محله را انتخاب کنید"),
        address: z
            .string({ error: "آدرس را وارد کنید" })
            .trim()
            .min(10, "آدرس باید حداقل ۱۰ کاراکتر باشد"),
        location: z.object({ lat: z.number(), lng: z.number() }).optional(),
        has_parking: z.boolean(),
        has_elevator: z.boolean(),
        has_storage: z.boolean(),
        featureIds: z.array(z.string()).default([]),
        images: z
            .array(
                z
                    .instanceof(File)
                    .refine(
                        (f) => f.size <= 5 * 1024 * 1024,
                        "حجم هر تصویر حداکثر ۵ مگابایت است",
                    )
                    .refine(
                        (f) =>
                            ["image/jpeg", "image/png", "image/webp"].includes(
                                f.type,
                            ),
                        "فقط JPG، PNG یا WebP",
                    ),
            )
            .min(1, "حداقل یک تصویر از ملک انتخاب کنید")
            .max(10, "حداکثر ۱۰ تصویر"),
    })
    .refine(
        ({ floor, totalFloors }) =>
            floor === undefined ||
            totalFloors === undefined ||
            floor <= totalFloors,
        {
            path: ["floor"],
            message: "طبقه انتخاب‌شده نمی‌تواند بیشتر از تعداد کل طبقات باشد.",
            when: () => true,
        },
    )
    .refine((d) => d.propertyType === "land" || d.yearBuilt !== undefined, {
        path: ["yearBuilt"],
        message: "سال ساخت را وارد کنید",
        when: () => true,
    })
    .refine(
        (d) =>
            ["land", "commercial"].includes(d.propertyType) ||
            d.bedrooms !== undefined,
        {
            path: ["bedrooms"],
            message: "تعداد اتاق خواب را وارد کنید",
            when: () => true,
        },
    )
    .refine(
        (d) =>
            ["land", "commercial"].includes(d.propertyType) ||
            d.bathrooms !== undefined,
        {
            path: ["bathrooms"],
            message: "تعداد حمام را وارد کنید",
            when: () => true,
        },
    );

export type SellInput = z.input<typeof sellSchema>;
export type SellValues = z.output<typeof sellSchema>;
